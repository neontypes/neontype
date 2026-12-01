import {
  DEFAULT_SETTINGS,
  DEFAULT_SHOOTER_RECORDS,
  DEFAULT_SIMPLE_RECORDS,
  type Settings,
  type ShooterRecords,
  type SimpleRecords,
} from './types';

const SHOOTER_KEY = 'typeverse.shooter.records';
const SIMPLE_KEY = 'typeverse.simple.records';
const SETTINGS_KEY = 'typeverse.settings';

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      return { ...fallback, ...parsed };
    }
    return fallback;
  } catch {
    return fallback;
  }
}

export function loadShooterRecords(): ShooterRecords {
  if (typeof localStorage === 'undefined') return DEFAULT_SHOOTER_RECORDS;
  return safeParse(localStorage.getItem(SHOOTER_KEY), DEFAULT_SHOOTER_RECORDS);
}

export function saveShooterRecords(r: ShooterRecords) {
  if (typeof localStorage === 'undefined') return;
  try {
    localStorage.setItem(SHOOTER_KEY, JSON.stringify(r));
  } catch {
    /* ignore quota errors */
  }
}

export function loadSimpleRecords(): SimpleRecords {
  if (typeof localStorage === 'undefined') return DEFAULT_SIMPLE_RECORDS;
  return safeParse(localStorage.getItem(SIMPLE_KEY), DEFAULT_SIMPLE_RECORDS);
}

export function saveSimpleRecords(r: SimpleRecords) {
  if (typeof localStorage === 'undefined') return;
  try {
    localStorage.setItem(SIMPLE_KEY, JSON.stringify(r));
  } catch {
    /* ignore */
  }
}

export function loadSettings(): Settings {
  if (typeof localStorage === 'undefined') return DEFAULT_SETTINGS;
  return safeParse(localStorage.getItem(SETTINGS_KEY), DEFAULT_SETTINGS);
}

export function saveSettings(s: Settings) {
  if (typeof localStorage === 'undefined') return;
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(s));
  } catch {
    /* ignore */
  }
}

export function clearAllRecords() {
  if (typeof localStorage === 'undefined') return;
  try {
    localStorage.removeItem(SHOOTER_KEY);
    localStorage.removeItem(SIMPLE_KEY);
  } catch {
    /* ignore */
  }
}

export function updateShooterRecords(stats: {
  avgWpm: number;
  highestLevel: number;
  survivalSeconds: number;
  accuracy: number;
  score: number;
}): ShooterRecords {
  const prev = loadShooterRecords();
  const next: ShooterRecords = {
    bestWpm: Math.max(prev.bestWpm, Math.round(stats.avgWpm)),
    highestLevel: Math.max(prev.highestLevel, stats.highestLevel),
    longestSurvival: Math.max(prev.longestSurvival, Math.round(stats.survivalSeconds)),
    bestAccuracy: Math.max(prev.bestAccuracy, Math.round(stats.accuracy)),
    totalGames: prev.totalGames + 1,
    bestScore: Math.max(prev.bestScore, stats.score),
  };
  saveShooterRecords(next);
  return next;
}

export function updateSimpleRecords(stats: {
  avgWpm: number;
  accuracy: number;
  correctWords: number;
}): SimpleRecords {
  const prev = loadSimpleRecords();
  const next: SimpleRecords = {
    bestWpm: Math.max(prev.bestWpm, Math.round(stats.avgWpm)),
    bestAccuracy: Math.max(prev.bestAccuracy, Math.round(stats.accuracy)),
    bestCorrectWords: Math.max(prev.bestCorrectWords, stats.correctWords),
    totalTests: prev.totalTests + 1,
  };
  saveSimpleRecords(next);
  return next;
}
