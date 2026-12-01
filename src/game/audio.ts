// Procedural sound synthesis using the Web Audio API.
// No external assets — all sounds generated from oscillators.

class AudioEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private muted = false;
  private started = false;

  private ensure(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return null;
      this.ctx = new Ctor();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.5;
      this.master.connect(this.ctx.destination);
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  /** Call once after a user gesture to unlock audio on mobile/Safari. */
  unlock() {
    this.started = true;
    this.ensure();
  }

  setMuted(m: boolean) {
    this.muted = m;
    if (this.master) {
      this.master.gain.value = m ? 0 : 0.5;
    }
  }

  isMuted() {
    return this.muted;
  }

  private tone(opts: {
    freq: number;
    type?: OscillatorType;
    duration: number;
    volume?: number;
    sweep?: number; // target freq for a glide
    delay?: number;
  }) {
    const ctx = this.ensure();
    if (!ctx || !this.master || this.muted || !this.started) return;
    const t0 = ctx.currentTime + (opts.delay ?? 0);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = opts.type ?? 'sine';
    osc.frequency.setValueAtTime(opts.freq, t0);
    if (opts.sweep !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(1, opts.sweep), t0 + opts.duration);
    }
    const vol = opts.volume ?? 0.3;
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + opts.duration);
    osc.connect(gain);
    gain.connect(this.master);
    osc.start(t0);
    osc.stop(t0 + opts.duration + 0.02);
  }

  private noise(duration: number, volume = 0.25, filterFreq = 1200, delay = 0) {
    const ctx = this.ensure();
    if (!ctx || !this.master || this.muted || !this.started) return;
    const t0 = ctx.currentTime + delay;
    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = filterFreq;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(volume, t0);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.master);
    src.start(t0);
    src.stop(t0 + duration + 0.02);
  }

  correct() {
    this.tone({ freq: 880, type: 'triangle', duration: 0.08, volume: 0.18, sweep: 1320 });
  }

  incorrect() {
    this.tone({ freq: 180, type: 'square', duration: 0.12, volume: 0.14, sweep: 90 });
  }

  shoot() {
    this.tone({ freq: 1200, type: 'sawtooth', duration: 0.06, volume: 0.1, sweep: 420 });
  }

  destroy() {
    this.noise(0.22, 0.32, 1800);
    this.tone({ freq: 320, type: 'triangle', duration: 0.18, volume: 0.2, sweep: 80 });
  }

  laser() {
    this.tone({ freq: 220, type: 'sawtooth', duration: 0.3, volume: 0.28, sweep: 1400 });
    this.tone({ freq: 440, type: 'square', duration: 0.3, volume: 0.12, sweep: 2200, delay: 0.02 });
  }

  levelUp() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, i) => this.tone({ freq: f, type: 'triangle', duration: 0.16, volume: 0.22, delay: i * 0.08 }));
  }

  gameOver() {
    const notes = [523.25, 415.3, 311.13, 207.65];
    notes.forEach((f, i) => this.tone({ freq: f, type: 'sawtooth', duration: 0.4, volume: 0.2, delay: i * 0.16 }));
    this.noise(0.6, 0.18, 600, 0.3);
  }

  button() {
    this.tone({ freq: 660, type: 'triangle', duration: 0.05, volume: 0.1, sweep: 880 });
  }

  start() {
    this.tone({ freq: 330, type: 'triangle', duration: 0.12, volume: 0.18, sweep: 880 });
    this.tone({ freq: 660, type: 'triangle', duration: 0.18, volume: 0.16, delay: 0.1 });
  }

  countdown() {
    this.tone({ freq: 440, type: 'square', duration: 0.08, volume: 0.14 });
  }
}

export const audio = new AudioEngine();
