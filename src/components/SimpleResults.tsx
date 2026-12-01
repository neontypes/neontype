import { RotateCcw, Home, Crosshair, Gauge, Target, Check, X, Hash, Clock, Type } from 'lucide-react';
import { LineChart } from './Charts';
import { audio } from '@/game/audio';
import type { SimpleStats } from '@/game/types';

interface SimpleResultsProps {
  stats: SimpleStats;
  isRecord: boolean;
  onTryAgain: () => void;
  onMainMenu: () => void;
  onShooter: () => void;
}

export function SimpleResults({ stats, isRecord, onTryAgain, onMainMenu, onShooter }: SimpleResultsProps) {
  const wpmData = stats.wpmOverTime.map((d) => ({ t: d.t, value: d.wpm }));
  const accData = stats.accuracyOverTime.map((d) => ({ t: d.t, value: d.accuracy }));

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
          <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-cyan-glow/30 bg-cyan-glow/10 px-4 py-1">
            <Check size={14} className="text-cyan-glow" />
            <span className="font-display text-xs uppercase tracking-widest text-cyan-glow">Test Complete</span>
          </div>
          <h1 className="font-display text-4xl font-900 tracking-widest text-white sm:text-6xl">
            <span className="text-glow-cyan">RESULTS</span>
          </h1>
          <p className="mt-2 font-body text-sm uppercase tracking-[0.3em] text-primary-200/50">
            {stats.timeTaken}s typing test
          </p>
          {isRecord && (
            <div className="animate-pop mt-4 inline-flex items-center gap-2 rounded-full border border-warning-500/40 bg-warning-500/10 px-4 py-1.5">
              <Target size={16} className="text-warning-400" />
              <span className="font-display text-sm uppercase tracking-widest text-warning-400">New Personal Record</span>
            </div>
          )}
        </div>

        {/* Main stat cards */}
        <div className="animate-slide-up grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          <StatCard icon={<Gauge size={18} />} label="Avg WPM" value={stats.avgWpm} accent="cyan" />
          <StatCard icon={<Target size={18} />} label="Accuracy" value={`${stats.accuracy}%`} accent="success" />
          <StatCard icon={<Check size={18} />} label="Correct Words" value={stats.correctWords} accent="success" />
          <StatCard icon={<X size={18} />} label="Incorrect Words" value={stats.incorrectWords} accent="error" />
          <StatCard icon={<Hash size={18} />} label="Chars Typed" value={stats.charsTyped} accent="primary" />
          <StatCard icon={<Clock size={18} />} label="Time" value={`${stats.timeTaken}s`} accent="warning" />
        </div>

        {/* Charts */}
        <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <LineChart data={wpmData} color="#22e3ff" label="WPM Over Time" />
          <LineChart data={accData} color="#34f5c5" label="Accuracy Over Time" unit="%" maxValue={100} />
        </div>

        {/* Extra stats */}
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-primary-500/20 bg-space-800/60 p-5 backdrop-blur-sm">
            <div className="mb-3 flex items-center gap-2 text-success-400">
              <Check size={16} />
              <h3 className="font-display text-xs uppercase tracking-widest text-primary-200/70">Correct Chars</h3>
            </div>
            <div className="font-mono text-3xl font-bold text-glow-success">{stats.correctChars}</div>
          </div>
          <div className="rounded-xl border border-primary-500/20 bg-space-800/60 p-5 backdrop-blur-sm">
            <div className="mb-3 flex items-center gap-2 text-error-400">
              <X size={16} />
              <h3 className="font-display text-xs uppercase tracking-widest text-primary-200/70">Incorrect Chars</h3>
            </div>
            <div className="font-mono text-3xl font-bold text-glow-error">{stats.incorrectChars}</div>
          </div>
          <div className="rounded-xl border border-primary-500/20 bg-space-800/60 p-5 backdrop-blur-sm">
            <div className="mb-3 flex items-center gap-2 text-primary-300">
              <Type size={16} />
              <h3 className="font-display text-xs uppercase tracking-widest text-primary-200/70">Words Attempted</h3>
            </div>
            <div className="font-mono text-3xl font-bold text-glow-primary">{stats.wordsAttempted}</div>
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            onClick={() => handle(onTryAgain)}
            className="flex items-center gap-2 rounded-xl border border-cyan-glow/50 bg-cyan-glow/10 px-8 py-3 font-display tracking-wide text-cyan-glow transition hover:bg-cyan-glow/20 hover:shadow-glow-cyan"
          >
            <RotateCcw size={18} /> Try Again
          </button>
          <button
            onClick={() => handle(onMainMenu)}
            className="flex items-center gap-2 rounded-xl border border-primary-500/20 bg-space-800/50 px-8 py-3 font-display tracking-wide text-primary-200/80 transition hover:text-white"
          >
            <Home size={18} /> Main Menu
          </button>
          <button
            onClick={() => handle(onShooter)}
            className="flex items-center gap-2 rounded-xl border border-primary-400/40 bg-primary-600/20 px-8 py-3 font-display tracking-wide text-primary-200 transition hover:bg-primary-600/40 hover:shadow-glow-primary"
          >
            <Crosshair size={18} /> Space Shooter
          </button>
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
  accent: 'primary' | 'cyan' | 'success' | 'error' | 'warning';
}) {
  const colorMap = {
    primary: { glow: 'text-glow-primary', border: 'border-primary-400/40', icon: 'text-primary-300' },
    cyan: { glow: 'text-glow-cyan', border: 'border-cyan-glow/40', icon: 'text-cyan-glow' },
    success: { glow: 'text-glow-success', border: 'border-success-500/40', icon: 'text-success-400' },
    error: { glow: 'text-glow-error', border: 'border-error-500/40', icon: 'text-error-400' },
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
