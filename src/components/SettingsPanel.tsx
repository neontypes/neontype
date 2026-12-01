import { useState } from 'react';
import { Home, Volume2, VolumeX, Zap, Gauge, BookOpen, Trash2, AlertTriangle, X, Vibrate } from 'lucide-react';
import { audio } from '@/game/audio';
import type { Settings, ShooterRecords, SimpleRecords } from '@/game/types';
import { clearAllRecords } from '@/game/storage';

interface SettingsPanelProps {
  settings: Settings;
  shooterRecords: ShooterRecords;
  simpleRecords: SimpleRecords;
  onSave: (s: Settings) => void;
  onExit: () => void;
}

export function SettingsPanel({ settings, shooterRecords, simpleRecords, onSave, onExit }: SettingsPanelProps) {
  const [local, setLocal] = useState<Settings>(settings);
  const [confirmClear, setConfirmClear] = useState(false);

  const update = (patch: Partial<Settings>) => {
    const next = { ...local, ...patch };
    setLocal(next);
    onSave(next);
    audio.button();
  };

  const doClear = () => {
    clearAllRecords();
    setConfirmClear(false);
    audio.gameOver();
    // reload to refresh menu records
    setTimeout(() => window.location.reload(), 300);
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-start px-4 py-8 sm:py-12">
      <div className="relative z-10 w-full max-w-2xl">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-display text-3xl font-900 tracking-widest text-glow-primary sm:text-4xl">SETTINGS</h2>
          <button onClick={() => { audio.button(); onExit(); }} className="flex h-10 w-10 items-center justify-center rounded-lg border border-primary-500/20 bg-space-800/50 text-primary-200/70 transition hover:text-white">
            <X size={18} />
          </button>
        </div>

        <div className="space-y-4">
          {/* Audio & haptics */}
          <Section icon={<Volume2 size={18} />} title="Audio & Feedback">
            <Toggle
              label="Sound Effects"
              description="Shooting, explosions, level-ups and UI sounds"
              value={local.sound}
              onChange={(v) => update({ sound: v })}
              onIcon={<Volume2 size={16} />}
              offIcon={<VolumeX size={16} />}
            />
            <Toggle
              label="Haptic Feedback"
              description="Subtle vibration on mobile devices for taps, hits and level events"
              value={local.haptics}
              onChange={(v) => update({ haptics: v })}
              onIcon={<Vibrate size={16} />}
              offIcon={<Vibrate size={16} />}
            />
          </Section>

          {/* Gameplay */}
          <Section icon={<Gauge size={18} />} title="Gameplay Preferences">
            <Choice
              label="Spawn Rate"
              description="How quickly words appear in Space Shooter"
              value={local.spawnRate}
              options={[
                { value: 'chill', label: 'Chill' },
                { value: 'normal', label: 'Normal' },
                { value: 'intense', label: 'Intense' },
              ]}
              onChange={(v) => update({ spawnRate: v as Settings['spawnRate'] })}
            />
            <Choice
              label="Word Length"
              description="Preferred word length in Space Shooter"
              value={local.wordLength}
              options={[
                { value: 'short', label: 'Short' },
                { value: 'mixed', label: 'Mixed' },
                { value: 'long', label: 'Long' },
              ]}
              onChange={(v) => update({ wordLength: v as Settings['wordLength'] })}
            />
          </Section>

          {/* Personal records */}
          <Section icon={<Zap size={18} />} title="Personal Records">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <RecordChip label="Best WPM" value={Math.max(shooterRecords.bestWpm, simpleRecords.bestWpm)} />
              <RecordChip label="Top Level" value={shooterRecords.highestLevel} />
              <RecordChip label="Longest Run" value={`${shooterRecords.longestSurvival}s`} />
              <RecordChip label="Best Accuracy" value={`${Math.max(shooterRecords.bestAccuracy, simpleRecords.bestAccuracy)}%`} />
              <RecordChip label="Games Played" value={shooterRecords.totalGames} />
              <RecordChip label="Tests Taken" value={simpleRecords.totalTests} />
            </div>
            {!confirmClear ? (
              <button
                onClick={() => { audio.button(); setConfirmClear(true); }}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-error-500/30 bg-error-500/10 px-4 py-3 font-display text-sm tracking-wide text-error-400 transition hover:bg-error-500/20"
              >
                <Trash2 size={16} /> Clear All Personal Records
              </button>
            ) : (
              <div className="mt-4 rounded-xl border border-error-500/40 bg-error-500/10 p-4">
                <div className="flex items-center gap-2 text-error-400">
                  <AlertTriangle size={18} />
                  <span className="font-display text-sm tracking-wide">This will permanently erase all records. Continue?</span>
                </div>
                <div className="mt-3 flex gap-3">
                  <button
                    onClick={doClear}
                    className="flex-1 rounded-lg border border-error-500/50 bg-error-500/20 px-4 py-2 font-display text-sm text-error-400 transition hover:bg-error-500/30"
                  >
                    Yes, Erase
                  </button>
                  <button
                    onClick={() => { audio.button(); setConfirmClear(false); }}
                    className="flex-1 rounded-lg border border-primary-500/20 bg-space-800/50 px-4 py-2 font-display text-sm text-primary-200/70 transition hover:text-white"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </Section>

          <button
            onClick={() => { audio.button(); onExit(); }}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-primary-400/40 bg-primary-600/20 px-4 py-3 font-display tracking-wide text-white transition hover:bg-primary-600/40 hover:shadow-glow-primary"
          >
            <Home size={18} /> Back to Menu
          </button>
        </div>
      </div>
    </div>
  );
}

function Section({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-primary-500/20 bg-space-800/60 p-5 backdrop-blur-md">
      <div className="mb-4 flex items-center gap-2 text-primary-300">
        {icon}
        <h3 className="font-display text-sm uppercase tracking-widest text-primary-200/80">{title}</h3>
      </div>
      <div className="space-y-4">{children}</div>
    </div>
  );
}

function Toggle({
  label,
  description,
  value,
  onChange,
  onIcon,
  offIcon,
}: {
  label: string;
  description: string;
  value: boolean;
  onChange: (v: boolean) => void;
  onIcon: React.ReactNode;
  offIcon: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <div className="font-body text-sm text-white">{label}</div>
        <div className="font-body text-xs text-primary-200/50">{description}</div>
      </div>
      <button
        onClick={() => onChange(!value)}
        className={`relative h-8 w-14 rounded-full border transition ${value ? 'border-primary-400/60 bg-primary-600/40' : 'border-primary-500/20 bg-space-900/60'}`}
      >
        <span className={`absolute top-1 flex h-6 w-6 items-center justify-center rounded-full transition-all ${value ? 'left-7 bg-primary-300 text-space-900 shadow-glow-primary' : 'left-1 bg-primary-500/30 text-primary-200/50'}`}>
          {value ? onIcon : offIcon}
        </span>
      </button>
    </div>
  );
}

function Choice({
  label,
  description,
  value,
  options,
  onChange,
}: {
  label: string;
  description: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <div className="mb-2 flex flex-col">
        <div className="font-body text-sm text-white">{label}</div>
        <div className="font-body text-xs text-primary-200/50">{description}</div>
      </div>
      <div className="flex gap-2">
        {options.map((o) => (
          <button
            key={o.value}
            onClick={() => onChange(o.value)}
            className={`flex-1 rounded-lg border px-3 py-2 font-display text-xs tracking-wide transition ${
              value === o.value
                ? 'border-primary-400/60 bg-primary-600/30 text-white shadow-glow-primary'
                : 'border-primary-500/20 bg-space-900/40 text-primary-200/60 hover:text-white'
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function RecordChip({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-lg border border-primary-500/15 bg-space-900/40 px-3 py-2 text-center">
      <div className="font-mono text-lg font-bold text-glow-cyan">{value}</div>
      <div className="font-body text-[10px] uppercase tracking-widest text-primary-200/50">{label}</div>
    </div>
  );
}

export function HowToPlay({ onExit }: { onExit: () => void }) {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-start px-4 py-8 sm:py-12">
      <div className="relative z-10 w-full max-w-3xl">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-display text-3xl font-900 tracking-widest text-glow-cyan sm:text-4xl">HOW TO PLAY</h2>
          <button onClick={() => { audio.button(); onExit(); }} className="flex h-10 w-10 items-center justify-center rounded-lg border border-primary-500/20 bg-space-800/50 text-primary-200/70 transition hover:text-white">
            <X size={18} />
          </button>
        </div>

        <div className="space-y-4">
          <Card title="Space Shooter" icon={<Zap size={18} />}>
            <Step n={1}>Words fall from the top of the arena toward your ship.</Step>
            <Step n={2}>Type the first letter of a word to automatically lock onto it. The ship aims and fires on its own.</Step>
            <Step n={3}>If several words share the same first letter, the one closest to your ship is targeted first.</Step>
            <Step n={4}>Finish typing the whole word to destroy it with a final laser blast. You cannot switch targets mid-word.</Step>
            <Step n={5}>If three words escape past the finish line, the mission ends.</Step>
            <Step n={6}>Difficulty rises every 20 seconds — words fall faster and spawn more often.</Step>
          </Card>

          <Card title="Simple Typing" icon={<BookOpen size={18} />}>
            <Step n={1}>Pick a duration from 15s to 120s.</Step>
            <Step n={2}>Type each word exactly, then press SPACE to move to the next one.</Step>
            <Step n={3}>Correct characters glow green, mistakes glow red. Backspace works.</Step>
            <Step n={4}>Your WPM and accuracy update live and are charted in the results.</Step>
          </Card>

          <Card title="Controls" icon={<Gauge size={18} />}>
            <KeyRow keys="A — Z" desc="Type letters to target and destroy words" />
            <KeyRow keys="SPACE" desc="Submit word in Simple Typing" />
            <KeyRow keys="BACKSPACE" desc="Delete last character (Simple Typing)" />
            <KeyRow keys="ESC" desc="Pause game / exit typing test" />
          </Card>
        </div>

        <button
          onClick={() => { audio.button(); onExit(); }}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-primary-400/40 bg-primary-600/20 px-4 py-3 font-display tracking-wide text-white transition hover:bg-primary-600/40 hover:shadow-glow-primary"
        >
          <Home size={18} /> Back to Menu
        </button>
      </div>
    </div>
  );
}

function Card({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-primary-500/20 bg-space-800/60 p-5 backdrop-blur-md">
      <div className="mb-3 flex items-center gap-2 text-primary-300">
        {icon}
        <h3 className="font-display text-sm uppercase tracking-widest text-primary-200/80">{title}</h3>
      </div>
      <div className="space-y-2">{children}</div>
    </div>
  );
}

function Step({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <div className="flex gap-3">
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-primary-400/40 bg-primary-600/20 font-mono text-xs text-primary-200">
        {n}
      </span>
      <p className="font-body text-sm text-primary-200/80">{children}</p>
    </div>
  );
}

function KeyRow({ keys, desc }: { keys: string; desc: string }) {
  return (
    <div className="flex items-center gap-3">
      <kbd className="min-w-[90px] rounded-md border border-primary-400/30 bg-space-900/60 px-2 py-1 text-center font-mono text-xs text-glow-primary">
        {keys}
      </kbd>
      <span className="font-body text-sm text-primary-200/70">{desc}</span>
    </div>
  );
}
