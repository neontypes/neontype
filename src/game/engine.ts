import {
  type FallingWord,
  type Projectile,
  type Particle,
  type FloatingText,
  type Star,
  type WpmSample,
  type AccuracySample,
  type WordTiming,
  type LevelSlice,
  type ShooterStats,
  type Settings,
} from './types';
import { randomWord } from './words';
import { audio } from './audio';
import { haptics } from './haptics';

const MAX_ESCAPE = 3;
const SHIP_Y_RATIO = 0.9; // ship sits at 90% of arena height
const FINISH_LINE_RATIO = 0.86; // words escape past this
const WORD_FONT = '600 22px "Share Tech Mono", monospace';
const WORD_VERTICAL_PADDING = 16;

interface SpawnConfig {
  baseSpeed: number; // px/s at level 1
  speedPerLevel: number;
  baseInterval: number; // ms between spawns at level 1
  intervalPerLevel: number; // ms reduction per level
  minInterval: number;
  maxConcurrent: number;
}

const NORMAL_CONFIG: SpawnConfig = {
  baseSpeed: 42,
  speedPerLevel: 9,
  baseInterval: 2600,
  intervalPerLevel: 150,
  minInterval: 850,
  maxConcurrent: 8,
};
const CHILL_CONFIG: SpawnConfig = {
  ...NORMAL_CONFIG,
  baseSpeed: 34,
  baseInterval: 3200,
  minInterval: 1200,
};
const INTENSE_CONFIG: SpawnConfig = {
  ...NORMAL_CONFIG,
  baseSpeed: 52,
  baseInterval: 2100,
  minInterval: 650,
  maxConcurrent: 10,
};

function configFor(rate: Settings['spawnRate']): SpawnConfig {
  if (rate === 'chill') return CHILL_CONFIG;
  if (rate === 'intense') return INTENSE_CONFIG;
  return NORMAL_CONFIG;
}

export interface EngineCallbacks {
  measureWord: (text: string) => number;
  arenaWidth: () => number;
  arenaHeight: () => number;
  onStats: (snapshot: HudSnapshot) => void;
  onGameOver: (stats: ShooterStats) => void;
  onLevelUp: (level: number) => void;
}

export interface HudSnapshot {
  level: number;
  wpm: number;
  accuracy: number;
  destroyed: number;
  escaped: number;
  maxEscaped: number;
  score: number;
  shipAngle: number;
  shipX: number;
  shipY: number;
  activeTargetId: number | null;
}

export class ShooterEngine {
  private cfg: SpawnConfig;
  private cb: EngineCallbacks;

  words: FallingWord[] = [];
  projectiles: Projectile[] = [];
  particles: Particle[] = [];
  floats: FloatingText[] = [];
  stars: Star[] = [];

  private nextId = 1;
  private nextProjId = 1;

  private activeTargetId: number | null = null;
  shipX = 0;
  shipY = 0;
  shipAngle = -Math.PI / 2; // points up by default

  // timing
  private startTime = 0;
  private lastFrame = 0;
  private lastSpawn = 0;
  private elapsed = 0; // seconds, excludes pauses
  private paused = false;
  private pauseStartedAt = 0;
  private totalPausedTime = 0;

  // level
  private level = 1;
  private levelStartedAt = 0;
  private levelTimeAccum: Record<number, number> = {};
  private levelUpAt = 0; // seconds when current level started
  private readonly LEVEL_DURATION = 20; // seconds per level

  // counters
  private destroyed = 0;
  private escaped = 0;
  private score = 0;

  // typing stats
  private charsTyped = 0;
  private incorrectChars = 0;
  private wpmSamples: WpmSample[] = [];
  private accuracySamples: AccuracySample[] = [];
  private slowestWords: WordTiming[] = [];
  private wordStartTimes = new Map<number, number>(); // wordId -> seconds when first targeted
  private wordFirstCharAt = new Map<number, number>(); // wordId -> seconds
  private charsThisSecond = 0;
  private lastWpmSampleAt = 0;
  private peakWpm = 0;

  private gameOver = false;
  private gameOverFired = false;
  private rafId = 0;
  private lastStatsEmit = 0;

