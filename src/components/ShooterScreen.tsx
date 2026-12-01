import { useEffect, useRef, useState, useCallback } from 'react';
import { Pause, Play, Volume2, VolumeX, Home, RotateCcw } from 'lucide-react';
import { ShooterEngine, type HudSnapshot } from '@/game/engine';
import { Renderer } from '@/game/renderer';
import { audio } from '@/game/audio';
import { VirtualKeyboard } from '@/components/VirtualKeyboard';
import { useIsTouchDevice } from '@/hooks/useIsTouchDevice';
import type { Settings, ShooterStats } from '@/game/types';

interface ShooterScreenProps {
  settings: Settings;
  onExit: () => void;
  onGameOver: (stats: ShooterStats) => void;
  onSimpleTyping: () => void;
}

export function ShooterScreen({ settings, onExit, onGameOver, onSimpleTyping }: ShooterScreenProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<ShooterEngine | null>(null);
  const rendererRef = useRef<Renderer | null>(null);
  const rafRef = useRef(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const [hud, setHud] = useState<HudSnapshot>({
    level: 1, wpm: 0, accuracy: 100, destroyed: 0, escaped: 0, maxEscaped: 3, score: 0,
    shipAngle: -Math.PI / 2, shipX: 0, shipY: 0, activeTargetId: null,
  });
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(!settings.sound);
  const [levelUpFlash, setLevelUpFlash] = useState(0);
  const gameOverFiredRef = useRef(false);
  const [countdown, setCountdown] = useState(3);
  const [started, setStarted] = useState(false);
  const isTouch = useIsTouchDevice();

  // mute sync
  useEffect(() => {
    audio.setMuted(muted || !settings.sound);
  }, [muted, settings.sound]);

  const handleStats = useCallback((snap: HudSnapshot) => {
    setHud(snap);
  }, []);

  const handleGameOver = useCallback((stats: ShooterStats) => {
    if (gameOverFiredRef.current) return;
    gameOverFiredRef.current = true;
    cancelAnimationFrame(rafRef.current);
    onGameOver(stats);
  }, [onGameOver]);

  const handleLevelUp = useCallback((level: number) => {
    setLevelUpFlash(level);
    setTimeout(() => setLevelUpFlash(0), 1400);
  }, []);

  // countdown then start
  useEffect(() => {
    audio.unlock();
    let active = true;
    if (countdown > 0) {
      audio.countdown();
      const t = setTimeout(() => {
        if (active) setCountdown((c) => c - 1);
      }, 800);
      return () => {
        active = false;
        clearTimeout(t);
      };
    }
    if (!started && countdown === 0) {
      audio.start();
      setStarted(true);
    }
  }, [countdown, started]);

  // init engine + renderer + render loop
  useEffect(() => {
    if (!started) return;
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const renderer = new Renderer(canvas);
    rendererRef.current = renderer;

    const getW = () => container.clientWidth;
    const getH = () => container.clientHeight;

    const engine = new ShooterEngine(
      {
        measureWord: (text) => renderer.measureWord(text),
        arenaWidth: getW,
        arenaHeight: getH,
        onStats: handleStats,
        onGameOver: handleGameOver,
        onLevelUp: handleLevelUp,
      },
      settings,
    );
    engineRef.current = engine;

    const resize = () => renderer.resize(getW(), getH());
    resize();
    window.addEventListener('resize', resize);

    engine.start();

    const renderLoop = () => {
      rafRef.current = requestAnimationFrame(renderLoop);
      renderer.draw(engine, getW(), getH());
    };
    renderLoop();

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
      engine.stop();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [started]);

  // keyboard input — single global listener
  useEffect(() => {
    if (!started) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'Escape') {
        togglePause();
        return;
      }
      const engine = engineRef.current;
      if (!engine) return;
      if (engine.isGameOver() || engine.isPaused()) return;
      // only single chars a-z
      if (e.key.length === 1 && /^[a-zA-Z]$/.test(e.key)) {
        e.preventDefault();
        engine.handleKey(e.key);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [started]);

  const handleVirtualKey = useCallback(
    (letter: string) => {
      const engine = engineRef.current;
      if (!engine || engine.isGameOver() || engine.isPaused() || !started) return;
      engine.handleKey(letter);
    },
    [started],
  );

  const togglePause = () => {
    const engine = engineRef.current;
    if (!engine || engine.isGameOver()) return;
    audio.button();
    if (engine.isPaused()) {
      engine.resume();
      setPaused(false);
    } else {
      engine.pause();
      setPaused(true);
    }
  };

  const toggleMute = () => {
    audio.button();
    setMuted((m) => !m);
  };

  const restart = () => {
    audio.button();
    gameOverFiredRef.current = false;
    setPaused(false);
    setStarted(false);
    setCountdown(3);
  };

  const escapePct = (hud.escaped / hud.maxEscaped) * 100;

  return (
    <div className="relative flex h-screen w-screen flex-col overflow-hidden bg-space-900">
      <div className="relative min-h-0 flex-1">
        <div ref={containerRef} className="absolute inset-0">
          <canvas ref={canvasRef} className="block h-full w-full" />
        </div>

        {/* Countdown overlay */}
        {countdown > 0 && !started && (
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-space-900/70 backdrop-blur-sm">
            <div className="font-display text-7xl font-900 text-glow-primary animate-pop sm:text-9xl" key={countdown}>
              {countdown}
            </div>
            <p className="mt-4 font-body uppercase tracking-[0.3em] text-primary-200/60">Get Ready</p>
          </div>
        )}

        {/* Level up flash */}
        {levelUpFlash > 0 && (
          <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
            <div className="animate-pop text-center">
              <div className="font-display text-5xl font-900 text-glow-primary sm:text-8xl">LEVEL {levelUpFlash}</div>
              <div className="mt-2 font-body uppercase tracking-[0.4em] text-cyan-glow">Difficulty Increased</div>
            </div>
          </div>
        )}
      </div>

      {isTouch && (
        <VirtualKeyboard onKey={handleVirtualKey} />
      )}

      {/* Top HUD */}
      <div className="pointer-events-none absolute left-0 right-0 top-0 z-10 flex items-start justify-between p-3 sm:p-5">
        {/* left cluster: level + escaped */}
        <div className="flex flex-col gap-2">
          <div className="pointer-events-auto flex items-center gap-2 rounded-lg border border-primary-500/30 bg-space-800/70 px-3 py-1.5 backdrop-blur-md">
            <span className="font-display text-[10px] uppercase tracking-widest text-primary-200/60">Level</span>
            <span className="font-mono text-lg font-bold text-glow-primary">{hud.level}</span>
          </div>
          <div className="pointer-events-auto rounded-lg border border-error-500/30 bg-space-800/70 px-3 py-1.5 backdrop-blur-md">
            <div className="flex items-center gap-2">
              <span className="font-display text-[10px] uppercase tracking-widest text-error-400/70">Escaped</span>
              <span className="font-mono text-sm font-bold text-error-400">
                {hud.escaped}/{hud.maxEscaped}
              </span>
            </div>
            <div className="mt-1 h-1.5 w-28 overflow-hidden rounded-full bg-error-500/20">
              <div
                className="h-full rounded-full bg-error-500 transition-all duration-300"
                style={{ width: `${escapePct}%`, boxShadow: '0 0 8px #ff3b5c' }}
              />
            </div>
          </div>
        </div>

        {/* center: score */}
        <div className="pointer-events-auto rounded-lg border border-primary-500/30 bg-space-800/70 px-5 py-1.5 text-center backdrop-blur-md">
          <div className="font-display text-[10px] uppercase tracking-widest text-primary-200/60">Score</div>
          <div className="font-mono text-xl font-bold text-glow-cyan">{hud.score}</div>
        </div>

        {/* right cluster: wpm/acc + controls */}
        <div className="flex flex-col items-end gap-2">
          <div className="flex gap-2">
            <MiniStat label="WPM" value={hud.wpm} color="text-glow-primary" />
            <MiniStat label="ACC" value={`${hud.accuracy}%`} color="text-glow-success" />
            <MiniStat label="Kills" value={hud.destroyed} color="text-glow-cyan" />
          </div>
          <div className="pointer-events-auto flex gap-2">
            <IconBtn onClick={toggleMute} active={!muted} title={muted ? 'Unmute' : 'Mute'}>
              {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            </IconBtn>
            <IconBtn onClick={togglePause} active={!paused} title="Pause">
              {paused ? <Play size={16} /> : <Pause size={16} />}
            </IconBtn>
            <IconBtn onClick={onExit} title="Main Menu">
              <Home size={16} />
            </IconBtn>
          </div>
        </div>
      </div>

      {/* Pause overlay */}
      {paused && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-space-900/80 backdrop-blur-md">
          <div className="font-display text-5xl font-900 text-glow-primary">PAUSED</div>
          <div className="mt-8 flex flex-col gap-3">
            <button
              onClick={togglePause}
              className="flex items-center justify-center gap-2 rounded-xl border border-primary-400/50 bg-primary-600/30 px-8 py-3 font-display tracking-wide text-white backdrop-blur-sm transition hover:bg-primary-600/50 hover:shadow-glow-primary"
            >
              <Play size={18} /> Resume
            </button>
            <button
              onClick={restart}
              className="flex items-center justify-center gap-2 rounded-xl border border-cyan-glow/30 bg-space-800/50 px-8 py-3 font-display tracking-wide text-cyan-glow backdrop-blur-sm transition hover:border-cyan-glow/60"
            >
              <RotateCcw size={18} /> Restart
            </button>
            <button
              onClick={onExit}
              className="flex items-center justify-center gap-2 rounded-xl border border-primary-500/20 bg-space-800/50 px-8 py-3 font-display tracking-wide text-primary-200/70 backdrop-blur-sm transition hover:text-white"
            >
              <Home size={18} /> Main Menu
            </button>
            <button
              onClick={onSimpleTyping}
              className="flex items-center justify-center gap-2 rounded-xl border border-primary-500/20 bg-space-800/50 px-8 py-3 font-display tracking-wide text-primary-200/70 backdrop-blur-sm transition hover:text-white"
            >
              Simple Typing
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function MiniStat({ label, value, color }: { label: string; value: string | number; color: string }) {
  return (
    <div className="rounded-lg border border-primary-500/20 bg-space-800/70 px-2.5 py-1 text-center backdrop-blur-md">
      <div className="font-display text-[9px] uppercase tracking-widest text-primary-200/50">{label}</div>
      <div className={`font-mono text-sm font-bold ${color}`}>{value}</div>
    </div>
  );
}

function IconBtn({
  children,
  onClick,
  active,
  title,
}: {
  children: React.ReactNode;
  onClick: () => void;
  active?: boolean;
  title: string;
}) {
  return (
    <button
      onClick={onClick}
      title={title}
      className={`flex h-9 w-9 items-center justify-center rounded-lg border backdrop-blur-md transition ${
        active
          ? 'border-primary-400/40 bg-space-800/70 text-primary-200 hover:shadow-glow-primary'
          : 'border-primary-500/20 bg-space-800/50 text-primary-200/50 hover:text-white'
      }`}
    >
      {children}
    </button>
  );
}
