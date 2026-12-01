export type Screen = 'menu' | 'shooter' | 'simple' | 'settings' | 'learn' | 'howto';

export interface FallingWord {
  id: number;
  text: string;
  x: number; // canvas px, center
  y: number; // canvas px, top
  speed: number; // px per second
  spawnedAt: number; // ms timestamp
  progress: number; // chars typed correctly
  active: boolean;
  width: number; // measured px width on canvas
}

export interface Projectile {
  id: number;
  x: number;
  y: number;
  targetId: number;
  targetX: number;
  targetY: number;
  kind: 'letter' | 'laser';
  life: number; // 0..1 progress toward target
  speed: number; // progress per second
  done: boolean;
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number; // remaining seconds
  maxLife: number;
  size: number;
  color: string;
}

export interface FloatingText {
  x: number;
  y: number;
  text: string;
  color: string;
  life: number;
  maxLife: number;
  vy: number;
}

export interface Star {
  x: number;
  y: number;
  z: number; // depth 0..1
  size: number;
  twinkle: number;
}

export interface WpmSample {
  t: number; // seconds since game start
  wpm: number;
}

export interface AccuracySample {
  t: number;
  accuracy: number; // 0..100
}

export interface WordTiming {
  word: string;
  seconds: number;
  level: number;
}

export interface LevelSlice {
  level: number;
  seconds: number;
}

export interface ShooterStats {
  avgWpm: number;
  peakWpm: number;
  accuracy: number;
  highestLevel: number;
  survivalSeconds: number;
  wordsDestroyed: number;
  wpmOverTime: WpmSample[];
  accuracyOverTime: AccuracySample[];
  levelTime: LevelSlice[];
  slowestWords: WordTiming[];
  charsTyped: number;
  incorrectChars: number;
  escapedWords: number;
  score: number;
}

export interface SimpleStats {
  avgWpm: number;
  accuracy: number;
  correctWords: number;
  incorrectWords: number;
  charsTyped: number;
  timeTaken: number;
  wpmOverTime: WpmSample[];
  accuracyOverTime: AccuracySample[];
  correctChars: number;
  incorrectChars: number;
  wordsAttempted: number;
}

export interface ShooterRecords {
  bestWpm: number;
  highestLevel: number;
  longestSurvival: number;
  bestAccuracy: number;
  totalGames: number;
  bestScore: number;
}

export interface SimpleRecords {
  bestWpm: number;
  bestAccuracy: number;
  bestCorrectWords: number;
  totalTests: number;
}

export interface Settings {
  sound: boolean;
  haptics: boolean;
  spawnRate: 'normal' | 'intense' | 'chill';
  wordLength: 'mixed' | 'short' | 'long';
}

export const DEFAULT_SHOOTER_RECORDS: ShooterRecords = {
  bestWpm: 0,
  highestLevel: 0,
  longestSurvival: 0,
  bestAccuracy: 0,
  totalGames: 0,
  bestScore: 0,
};

export const DEFAULT_SIMPLE_RECORDS: SimpleRecords = {
  bestWpm: 0,
  bestAccuracy: 0,
  bestCorrectWords: 0,
  totalTests: 0,
};

export const DEFAULT_SETTINGS: Settings = {
  sound: true,
  haptics: true,
  spawnRate: 'normal',
  wordLength: 'mixed',
};