  // visual: brief flash on the active word when locked
  lockFlash = 0;

  constructor(cb: EngineCallbacks, settings: Settings) {
    this.cb = cb;
    this.cfg = configFor(settings.spawnRate);
    this.wordLengthPref = settings.wordLength;
  }

  private wordLengthPref: Settings['wordLength'];

  setSettings(settings: Settings) {
    this.cfg = configFor(settings.spawnRate);
    this.wordLengthPref = settings.wordLength;
  }

  private get width() {
    return this.cb.arenaWidth();
  }
  private get height() {
    return this.cb.arenaHeight();
  }

  start() {
    this.reset();
    this.startTime = performance.now();
    this.lastFrame = this.startTime;
    this.lastSpawn = this.startTime;
    this.levelStartedAt = 0;
    this.levelUpAt = 0;
    this.lastWpmSampleAt = 0;
    this.initStars();
    this.loop();
  }

  private reset() {
    this.words = [];
    this.projectiles = [];
    this.particles = [];
    this.floats = [];
    this.activeTargetId = null;
    this.nextId = 1;
    this.nextProjId = 1;
    this.level = 1;
    this.destroyed = 0;
    this.escaped = 0;
    this.score = 0;
    this.charsTyped = 0;
    this.incorrectChars = 0;
    this.wpmSamples = [];
    this.accuracySamples = [];
    this.slowestWords = [];
    this.wordStartTimes.clear();
    this.wordFirstCharAt.clear();
    this.charsThisSecond = 0;
    this.peakWpm = 0;
    this.elapsed = 0;
    this.totalPausedTime = 0;
    this.gameOver = false;
    this.gameOverFired = false;
    this.paused = false;
    this.levelTimeAccum = {};
  }

  private initStars() {
    const w = this.width || 800;
    const h = this.height || 600;
    this.stars = [];
    const count = Math.floor((w * h) / 9000);
    for (let i = 0; i < count; i++) {
      this.stars.push({
        x: Math.random() * w,
        y: Math.random() * h,
        z: Math.random(),
        size: Math.random() * 1.6 + 0.3,
        twinkle: Math.random() * Math.PI * 2,
      });
    }
  }

  pause() {
    if (this.gameOver || this.paused) return;
    this.paused = true;
    this.pauseStartedAt = performance.now();
  }

  resume() {
    if (!this.paused) return;
    this.paused = false;
    const pausedMs = performance.now() - this.pauseStartedAt;
    this.totalPausedTime += pausedMs;
    this.lastFrame = performance.now();
    this.lastSpawn += pausedMs;
  }

  isPaused() {
    return this.paused;
  }
  isGameOver() {
    return this.gameOver;
  }

  stop() {
    if (this.rafId) cancelAnimationFrame(this.rafId);
    this.rafId = 0;
  }

  private loop = () => {
    this.rafId = requestAnimationFrame(this.loop);
    const now = performance.now();
    const dtMs = now - this.lastFrame;
    this.lastFrame = now;
    if (this.paused || this.gameOver) {
      this.emitStats();
      return;
    }
    const dt = Math.min(0.05, dtMs / 1000); // clamp big frame gaps
    this.update(dt, now);
  };

