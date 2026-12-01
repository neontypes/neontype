type HapticKind =
  | 'keyTap'
  | 'correct'
  | 'incorrect'
  | 'wordComplete'
  | 'destroy'
  | 'levelUp'
  | 'gameOver'
  | 'backspace';

const SUBTLE = 10;
const SHORT = 24;
const MEDIUM = 40;

const PATTERNS: Record<HapticKind, number | number[]> = {
  keyTap: SUBTLE,
  correct: SUBTLE,
  incorrect: SHORT,
  wordComplete: SHORT,
  destroy: MEDIUM,
  levelUp: [40, 60, 40],
  gameOver: [80, 50, 80, 50, 120],
  backspace: SUBTLE,
};

const DEDUPE_MS = 40;

class HapticsService {
  private enabled = true;
  private supported = typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function';
  private lastFire = new Map<HapticKind, number>();

  setEnabled(enabled: boolean) {
    this.enabled = enabled;
  }

  fire(kind: HapticKind) {
    if (!this.enabled || !this.supported) return;
    try {
      const now = performance.now();
      if (now - (this.lastFire.get(kind) ?? 0) < DEDUPE_MS) return;
      this.lastFire.set(kind, now);
      navigator.vibrate(PATTERNS[kind]);
    } catch {
      /* unsupported or blocked — never crash gameplay */
    }
  }
}

export const haptics = new HapticsService();
