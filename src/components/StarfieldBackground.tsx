import { useEffect, useRef } from 'react';
import { Renderer } from '@/game/renderer';

export function StarfieldBackground({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rendererRef = useRef<Renderer | null>(null);
  const rafRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const renderer = new Renderer(canvas);
    rendererRef.current = renderer;

    const resize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      renderer.resize(w, h);
    };
    resize();
    window.addEventListener('resize', resize);

    const start = performance.now();
    const loop = () => {
      rafRef.current = requestAnimationFrame(loop);
      const w = window.innerWidth;
      const h = window.innerHeight;
      renderer.drawMenuBackground(w, h, performance.now() - start);
    };
    loop();

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className={`fixed inset-0 h-full w-full ${className}`} />;
}