  private update(dt: number, now: number) {
    this.elapsed = (now - this.startTime - this.totalPausedTime) / 1000;

    // ship position
    const w = this.width;
    const h = this.height;
    this.shipX = w / 2;
    this.shipY = h * SHIP_Y_RATIO;

    // level progression
    if (this.elapsed - this.levelUpAt >= this.LEVEL_DURATION && !this.gameOver) {
      this.levelUp();
    }

    // accumulate level time
    this.levelTimeAccum[this.level] = (this.levelTimeAccum[this.level] || 0) + dt;

    // spawn
    this.maybeSpawn(now);

    // move words
    const finishY = h * FINISH_LINE_RATIO;
    for (const word of this.words) {
      if (!word.active) continue;
      word.y += word.speed * dt;
      if (word.y >= finishY) {
        this.escapeWord(word);
      }
    }

    // move projectiles toward targets
    for (const p of this.projectiles) {
      if (p.done) continue;
      p.life += p.speed * dt;
      if (p.life >= 1) {
        p.life = 1;
        p.done = true;
        this.onProjectileHit(p);
      }
    }
    this.projectiles = this.projectiles.filter((p) => !p.done);

    // update particles
    for (const pt of this.particles) {
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.vx *= 0.96;
      pt.vy *= 0.96;
      pt.life -= dt;
    }
    this.particles = this.particles.filter((p) => p.life > 0);

    // floating texts
    for (const f of this.floats) {
      f.y += f.vy * dt;
      f.life -= dt;
    }
    this.floats = this.floats.filter((f) => f.life > 0);

    // ship aiming
    this.updateShipAim();

    // stars drift
    for (const s of this.stars) {
      s.y += (8 + s.z * 30) * dt;
      s.twinkle += dt * 2;
      if (s.y > h) {
        s.y = 0;
        s.x = Math.random() * w;
      }
    }

    // periodic stat sampling (every 1s)
    if (this.elapsed - this.lastWpmSampleAt >= 1) {
      this.sampleStats();
    }

    // lock flash decay
    if (this.lockFlash > 0) this.lockFlash = Math.max(0, this.lockFlash - dt * 2);

    this.emitStats();
  }

  private updateShipAim() {
    const target = this.activeTargetId
      ? this.words.find((w) => w.id === this.activeTargetId && w.active)
      : null;
    if (target) {
      const dx = target.x - this.shipX;
      const dy = target.y - this.shipY;
      const desired = Math.atan2(dy, dx);
      // smooth angle interpolation
      let diff = desired - this.shipAngle;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      this.shipAngle += diff * Math.min(1, 0.18);
    } else {
      // ease back to pointing up
      let diff = -Math.PI / 2 - this.shipAngle;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      this.shipAngle += diff * Math.min(1, 0.1);
    }
  }

  private maybeSpawn(now: number) {
    const activeCount = this.words.filter((w) => w.active).length;
    const maxConcurrent = Math.min(this.cfg.maxConcurrent, 4 + Math.floor(this.level / 2));
    if (activeCount >= maxConcurrent) return;

    const interval = Math.max(this.cfg.minInterval, this.cfg.baseInterval - this.cfg.intervalPerLevel * (this.level - 1));
    if (now - this.lastSpawn < interval) return;

    // chance to spawn a second word at higher levels
    const bursts = this.level >= 4 && Math.random() < 0.25 + this.level * 0.03 ? 2 : 1;
    for (let i = 0; i < bursts; i++) {
      this.spawnWord();
    }
    this.lastSpawn = now;
  }

  private spawnWord() {
    const text = randomWord(this.level, this.wordLengthPref);
    const width = this.cb.measureWord(text);
    const margin = width / 2 + 24;
    const w = this.width;
    let x = 0;
    let attempts = 0;
    do {
      x = margin + Math.random() * Math.max(1, w - margin * 2);
      attempts++;
    } while (attempts < 8 && this.tooClose(x, width));

    const speed = this.cfg.baseSpeed + this.cfg.speedPerLevel * (this.level - 1) + Math.random() * 12;
    const word: FallingWord = {
      id: this.nextId++,
      text,
      x,
      y: -WORD_VERTICAL_PADDING,
      speed,
      spawnedAt: performance.now(),
      progress: 0,
      active: true,
      width,
    };
    this.words.push(word);
  }

  private tooClose(x: number, width: number): boolean {
    const minGap = width / 2 + 40;
    return this.words.some(
      (w) => w.active && Math.abs(w.x - x) < minGap && Math.abs(w.y - (-WORD_VERTICAL_PADDING)) < 60,
    );
  }

