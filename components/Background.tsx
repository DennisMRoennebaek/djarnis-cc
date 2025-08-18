'use client';

import { useEffect, useRef } from 'react';

type BlendMode = 'lighter' | 'screen' | 'source-over';

// === CONFIGURATION CONSTANTS ===
const DEFAULT_INTENSITY = 0.2; // overall strength
const DEFAULT_HUE = 210;        // base hue (blue)
const DEFAULT_SATURATION = 60;  // %
const DEFAULT_LIGHTNESS = 55;   // %
const DEFAULT_OPACITY = 0.28;   // particle alpha multiplier
const DEFAULT_TRAIL = 0.10;     // how quickly trails fade
const DEFAULT_SIZE = 1.8;       // size multiplier
const DEFAULT_MAX_PARTICLES = 180;
const DEFAULT_BLEND: BlendMode = 'screen';
const DEFAULT_ENABLED = true;

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

interface SparkTrailProps {
  intensity?: number;
  hue?: number;
  saturation?: number;
  lightness?: number;
  opacity?: number;
  trail?: number;
  size?: number;
  maxParticles?: number;
  blend?: BlendMode;
  enabled?: boolean;
}

export default function SparkTrailBackground({
  intensity = DEFAULT_INTENSITY,
  hue = DEFAULT_HUE,
  saturation = DEFAULT_SATURATION,
  lightness = DEFAULT_LIGHTNESS,
  opacity = DEFAULT_OPACITY,
  trail = DEFAULT_TRAIL,
  size = DEFAULT_SIZE,
  maxParticles = DEFAULT_MAX_PARTICLES,
  blend = DEFAULT_BLEND,
  enabled = DEFAULT_ENABLED,
}: SparkTrailProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number>(0);
  const particlesRef = useRef<Particle[]>([]);
  const lastRef = useRef<{ x: number; y: number; t: number }>({ x: 0, y: 0, t: 0 });
  const sizeRef = useRef<{ w: number; h: number; dpr: number }>({ w: 0, h: 0, dpr: 1 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const clamp = (n: number, a: number, b: number) => Math.max(a, Math.min(b, n));
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const resize = () => {
      const dpr = typeof window !== 'undefined' && window.devicePixelRatio ? window.devicePixelRatio : 1;
      sizeRef.current.dpr = dpr;
      const { innerWidth: w, innerHeight: h } = window;
      sizeRef.current.w = w;
      sizeRef.current.h = h;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
    };

    const addParticles = (x: number, y: number, dx: number, dy: number, speed: number) => {
      if (!enabled) return;
      const particles = particlesRef.current;

      const base = lerp(0, 1.2, intensity);
      const speedFactor = lerp(1.0, 4, intensity);
      const n = clamp(Math.floor(base + speed * speedFactor), 0, 8);

      if (n <= 0) return;

      const angle = Math.atan2(dy, dx) || 0;
      const spread = clamp(lerp(0.05, 0.3, intensity) + speed * 0.1, 0.05, 0.5);

      for (let i = 0; i < n; i++) {
        const a = angle + (Math.random() - 0.5) * spread;
        const mag = lerp(0.15, 0.8, intensity) + Math.random() * (0.4 + speed * 2 * intensity);
        const vx = Math.cos(a) * mag;
        const vy = Math.sin(a) * mag;

        const life = 120 + Math.random() * 160;
        const r = (0.3 + Math.random() * 0.7) * size;

        const h = hue + (Math.random() - 0.5) * 8;
        const s = clamp(saturation + (Math.random() - 0.5) * 8, 0, 100);
        const l = clamp(lightness + (Math.random() - 0.5) * 6, 0, 100);
        const color = `hsl(${h} ${s}% ${l}%)`;

        particles.push({ x, y, vx, vy, life, maxLife: life, size: r, color });
      }

      if (particles.length > maxParticles) {
        particles.splice(0, particles.length - maxParticles);
      }
    };

    const update = (dt: number) => {
      const particles = particlesRef.current;
      const gravity = 0.004;
      const drag = 0.996;

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life -= dt;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        p.vx *= drag;
        p.vy = p.vy * drag + gravity * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
      }
    };

    const draw = () => {
      const particles = particlesRef.current;
      const { w, h } = sizeRef.current;

      // Fade whole canvas, makes trails also disappear smoothly
      ctx.save();
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = `rgba(0,0,0,${clamp(trail, 0, 1)})`;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();

      ctx.save();
      ctx.globalCompositeOperation = blend;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const alpha = Math.max(0, p.life / p.maxLife) * opacity;
        if (alpha <= 0.001) continue;
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.fillStyle = p.color;
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = alpha * 0.35;
        ctx.beginPath();
        ctx.ellipse(
          p.x,
          p.y,
          p.size * 1.1,
          p.size * 0.5,
          Math.atan2(p.vy, p.vx),
          0,
          Math.PI * 2
        );
        ctx.fill();
      }

      ctx.restore();
      ctx.globalAlpha = 1;
    };

    let lastTs = performance.now();
    const loop = () => {
      const now = performance.now();
      const dtMs = Math.min(40, now - lastTs);
      lastTs = now;
      const dt = dtMs / 16.6667;
      update(dt);
      draw();
      rafRef.current = requestAnimationFrame(loop);
    };

    const onMove = (e: MouseEvent) => {
      const x = e.clientX;
      const y = e.clientY;
      const t = performance.now();

      const { x: lx, y: ly, t: lt } = lastRef.current;
      if (lt !== 0) {
        const dt = Math.max(1, t - lt);
        const dx = x - lx;
        const dy = y - ly;
        const dist = Math.hypot(dx, dy);
        const speed = dist / dt;
        addParticles(x, y, dx, dy, speed);
      }
      lastRef.current = { x, y, t };
    };

    const onLeave = () => {
      lastRef.current.t = 0;
    };

    resize();

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseleave', onLeave);

    loop();

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseleave', onLeave);
      particlesRef.current = [];
    };
  }, [intensity, hue, saturation, lightness, opacity, trail, size, maxParticles, blend, enabled]);

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none">
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
