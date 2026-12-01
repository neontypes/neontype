import { Crosshair, Keyboard, Settings as SettingsIcon, HelpCircle, Rocket, GraduationCap } from 'lucide-react';
import { audio } from '@/game/audio';
import { InternalLink } from '@/components/InternalLink';
import type { Screen, ShooterRecords, SimpleRecords } from '@/game/types';

interface MainMenuProps {
  onNavigate: (screen: Screen) => void;
  shooterRecords: ShooterRecords;
  simpleRecords: SimpleRecords;
}

export function MainMenu({ onNavigate, shooterRecords, simpleRecords }: MainMenuProps) {
  const go = (screen: Screen) => {
    audio.button();
    onNavigate(screen);
  };

  const hasShooter = shooterRecords.totalGames > 0;
  const hasSimple = simpleRecords.totalTests > 0;

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-start px-4 py-8 sm:py-12">
      <div className="relative z-10 flex w-full max-w-5xl flex-col items-center">
        {/* Logo */}
        <div className="animate-slide-up mb-2 text-center">
          <h1 className="font-display text-5xl font-900 tracking-[0.2em] text-white sm:text-7xl md:text-8xl">
            <span className="text-glow-cyan">NEON</span>
            <span className="text-glow-primary">TYPE</span>
          </h1>
          <div className="mx-auto mt-3 h-px w-64 bg-gradient-to-r from-transparent via-primary-400 to-transparent" />
          <p className="mt-3 font-body text-sm uppercase tracking-[0.4em] text-primary-200/70 sm:text-base">
            Type Fast. Aim Precisely. Survive the Universe.
          </p>
        </div>

        {/* Mode buttons */}
        <div className="mt-10 grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2">
          <ModeButton
            icon={<Crosshair size={28} />}
            title="Space Shooter"
            subtitle="Type to destroy falling words"
            accent="primary"
            onClick={() => go('shooter')}
            featured
          />
          <ModeButton
            icon={<Keyboard size={28} />}
            title="Simple Typing"
            subtitle="Timed typing practice test"
            accent="cyan"
            onClick={() => go('simple')}
          />
        </div>

        {/* Secondary nav */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <SmallButton icon={<SettingsIcon size={18} />} label="Settings" onClick={() => go('settings')} />
          <SmallButton icon={<GraduationCap size={18} />} label="Learn to Type" href="/learn" onClick={() => go('learn')} />
          <SmallButton icon={<HelpCircle size={18} />} label="How to Play" onClick={() => go('howto')} />
        </div>

        {/* Personal best preview */}
        {(hasShooter || hasSimple) && (
          <div className="animate-fade-in mt-10 grid w-full max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
            {hasShooter && (
              <>
                <StatChip label="Best WPM" value={shooterRecords.bestWpm} accent="text-glow-primary" />
                <StatChip label="Top Level" value={shooterRecords.highestLevel} accent="text-glow-cyan" />
                <StatChip label="Longest Run" value={`${shooterRecords.longestSurvival}s`} accent="text-glow-pink" />
                <StatChip label="Best Score" value={shooterRecords.bestScore} accent="text-glow-success" />
              </>
            )}
            {!hasShooter && hasSimple && (
              <>
                <StatChip label="Best WPM" value={simpleRecords.bestWpm} accent="text-glow-primary" />
                <StatChip label="Best Accuracy" value={`${simpleRecords.bestAccuracy}%`} accent="text-glow-cyan" />
                <StatChip label="Best Correct" value={simpleRecords.bestCorrectWords} accent="text-glow-pink" />
                <StatChip label="Tests Taken" value={simpleRecords.totalTests} accent="text-glow-success" />
              </>
            )}
          </div>
        )}

        <div className="mt-10 flex items-center gap-2 font-mono text-xs text-primary-200/40">
          <Rocket size={12} />
          <span>v1.0 · Frontend-only MVP · Records saved locally</span>
        </div>
      </div>
    </div>
  );
}

function ModeButton({
  icon,
  title,
  subtitle,
  accent,
  onClick,
  featured,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  accent: 'primary' | 'cyan';
  onClick: () => void;
  featured?: boolean;
}) {
  const accentColor = accent === 'primary' ? '#a978f0' : '#22e3ff';
  return (
    <button
      onClick={onClick}
      className={`group relative overflow-hidden rounded-2xl border bg-space-800/60 p-6 text-left backdrop-blur-md transition-all duration-300 hover:scale-[1.02] hover:bg-space-700/70 ${
        featured ? 'border-primary-400/50 shadow-glow-primary' : 'border-cyan-glow/30 hover:shadow-glow-cyan'
      }`}
      style={{ clipPath: 'polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px))' }}
    >
      <div
        className="absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-20 blur-2xl transition-opacity group-hover:opacity-40"
        style={{ background: accentColor }}
      />
      <div className="relative flex items-center gap-4">
        <div
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border"
          style={{ borderColor: `${accentColor}66`, color: accentColor, boxShadow: `0 0 16px ${accentColor}44` }}
        >
          {icon}
        </div>
        <div>
          <div className="font-display text-xl font-700 tracking-wide text-white">{title}</div>
          <div className="mt-0.5 font-body text-sm text-primary-200/60">{subtitle}</div>
        </div>
      </div>
    </button>
  );
}

function SmallButton({
  icon,
  label,
  onClick,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  href?: string;
}) {
  const className =
    'flex items-center gap-2 rounded-lg border border-primary-500/20 bg-space-800/40 px-4 py-2 font-body text-sm text-primary-200/80 backdrop-blur-sm transition-all hover:border-primary-400/50 hover:text-white hover:shadow-glow-primary';
  const content = (
    <>
      {icon}
      <span>{label}</span>
    </>
  );
  if (href) {
    return (
      <InternalLink href={href} onNavigate={onClick} className={className}>
        {content}
      </InternalLink>
    );
  }
  return (
    <button onClick={onClick} className={className}>
      {content}
    </button>
  );
}

function StatChip({ label, value, accent }: { label: string; value: string | number; accent: string }) {
  return (
    <div className="rounded-xl border border-primary-500/15 bg-space-800/40 px-4 py-3 text-center backdrop-blur-sm">
      <div className={`font-mono text-2xl font-bold ${accent}`}>{value}</div>
      <div className="mt-1 font-body text-[10px] uppercase tracking-widest text-primary-200/50">{label}</div>
    </div>
  );
}
