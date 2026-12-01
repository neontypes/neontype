import { ShooterEngine, WORD_FONT, FINISH_LINE_RATIO, SHIP_Y_RATIO } from './engine';
import type { FallingWord } from './types';

export class Renderer {
  private ctx: CanvasRenderingContext2D;
  private canvas: HTMLCanvasElement;
  private dpr = 1;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) throw new Error('2D context unavailable');
    this.ctx = ctx;
  }

  resize(width: number, height: number) {
    this.dpr = Math.min(2, window.devicePixelRatio || 1);
    this.canvas.width = Math.floor(width * this.dpr);
    this.canvas.height = Math.floor(height * this.dpr);
    this.canvas.style.width = `${width}px`;
    this.canvas.style.height = `${height}px`;
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }

  measureWord(text: string): number {
    this.ctx.save();
    this.ctx.font = WORD_FONT;
    const w = this.ctx.measureText(text).width;
    this.ctx.restore();
    return w;
  }

  draw(engine: ShooterEngine, width: number, height: number) {
    const ctx = this.ctx;
    const finishY = height * FINISH_LINE_RATIO;

    // background
    const grad = ctx.createLinearGradient(0, 0, 0, height);
    grad.addColorStop(0, '#0a0420');
    grad.addColorStop(0.5, '#05010f');
    grad.addColorStop(1, '#120a33');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // stars
    this.drawStars(engine);

    // grid floor lines converging toward ship (perspective)
    this.drawPerspectiveGrid(width, height);

    // finish line
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 59, 92, 0.35)';
    ctx.setLineDash([10, 10]);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, finishY);
    ctx.lineTo(width, finishY);
    ctx.stroke();
    ctx.restore();

    // words
    const activeTargetId = engine.getActiveTargetId();
    for (const word of engine.words) {
      if (!word.active) continue;
      this.drawWord(word, word.id === activeTargetId, engine.lockFlash);
    }

    // projectiles
    for (const p of engine.projectiles) {
      this.drawProjectile(p.x, p.y, p.targetX, p.targetY, p.life, p.kind);
    }

    // ship
    this.drawShip(engine.shipX, engine.shipY, engine.shipAngle, activeTargetId !== null);

    // particles
    for (const pt of engine.particles) {
      const alpha = Math.max(0, pt.life / pt.maxLife);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = pt.color;
      ctx.shadowColor = pt.color;
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;

    // floating texts
    for (const f of engine.floats) {
      const alpha = Math.max(0, f.life / f.maxLife);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = f.color;
      ctx.font = '700 16px Orbitron, sans-serif';
      ctx.textAlign = 'center';
      ctx.shadowColor = f.color;
      ctx.shadowBlur = 10;
      ctx.fillText(f.text, f.x, f.y);
    }
    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
  }

  private drawStars(engine: ShooterEngine) {
    const ctx = this.ctx;
    for (const s of engine.stars) {
      const tw = 0.5 + 0.5 * Math.sin(s.twinkle);
      ctx.globalAlpha = 0.3 + 0.7 * s.z * tw;
      ctx.fillStyle = s.z > 0.7 ? '#c9aaf6' : '#ffffff';
      ctx.fillRect(s.x, s.y, s.size, s.size);
    }
    ctx.globalAlpha = 1;
  }

  private drawPerspectiveGrid(width: number, height: number) {
    const ctx = this.ctx;
    ctx.save();
    ctx.strokeStyle = 'rgba(124, 47, 224, 0.08)';
    ctx.lineWidth = 1;
    const cx = width / 2;
    const horizon = height * 0.45;
    // vertical lines fanning out
    const lines = 12;
    for (let i = -lines; i <= lines; i++) {
      const xBottom = cx + (i / lines) * width * 1.2;
      ctx.beginPath();
      ctx.moveTo(cx, horizon);
      ctx.lineTo(xBottom, height);
      ctx.stroke();
    }
    // horizontal lines getting denser toward bottom
    for (let i = 1; i <= 8; i++) {
      const t = i / 8;
      const y = horizon + (height - horizon) * (t * t);
      ctx.globalAlpha = 0.05 + t * 0.07;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }
    ctx.restore();
  }

  private drawWord(word: FallingWord, isActive: boolean, lockFlash: number) {
    const ctx = this.ctx;
    ctx.save();
    ctx.font = WORD_FONT;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';

    const padX = 14;
    const boxW = word.width + padX * 2;
    const boxH = 36;
    const left = word.x - boxW / 2;
    const top = word.y;

    // box
    const flash = isActive ? lockFlash : 0;
    if (isActive) {
      ctx.shadowColor = '#a978f0';
      ctx.shadowBlur = 18 + flash * 16;
      ctx.fillStyle = `rgba(58, 12, 116, ${0.55 + flash * 0.3})`;
    } else {
      ctx.shadowColor = 'rgba(34, 227, 255, 0.4)';
      ctx.shadowBlur = 8;
      ctx.fillStyle = 'rgba(18, 10, 51, 0.6)';
    }
    this.roundRect(left, top, boxW, boxH, 8);
    ctx.fill();

    // border
    ctx.shadowBlur = 0;
    ctx.strokeStyle = isActive ? '#a978f0' : 'rgba(34, 227, 255, 0.5)';
    ctx.lineWidth = isActive ? 2 : 1.2;
    this.roundRect(left, top, boxW, boxH, 8);
    ctx.stroke();

    // text with progress highlight
    const textX = left + padX;
    const textY = top + boxH / 2;
    const typed = word.text.slice(0, word.progress);
    const remaining = word.text.slice(word.progress);

    if (typed) {
      ctx.fillStyle = '#34f5c5';
      ctx.shadowColor = 'rgba(16, 217, 154, 0.8)';
      ctx.shadowBlur = 8;
      ctx.fillText(typed, textX, textY);
    }
    const typedWidth = ctx.measureText(typed).width;
    if (remaining) {
      ctx.fillStyle = isActive ? '#ffffff' : '#e9defb';
      ctx.shadowColor = isActive ? 'rgba(169, 120, 240, 0.9)' : 'rgba(0,0,0,0)';
      ctx.shadowBlur = isActive ? 6 : 0;
      ctx.fillText(remaining, textX + typedWidth, textY);
    }

    // target indicator
    if (isActive) {
      ctx.shadowBlur = 0;
      ctx.strokeStyle = '#ff4dd2';
      ctx.lineWidth = 2;
      const cornerLen = 10;
      ctx.beginPath();
      // top-left
      ctx.moveTo(left, top + cornerLen);
      ctx.lineTo(left, top);
      ctx.lineTo(left + cornerLen, top);
      // top-right
      ctx.moveTo(left + boxW - cornerLen, top);
      ctx.lineTo(left + boxW, top);
      ctx.lineTo(left + boxW, top + cornerLen);
      // bottom-left
      ctx.moveTo(left, top + boxH - cornerLen);
      ctx.lineTo(left, top + boxH);
      ctx.lineTo(left + cornerLen, top + boxH);
      // bottom-right
      ctx.moveTo(left + boxW - cornerLen, top + boxH);
      ctx.lineTo(left + boxW, top + boxH);
      ctx.lineTo(left + boxW, top + boxH - cornerLen);
      ctx.stroke();
    }

    ctx.restore();
  }

  private drawProjectile(x0: number, y0: number, x1: number, y1: number, life: number, kind: 'letter' | 'laser') {
    const ctx = this.ctx;
    const x = x0 + (x1 - x0) * life;
    const y = y0 + (y1 - y0) * life;
    ctx.save();
    if (kind === 'laser') {
      // thick beam
      ctx.strokeStyle = '#ff4dd2';
      ctx.shadowColor = '#ff4dd2';
      ctx.shadowBlur = 16;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x, y);
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(x, y, 5, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = '#22e3ff';
      ctx.shadowColor = '#22e3ff';
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.arc(x, y, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  private drawShip(cx: number, cy: number, angle: number, hasTarget: boolean) {
    const ctx = this.ctx;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle + Math.PI / 2); // sprite drawn pointing up

    // engine glow
    ctx.shadowColor = '#22e3ff';
    ctx.shadowBlur = 18;
    const flicker = 0.7 + 0.3 * Math.sin(performance.now() / 60);
    const flameGrad = ctx.createLinearGradient(0, 14, 0, 30 + flicker * 8);
    flameGrad.addColorStop(0, 'rgba(34, 227, 255, 0.9)');
    flameGrad.addColorStop(1, 'rgba(34, 227, 255, 0)');
    ctx.fillStyle = flameGrad;
    ctx.beginPath();
    ctx.moveTo(-6, 14);
    ctx.lineTo(6, 14);
    ctx.lineTo(3, 30 + flicker * 8);
    ctx.lineTo(-3, 30 + flicker * 8);
    ctx.closePath();
    ctx.fill();

    // body
    ctx.shadowColor = hasTarget ? '#ff4dd2' : '#a978f0';
    ctx.shadowBlur = 14;
    const bodyGrad = ctx.createLinearGradient(0, -18, 0, 16);
    bodyGrad.addColorStop(0, '#e9defb');
    bodyGrad.addColorStop(0.5, '#8a4ee8');
    bodyGrad.addColorStop(1, '#4f129e');
    ctx.fillStyle = bodyGrad;
    ctx.beginPath();
    ctx.moveTo(0, -20);
    ctx.lineTo(14, 14);
    ctx.lineTo(6, 10);
    ctx.lineTo(-6, 10);
    ctx.lineTo(-14, 14);
    ctx.closePath();
    ctx.fill();

    // cockpit
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#22e3ff';
    ctx.beginPath();
    ctx.ellipse(0, -4, 4, 8, 0, 0, Math.PI * 2);
    ctx.fill();

    // wing accents
    ctx.strokeStyle = 'rgba(226, 222, 251, 0.7)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-10, 6);
    ctx.lineTo(-6, 10);
    ctx.moveTo(10, 6);
    ctx.lineTo(6, 10);
    ctx.stroke();

    ctx.restore();
  }

  private roundRect(x: number, y: number, w: number, h: number, r: number) {
    const ctx = this.ctx;
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  drawMenuBackground(width: number, height: number, time: number) {
    const ctx = this.ctx;
    this.dpr = Math.min(2, window.devicePixelRatio || 1);
    if (this.canvas.width !== Math.floor(width * this.dpr) || this.canvas.height !== Math.floor(height * this.dpr)) {
      this.resize(width, height);
    }

    const grad = ctx.createRadialGradient(width / 2, height * 0.4, 50, width / 2, height * 0.4, height);
    grad.addColorStop(0, '#1c1147');
    grad.addColorStop(0.5, '#0a0420');
    grad.addColorStop(1, '#05010f');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // nebula blobs
    const blobs = [
      { x: width * 0.2, y: height * 0.3, color: 'rgba(124, 47, 224, 0.18)', r: width * 0.3 },
      { x: width * 0.8, y: height * 0.6, color: 'rgba(34, 227, 255, 0.12)', r: width * 0.28 },
      { x: width * 0.5, y: height * 0.85, color: 'rgba(255, 77, 210, 0.1)', r: width * 0.25 },
    ];
    for (const b of blobs) {
      const drift = Math.sin(time / 3000 + b.x) * 20;
      const g = ctx.createRadialGradient(b.x + drift, b.y, 0, b.x + drift, b.y, b.r);
      g.addColorStop(0, b.color);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, width, height);
    }

    // stars
    ctx.fillStyle = '#fff';
    for (let i = 0; i < 60; i++) {
      const x = (i * 137.5) % width;
      const y = (i * 73.3 + time / 50 * (0.2 + (i % 3) * 0.15)) % height;
      const tw = 0.4 + 0.6 * Math.abs(Math.sin(time / 800 + i));
      ctx.globalAlpha = tw * 0.8;
      ctx.fillRect(x, y, 1.4, 1.4);
    }
    ctx.globalAlpha = 1;
  }
}

export { SHIP_Y_RATIO };
