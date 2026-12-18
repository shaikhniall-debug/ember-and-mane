import type { Variants } from 'framer-motion';

/** Weighted ease-out curves — slow arrival, no overshoot, never bouncy. */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;
export const EASE_SILK = [0.16, 1, 0.3, 1] as const;
export const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const;

export const DUR = {
  quick: 0.6,
  base: 0.95,
  slow: 1.2,
} as const;

/** Parent that staggers its children in when it scrolls into view. */
export const staggerParent = (stagger = 0.12, delay = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren: delay } },
});

/** Child: fade and rise. (MotionConfig reducedMotion="user" drops the rise.) */
export const riseChild: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: DUR.base, ease: EASE_OUT } },
};

export const inViewOnce = { once: true, margin: '0px 0px -12% 0px' } as const;
