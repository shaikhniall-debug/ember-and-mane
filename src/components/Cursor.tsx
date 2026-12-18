import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useMediaQuery } from '../lib/hooks';
import { EASE_OUT } from '../lib/motion';

const INTERACTIVE = 'a, button, select, input, textarea, label, summary, [role="button"], [data-cursor="grow"]';

/**
 * A small brass ring that eases behind the pointer and grows over links.
 * Desktop (fine pointer) only, and off with reduced motion.
 * The system cursor stays visible — the ring is decoration, not a replacement.
 */
export function Cursor() {
  const enabled = useMediaQuery('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 170, damping: 24, mass: 0.7 });
  const sy = useSpring(y, { stiffness: 170, damping: 24, mass: 0.7 });
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);
  const [onDark, setOnDark] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      const target = e.target as Element | null;
      setHovering(!!target?.closest?.(INTERACTIVE));
      setOnDark(!!target?.closest?.('.on-dark'));
    };
    const leave = () => setVisible(false);
    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    return () => {
      window.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', leave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[120]"
      style={{ x: sx, y: sy }}
    >
      <motion.div
        className={`-ml-4 -mt-4 h-8 w-8 rounded-full border ${onDark ? 'border-brass-light' : 'border-brass'}`}
        initial={false}
        animate={{
          scale: hovering ? 1.9 : 1,
          opacity: visible ? (hovering ? 0.9 : 0.75) : 0,
          backgroundColor: hovering ? 'rgba(176,141,87,0.08)' : 'rgba(176,141,87,0)',
        }}
        transition={{ duration: 0.7, ease: EASE_OUT }}
      />
    </motion.div>
  );
}