  /** Main keyboard entry point. Returns true if the key was consumed. */
  handleKey(key: string): boolean {
    if (this.gameOver || this.paused) return false;
    if (key.length !== 1) return false;
    const lower = key.toLowerCase();
    if (!/^[a-z]$/.test(lower)) return false;

    // If we already have a locked target, continue typing it.
    if (this.activeTargetId !== null) {
      const target = this.words.find((w) => w.id === this.activeTargetId && w.active);
      if (target) {
        return this.handleKeyForTarget(target, lower);
      }
      // target vanished (escaped/destroyed) — unlock and fall through
      this.activeTargetId = null;
    }

    // No active target: perform automatic target selection on first letter.
    const matches = this.words.filter(
      (w) => w.active && w.text.length > 0 && w.text[0].toLowerCase() === lower,
    );
    if (matches.length === 0) {
      // missed key — count as incorrect
      this.incorrectChars++;
      audio.incorrect();
      haptics.fire('incorrect');
      return true;
    }

    let chosen: FallingWord;
    if (matches.length === 1) {
      chosen = matches[0];
    } else {
      // pick closest to bottom (largest y); tiebreak: older spawnedAt
      chosen = matches.reduce((best, cur) => {
        if (cur.y > best.y) return cur;
        if (cur.y === best.y && cur.spawnedAt < best.spawnedAt) return cur;
        return best;
      });
    }

    this.activeTargetId = chosen.id;
    this.lockFlash = 1;
    if (!this.wordFirstCharAt.has(chosen.id)) {
      this.wordFirstCharAt.set(chosen.id, this.elapsed);
    }
    return this.handleKeyForTarget(chosen, lower);
  }

  private handleKeyForTarget(target: FallingWord, lower: string): boolean {
    const expected = target.text[target.progress].toLowerCase();
    if (lower === expected) {
      target.progress++;
      this.charsTyped++;
      this.charsThisSecond++;
      audio.correct();
      haptics.fire('correct');
      this.fireProjectile(target, 'letter');
      if (target.progress >= target.text.length) {
        this.destroyWord(target);
      }
      return true;
    }
    // wrong key for the locked target
    this.incorrectChars++;
    audio.incorrect();
    haptics.fire('incorrect');
    this.spawnFloat(target.x, target.y - 20, 'MISS', '#ff3b5c');
    return true;
  }

  private fireProjectile(target: FallingWord, kind: 'letter' | 'laser') {
    audio.shoot();
    const p: Projectile = {
      id: this.nextProjId++,
      x: this.shipX,
      y: this.shipY,
      targetId: target.id,
      targetX: target.x,
      targetY: target.y,
      kind,
      life: 0,
      speed: kind === 'laser' ? 4.5 : 3.2,
      done: false,
    };
    this.projectiles.push(p);
  }

  private onProjectileHit(p: Projectile) {
    const target = this.words.find((w) => w.id === p.targetId && w.active);
    if (!target) return;
    if (p.kind === 'laser') {
      this.explode(target.x, target.y, '#ff4dd2', 28);
    } else {
      this.explode(target.x, target.y, '#22e3ff', 8);
    }
  }

  private destroyWord(target: FallingWord) {
    target.active = false;
    this.destroyed++;
    this.score += Math.round(target.text.length * 10 * (1 + this.level * 0.15));

    // final laser blast
    this.fireProjectile(target, 'laser');
    audio.destroy();
    haptics.fire('destroy');
    this.explode(target.x, target.y, '#a978f0', 24);
    this.spawnFloat(target.x, target.y - 10, `+${Math.round(target.text.length * 10 * (1 + this.level * 0.15))}`, '#34f5c5');

    // word timing
    const startAt = this.wordFirstCharAt.get(target.id);
    if (startAt !== undefined) {
      const secs = this.elapsed - startAt;
      this.slowestWords.push({ word: target.text, seconds: secs, level: this.level });
    }

    // unlock targeting
    if (this.activeTargetId === target.id) {
      this.activeTargetId = null;
    }

    // remove word after a short fade (set inactive, prune later)
    this.words = this.words.filter((w) => w.id !== target.id);
    this.wordStartTimes.delete(target.id);
    this.wordFirstCharAt.delete(target.id);
  }

  private escapeWord(word: FallingWord) {
    if (!word.active) return;
    word.active = false;
    this.escaped++;
    this.spawnFloat(word.x, word.y, 'ESCAPED', '#ff3b5c');
    this.explode(word.x, word.y, '#ff3b5c', 14);
    if (this.activeTargetId === word.id) {
      this.activeTargetId = null;
    }
    this.words = this.words.filter((w) => w.id !== word.id);
    this.wordStartTimes.delete(word.id);
    this.wordFirstCharAt.delete(word.id);

    if (this.escaped >= MAX_ESCAPE && !this.gameOver) {
      this.triggerGameOver();
    }
  }

