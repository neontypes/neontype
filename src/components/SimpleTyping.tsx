import { useEffect, useRef, useState, useCallback } from 'react';
import { Home, Volume2, VolumeX, Clock } from 'lucide-react';
import { audio } from '@/game/audio';
import { haptics } from '@/game/haptics';
import { randomParagraph } from '@/game/words';
import { VirtualKeyboard } from '@/components/VirtualKeyboard';
import { useIsTouchDevice } from '@/hooks/useIsTouchDevice';
import type { Settings, SimpleStats, WpmSample, AccuracySample } from '@/game/types';

interface SimpleTypingProps {
  settings: Settings;
  onExit: () => void;
  onComplete: (stats: SimpleStats) => void;
}

const TIMER_OPTIONS = [15, 30, 60, 90, 120];

export function SimpleTyping({ settings, onExit, onComplete }: SimpleTypingProps) {
  const [duration, setDuration] = useState(60);
  const [phase, setPhase] = useState<'setup' | 'running' | 'done'>('setup');
  const [words, setWords] = useState<string[]>([]);
  const [typed, setTyped] = useState('');
  const [currentWordIdx, setCurrentWordIdx] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [muted, setMuted] = useState(!settings.sound);
  const isTouch = useIsTouchDevice();

  // stats tracking
  const correctCharsRef = useRef(0);
  const incorrectCharsRef = useRef(0);
  const correctWordsRef = useRef(0);
  const incorrectWordsRef = useRef(0);
  const wordsAttemptedRef = useRef(0);
  const startTimeRef = useRef(0);
  const wpmSamplesRef = useRef<WpmSample[]>([]);
  const accSamplesRef = useRef<AccuracySample[]>([]);
  const lastSampleRef = useRef(0);
  const totalTypedRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const completedRef = useRef(false);

  useEffect(() => {
    audio.setMuted(muted || !settings.sound);
  }, [muted, settings.sound]);

  const startTest = useCallback(
    (secs: number) => {
      audio.unlock();
      audio.start();
      const para = randomParagraph(120);
      setWords(para);
      setTyped('');
      setCurrentWordIdx(0);
      setTimeLeft(secs);
      setPhase('running');
      correctCharsRef.current = 0;
      incorrectCharsRef.current = 0;
      correctWordsRef.current = 0;
      incorrectWordsRef.current = 0;
      wordsAttemptedRef.current = 0;
      totalTypedRef.current = 0;
      wpmSamplesRef.current = [];
      accSamplesRef.current = [];
      lastSampleRef.current = 0;
      completedRef.current = false;
      startTimeRef.current = performance.now();
    },
    [],
  );

  // timer
  useEffect(() => {
    if (phase !== 'running') return;
    timerRef.current = setInterval(() => {
      const elapsed = (performance.now() - startTimeRef.current) / 1000;
      const remaining = Math.max(0, duration - elapsed);
      setTimeLeft(remaining);

      // sample every second
      if (elapsed - lastSampleRef.current >= 1) {
        const minutes = elapsed / 60;
        const wpm = minutes > 0 ? correctCharsRef.current / 5 / minutes : 0;
        const total = correctCharsRef.current + incorrectCharsRef.current;
        const acc = total > 0 ? (correctCharsRef.current / total) * 100 : 100;
        wpmSamplesRef.current.push({ t: Math.round(elapsed), wpm: Math.round(wpm) });
        accSamplesRef.current.push({ t: Math.round(elapsed), accuracy: Math.round(acc) });
        lastSampleRef.current = elapsed;
      }

      if (remaining <= 0 && !completedRef.current) {
        finishTest();
      }
    }, 100);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, duration]);

  const finishTest = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    if (timerRef.current) clearInterval(timerRef.current);
    setPhase('done');
    audio.gameOver();

    const elapsed = (performance.now() - startTimeRef.current) / 1000;
    const minutes = elapsed / 60;
    const avgWpm = minutes > 0 ? correctCharsRef.current / 5 / minutes : 0;
    const total = correctCharsRef.current + incorrectCharsRef.current;
    const accuracy = total > 0 ? (correctCharsRef.current / total) * 100 : 100;
    const charsTyped = totalTypedRef.current;

    const stats: SimpleStats = {
      avgWpm: Math.round(avgWpm),
      accuracy: Math.round(accuracy),
      correctWords: correctWordsRef.current,
      incorrectWords: incorrectWordsRef.current,
      charsTyped,
      timeTaken: Math.round(elapsed),
      wpmOverTime: wpmSamplesRef.current,
      accuracyOverTime: accSamplesRef.current,
      correctChars: correctCharsRef.current,
      incorrectChars: incorrectCharsRef.current,
      wordsAttempted: wordsAttemptedRef.current,
    };
    onComplete(stats);
  }, [onComplete]);

  // keyboard — shared input handlers used by BOTH the physical keyboard
  // (below) and the VirtualKeyboard taps. One engine, two input methods.

  const typeLetter = useCallback(
    (ch: string) => {
      const target = words[currentWordIdx] || '';
      const idx = typed.length;
      const lower = ch.toLowerCase();
      totalTypedRef.current += 1;
      if (idx < target.length) {
        if (lower === target[idx].toLowerCase()) {
          correctCharsRef.current += 1;
          audio.correct();
          haptics.fire('correct');
        } else {
          incorrectCharsRef.current += 1;
          audio.incorrect();
          haptics.fire('incorrect');
        }
      } else {
        incorrectCharsRef.current += 1;
        audio.incorrect();
        haptics.fire('incorrect');
      }
      setTyped((prev) => prev + lower);
    },
    [words, typed, currentWordIdx],
  );

  const handleBackspace = useCallback(() => {
    haptics.fire('backspace');
    setTyped((prev) => prev.slice(0, -1));
  }, []);

  const handleSpace = useCallback(() => {
    const target = words[currentWordIdx] || '';
    if (typed.length === 0) return;
    wordsAttemptedRef.current += 1;
    if (typed === target) {
      correctWordsRef.current += 1;
      correctCharsRef.current += target.length;
      audio.correct();
      haptics.fire('wordComplete');
    } else {
      incorrectWordsRef.current += 1;
      audio.incorrect();
      haptics.fire('incorrect');
    }
    setTyped('');
    setCurrentWordIdx((i) => i + 1);
  }, [words, typed, currentWordIdx]);

  // physical keyboard routes through the same handlers
  useEffect(() => {
    if (phase !== 'running') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'Escape') {
        onExit();
        return;
      }
      if (e.key === 'Backspace') {
        e.preventDefault();
        handleBackspace();
        return;
      }
      if (e.key === ' ') {
        e.preventDefault();
        handleSpace();
        return;
      }
      if (e.key.length === 1 && /^[a-zA-Z]$/.test(e.key)) {
        e.preventDefault();
        typeLetter(e.key);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, typeLetter, handleBackspace, handleSpace, onExit]);

  const liveWpm = (() => {
    const elapsed = (performance.now() - startTimeRef.current) / 1000;
    const minutes = elapsed / 60;
    return minutes > 0 ? Math.round(correctCharsRef.current / 5 / minutes) : 0;
  })();

  const liveAcc = (() => {
    const total = correctCharsRef.current + incorrectCharsRef.current;
    return total > 0 ? Math.round((correctCharsRef.current / total) * 100) : 100;
  })();

  const toggleMute = () => {
    audio.button();
    setMuted((m) => !m);
  };

  if (phase === 'setup') {
    return (
      <div className="relative flex min-h-screen flex-col items-center justify-start px-4 py-8 sm:py-12">
        <div className="relative z-10 w-full max-w-2xl text-center">
          <h2 className="font-display text-4xl font-900 tracking-widest text-glow-cyan sm:text-5xl">SIMPLE TYPING</h2>
          <p className="mt-2 font-body text-sm uppercase tracking-[0.3em] text-primary-200/60">Choose your test duration</p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {TIMER_OPTIONS.map((s) => (
              <button
                key={s}
                onClick={() => {
                  audio.button();
                  setDuration(s);
                }}
                className={`flex items-center gap-2 rounded-xl border px-5 py-3 font-display tracking-wide transition ${
                  duration === s
                    ? 'border-primary-400/60 bg-primary-600/30 text-white shadow-glow-primary'
                    : 'border-primary-500/20 bg-space-800/50 text-primary-200/70 hover:text-white'
                }`}
              >
                <Clock size={16} /> {s}s
              </button>
            ))}
          </div>

          <button
            onClick={() => startTest(duration)}
            className="mt-8 rounded-xl border border-cyan-glow/50 bg-cyan-glow/10 px-10 py-4 font-display text-lg tracking-widest text-cyan-glow transition hover:bg-cyan-glow/20 hover:shadow-glow-cyan"
          >
            START TEST
          </button>

          <div className="mt-6 flex justify-center gap-3">
            <button onClick={() => { audio.button(); onExit(); }} className="flex items-center gap-2 rounded-lg border border-primary-500/20 bg-space-800/50 px-4 py-2 font-body text-sm text-primary-200/70 transition hover:text-white">
              <Home size={16} /> Main Menu
            </button>
            <button onClick={toggleMute} className="flex items-center gap-2 rounded-lg border border-primary-500/20 bg-space-800/50 px-4 py-2 font-body text-sm text-primary-200/70 transition hover:text-white">
              {muted ? <VolumeX size={16} /> : <Volume2 size={16} />} {muted ? 'Unmute' : 'Mute'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // running
  const target = words[currentWordIdx] || '';
  const targetChars = target.split('');

  return (
    <div className="relative flex h-screen flex-col overflow-hidden">
      {/* Top bar */}
      <div className="relative z-10 flex items-center justify-between p-4 sm:p-6">
        <button onClick={() => { audio.button(); onExit(); }} className="flex items-center gap-2 rounded-lg border border-primary-500/20 bg-space-800/50 px-3 py-2 font-body text-sm text-primary-200/70 backdrop-blur-sm transition hover:text-white">
          <Home size={16} /> Menu
        </button>
        <div className="flex items-center gap-3">
          <div className="rounded-lg border border-primary-500/30 bg-space-800/70 px-4 py-2 text-center backdrop-blur-md">
            <div className="font-display text-[9px] uppercase tracking-widest text-primary-200/50">Time</div>
            <div className={`font-mono text-2xl font-bold ${timeLeft <= 10 ? 'text-glow-error' : 'text-glow-cyan'}`}>
              {Math.ceil(timeLeft)}s
            </div>
          </div>
          <div className="flex gap-2">
            <MiniStat label="WPM" value={liveWpm} color="text-glow-primary" />
            <MiniStat label="ACC" value={`${liveAcc}%`} color="text-glow-success" />
          </div>
          <button onClick={toggleMute} className="flex h-9 w-9 items-center justify-center rounded-lg border border-primary-500/20 bg-space-800/50 text-primary-200/70 backdrop-blur-md transition hover:text-white">
            {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>
        </div>
      </div>

      {/* progress bar */}
      <div className="relative z-10 mx-auto h-1 w-full max-w-4xl overflow-hidden rounded-full bg-primary-500/10 px-0">
        <div className="h-full rounded-full bg-gradient-to-r from-primary-400 to-cyan-glow transition-all duration-100" style={{ width: `${((duration - timeLeft) / duration) * 100}%` }} />
      </div>

      {/* typing area */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-4">
        <div className="max-w-4xl text-center">
          {/* current word big */}
          <div className="mb-6 font-mono text-4xl tracking-wider sm:text-5xl md:text-6xl">
            {targetChars.map((ch, i) => {
              let cls = 'text-primary-200/40';
              if (i < typed.length) {
                cls = typed[i].toLowerCase() === ch.toLowerCase() ? 'text-glow-success' : 'text-glow-error underline';
              } else if (i === typed.length) {
                cls = 'text-white border-b-2 border-cyan-glow';
              }
              return (
                <span key={i} className={cls}>
                  {ch}
                </span>
              );
            })}
            {typed.length > targetChars.length && (
              <span className="text-glow-error underline">{typed.slice(targetChars.length)}</span>
            )}
          </div>

          {/* upcoming words */}
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-mono text-xl text-primary-200/30 sm:text-2xl">
            {words.slice(currentWordIdx + 1, currentWordIdx + 16).map((w, i) => (
              <span key={i} className={i === 0 ? 'text-primary-200/50' : ''}>
                {w}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="relative z-10 pb-4 text-center font-mono text-xs text-primary-200/30">
        {isTouch ? 'Tap the letters · press SPACE to advance' : 'Type the word, press SPACE to advance · ESC to exit'}
      </div>

      {isTouch && phase === 'running' && (
        <VirtualKeyboard
          onKey={typeLetter}
          onBackspace={handleBackspace}
          onSpace={handleSpace}
          spaceEnabled
          showBackspace
        />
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
