import { useEffect, useRef } from 'react';

type Mote = { x: number; y: number; r: number; vx: number; vy: number; phase: number; speed: number };

/**
 * Golden dust motes drifting upward through lamplight.
 * Canvas, very low density, DPR capped at 2, paused whenever off screen.
 * Lazy-loaded and never rendered with reduced motion.
 */
export default function DustMotes({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    let w = 0;
    let h = 0;
    let motes: Mote[] = [];
    let raf = 0;
    let running = false;
    let last = 0;

    const spawn = (anywhere: boolean): Mote => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : h + 8,
      r: 0.5 + Math.random() * 1.6,
      vx: (Math.random() - 0.5) * 0.06,
      vy: -(0.04 + Math.random() * 0.14),
      phase: Math.random() * Math.PI * 2,
      speed: 0.004 + Math.random() * 0.006,
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(46, Math.max(14, (w * h) / 28000)));
      motes = Array.from({ length: count }, () => spawn(true));
    };

    const tick = (t: number) => {
      const dt = Math.min(3, (t - last) / 16.67 || 1);
      last = t;
      ctx.clearRect(0, 0, w, h);
      for (const m of motes) {
        m.phase += m.speed * dt;
        m.x += (m.vx + Math.sin(m.phase) * 0.09) * dt;
        m.y += m.vy * dt;
        if (m.y < -10 || m.x < -10 || m.x > w + 10) Object.assign(m, spawn(false));
        const a = 0.25 + 0.5 * (0.5 + 0.5 * Math.sin(m.phase * 2.3));
        ctx.beginPath();
        ctx.fillStyle = `rgba(212,180,131,${a * 0.14})`;
        ctx.arc(m.x, m.y, m.r * 3.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.fillStyle = `rgba(238,218,178,${a * 0.85})`;
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()), {
      rootMargin: '100px 0px',
    });
    io.observe(canvas);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