  private triggerGameOver() {
    this.gameOver = true;
    audio.gameOver();
    haptics.fire('gameOver');
    this.emitStats();
    // finalize last sample
    this.sampleStats();
    const stats = this.computeFinalStats();
    if (!this.gameOverFired) {
      this.gameOverFired = true;
      this.cb.onGameOver(stats);
    }
  }

  private levelUp() {
    this.level++;
    this.levelUpAt = this.elapsed;
    audio.levelUp();
    haptics.fire('levelUp');
    this.spawnFloat(this.shipX, this.shipY - 60, `LEVEL ${this.level}`, '#a978f0');
    this.cb.onLevelUp(this.level);
  }

  private explode(x: number, y: number, color: string, count: number) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 40 + Math.random() * 180;
      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0.4 + Math.random() * 0.6,
        maxLife: 1,
        size: 1 + Math.random() * 2.5,
        color,
      });
    }
  }

  private spawnFloat(x: number, y: number, text: string, color: string) {
    this.floats.push({ x, y, text, color, life: 1.2, maxLife: 1.2, vy: -40 });
  }

  private sampleStats() {
    const t = this.elapsed;
    // WPM: charsTyped/5 over minutes elapsed
    const minutes = t / 60;
    const wpm = minutes > 0 ? this.charsTyped / 5 / minutes : 0;
    this.wpmSamples.push({ t, wpm: Math.round(wpm) });
    if (wpm > this.peakWpm) this.peakWpm = wpm;

    const totalKeys = this.charsTyped + this.incorrectChars;
    const acc = totalKeys > 0 ? (this.charsTyped / totalKeys) * 100 : 100;
    this.accuracySamples.push({ t, accuracy: Math.round(acc) });

    this.lastWpmSampleAt = t;
  }

  private currentWpm(): number {
    const minutes = this.elapsed / 60;
    return minutes > 0 ? this.charsTyped / 5 / minutes : 0;
  }

  private currentAccuracy(): number {
    const total = this.charsTyped + this.incorrectChars;
    return total > 0 ? (this.charsTyped / total) * 100 : 100;
  }

  private emitStats() {
    if (performance.now() - this.lastStatsEmit < 100) return;
    this.lastStatsEmit = performance.now();
    this.cb.onStats({
      level: this.level,
      wpm: Math.round(this.currentWpm()),
      accuracy: Math.round(this.currentAccuracy()),
      destroyed: this.destroyed,
      escaped: this.escaped,
      maxEscaped: MAX_ESCAPE,
      score: this.score,
      shipAngle: this.shipAngle,
      shipX: this.shipX,
      shipY: this.shipY,
      activeTargetId: this.activeTargetId,
    });
  }

  private computeFinalStats(): ShooterStats {
    const avgWpm = this.currentWpm();
    const totalKeys = this.charsTyped + this.incorrectChars;
    const accuracy = totalKeys > 0 ? (this.charsTyped / totalKeys) * 100 : 100;

    const slowest = this.slowestWords.slice().sort((a, b) => b.seconds - a.seconds).slice(0, 5);

    const levelTime: LevelSlice[] = Object.entries(this.levelTimeAccum).map(
      ([level, seconds]) => ({ level: Number(level), seconds: Math.round(seconds) }),
    );

    return {
      avgWpm: Math.round(avgWpm),
      peakWpm: Math.round(this.peakWpm),
      accuracy: Math.round(accuracy),
      highestLevel: this.level,
      survivalSeconds: Math.round(this.elapsed),
      wordsDestroyed: this.destroyed,
      wpmOverTime: this.wpmSamples,
      accuracyOverTime: this.accuracySamples,
      levelTime,
      slowestWords: slowest,
      charsTyped: this.charsTyped,
      incorrectChars: this.incorrectChars,
      escapedWords: this.escaped,
      score: this.score,
    };
  }

  // expose for renderer
  getActiveTargetId() {
    return this.activeTargetId;
  }
}

export { WORD_FONT, MAX_ESCAPE, FINISH_LINE_RATIO, SHIP_Y_RATIO };
