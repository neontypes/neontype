import { RotateCcw, Home, Keyboard, Gauge, Target, Trophy, Clock, Zap, Skull, Award, AlertCircle } from 'lucide-react';
import { LineChart, PieChart } from './Charts';
import { audio } from '@/game/audio';
import type { ShooterStats } from '@/game/types';

interface ShooterResultsProps {
  stats: ShooterStats;
  isRecord: boolean;
  onPlayAgain: () => void;
  onMainMenu: () => void;
  onSimpleTyping: () => void;
}

const LEVEL_COLORS = ['#7c2fe0', '#22e3ff', '#ff4dd2', '#34f5c5', '#ffd24d', '#ff6b6b', '#a978f0', '#10d99a', '#ffb020', '#ff3b5c'];

export function ShooterResults({ stats, isRecord, onPlayAgain, onMainMenu, onSimpleTyping }: ShooterResultsProps) {
  const wpmData = stats.wpmOverTime.map((d) => ({ t: d.t, value: d.wpm }));
  const accData = stats.accuracyOverTime.map((d) => ({ t: d.t, value: d.accuracy }));
  const pieData = stats.levelTime.map((l) => ({
    label: `Level ${l.level}`,
    value: l.seconds,
    color: LEVEL_COLORS[(l.level - 1) % LEVEL_COLORS.length],
  }));

  const handle = (fn: () => void) => {
    audio.button();
    fn();
  };

  return (
    <div className="relative min-h-screen w-full">
      <div className="bg-grid fixed inset-0 opacity-30" />
      <div className="fixed inset-0 bg-gradient-to-b from-space-800/40 via-space-900/60 to-space-900" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-8 sm:py-10">
        {/* Header */}
        <div className="animate-slide-up mb-8 text-center">
          <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-error-500/30 bg-error-500/10 px-4 py-1">
            <Skull size={14} className="text-error-400" />
            <span className="font-display text-xs uppercase tracking-widest text-error-400">Mission Terminated</span>
          </div>
          <h1 className="font-display text-4xl font-900 tracking-widest text-white sm:text-6xl">
            <span className="text-glow-primary">MISSION</span>{' '}
            <span className="text-glow-error">FAILED</span>
          </h1>
          <p className="mt-2 font-body text-sm uppercase tracking-[0.3em] text-primary-200/50">
            3 words breached your defenses
          </p>
          {isRecord && (
            <div className="animate-pop mt-4 inline-flex items-center gap-2 rounded-full border border-warning-500/40 bg-warning-500/10 px-4 py-1.5">
              <Trophy size={16} className="text-warning-400" />
              <span className="font-display text-sm uppercase tracking-widest text-warning-400">New Personal Record</span>
            </div>
          )}
        </div>

        {/* Main stat cards */}
        <div className="animate-slide-up grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          <StatCard icon={<Gauge size={18} />} label="Avg WPM" value={stats.avgWpm} accent="primary" />
          <StatCard icon={<Zap size={18} />} label="Peak WPM" value={stats.peakWpm} accent="cyan" />
          <StatCard icon={<Target size={18} />} label="Accuracy" value={`${stats.accuracy}%`} accent="success" />
          <StatCard icon={<Trophy size={18} />} label="Top Level" value={stats.highestLevel} accent="pink" />
          <StatCard icon={<Clock size={18} />} label="Survival" value={`${stats.survivalSeconds}s`} accent="warning" />
          <StatCard icon={<Award size={18} />} label="Destroyed" value={stats.wordsDestroyed} accent="primary" />
        </div>

        {/* Charts */}
        <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <LineChart data={wpmData} color="#a978f0" label="WPM Over Time" unit="" />
          <LineChart data={accData} color="#34f5c5" label="Accuracy Over Time" unit="%" maxValue={100} />
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {/* Pie chart */}
          <div className="rounded-xl border border-primary-500/20 bg-space-800/60 p-5 backdrop-blur-sm">
            <h3 className="mb-3 font-display text-xs uppercase tracking-widest text-primary-200/70">Time Per Level</h3>
            <PieChart data={pieData} />
          </div>

          {/* Slowest words */}
          <div className="rounded-xl border border-primary-500/20 bg-space-800/60 p-5 backdrop-blur-sm">
            <h3 className="mb-3 font-display text-xs uppercase tracking-widest text-primary-200/70">Slowest Words</h3>
            <div className="flex flex-col gap-2">
              {stats.slowestWords.length === 0 && (
                <p className="font-mono text-sm text-primary-200/40">No data</p>
              )}
              {stats.slowestWords.map((w, i) => (
                <div key={i} className="flex items-center justify-between rounded-lg border border-primary-500/10 bg-space-900/40 px-3 py-2">
                  <span className="font-mono text-sm text-white">{w.word}</span>
                  <span className="font-mono text-sm text-glow-pink">{w.seconds.toFixed(2)}s</span>
                  <span className="font-mono text-[10px] text-primary-200/40">L{w.level}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Extra stats */}
          <div className="rounded-xl border border-primary-500/20 bg-space-800/60 p-5 backdrop-blur-sm">
            <h3 className="mb-3 font-display text-xs uppercase tracking-widest text-primary-200/70">Breakdown</h3>
            <div className="flex flex-col gap-3">
              <DetailRow label="Total Score" value={stats.score} color="text-glow-cyan" />
              <DetailRow label="Chars Typed" value={stats.charsTyped} color="text-glow-success" />
              <DetailRow label="Incorrect Chars" value={stats.incorrectChars} color="text-glow-error" />
              <DetailRow label="Escaped Words" value={stats.escapedWords} color="text-glow-error" />
              <DetailRow label="Net Accuracy" value={`${stats.accuracy}%`} color="text-glow-primary" />
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            onClick={() => handle(onPlayAgain)}
            className="flex items-center gap-2 rounded-xl border border-primary-400/50 bg-primary-600/30 px-8 py-3 font-display tracking-wide text-white transition hover:bg-primary-600/50 hover:shadow-glow-primary"
          >
            <RotateCcw size={18} /> Play Again
          </button>
          <button
            onClick={() => handle(onMainMenu)}
            className="flex items-center gap-2 rounded-xl border border-primary-500/20 bg-space-800/50 px-8 py-3 font-display tracking-wide text-primary-200/80 transition hover:text-white"
          >
            <Home size={18} /> Main Menu
          </button>
          <button
            onClick={() => handle(onSimpleTyping)}
            className="flex items-center gap-2 rounded-xl border border-cyan-glow/30 bg-space-800/50 px-8 py-3 font-display tracking-wide text-cyan-glow transition hover:border-cyan-glow/60"
          >
            <Keyboard size={18} /> Simple Typing
          </button>
        </div>

        <div className="mt-6 flex items-center justify-center gap-2 font-mono text-xs text-primary-200/30">
          <AlertCircle size={12} />
          <span>All statistics calculated from live gameplay data</span>
        </div>
      </div>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  accent,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  accent: 'primary' | 'cyan' | 'success' | 'pink' | 'warning';
}) {
  const colorMap = {
    primary: { glow: 'text-glow-primary', border: 'border-primary-400/40', icon: 'text-primary-300' },
    cyan: { glow: 'text-glow-cyan', border: 'border-cyan-glow/40', icon: 'text-cyan-glow' },
    success: { glow: 'text-glow-success', border: 'border-success-500/40', icon: 'text-success-400' },
    pink: { glow: 'text-glow-pink', border: 'border-pink-glow/40', icon: 'text-pink-glow' },
    warning: { glow: '', border: 'border-warning-500/40', icon: 'text-warning-400' },
  };
  const c = colorMap[accent];
  return (
    <div className={`animate-pop rounded-xl border ${c.border} bg-space-800/60 p-4 backdrop-blur-sm`}>
      <div className={`mb-1.5 flex items-center gap-1.5 ${c.icon}`}>
        {icon}
        <span className="font-display text-[9px] uppercase tracking-widest text-primary-200/50">{label}</span>
      </div>
      <div className={`font-mono text-2xl font-bold ${c.glow}`}>{value}</div>
    </div>
  );
}

function DetailRow({ label, value, color }: { label: string; value: string | number; color: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="font-body text-sm text-primary-200/60">{label}</span>
      <span className={`font-mono text-sm font-bold ${color}`}>{value}</span>
    </div>
  );
}
