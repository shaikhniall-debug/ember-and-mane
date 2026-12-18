import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { useRef, type MouseEvent, type PointerEvent, type ReactNode } from 'react';
import { cn, useReducedMotion } from '../lib/hooks';
import { DUR, EASE_OUT, inViewOnce } from '../lib/motion';
import { scrollToId } from '../lib/scroll';

/* --------------------------------------------------------------------------
   AnchorLink — smooth-scrolls (via Lenis) to an in-page section
   -------------------------------------------------------------------------- */
export function AnchorLink({
  to,
  children,
  className,
  onNavigate,
  ...rest
}: {
  to: string;
  children: ReactNode;
  className?: string;
  onNavigate?: () => void;
  'aria-label'?: string;
}) {
  return (
    <a
      href={`#${to}`}
      className={className}
      onClick={(e: MouseEvent<HTMLAnchorElement>) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        onNavigate?.();
        scrollToId(to);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}

/* --------------------------------------------------------------------------
   SectionLabel — numbered editorial marker: "02 —— About"
   -------------------------------------------------------------------------- */
export function SectionLabel({
  n,
  children,
  dark = false,
  className,
}: {
  n: string;
  children: ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <motion.p
      className={cn('flex items-center gap-4', dark ? 'text-brass-light' : 'text-brass-deep', className)}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={inViewOnce}
      transition={{ duration: DUR.slow, ease: EASE_OUT }}
    >
      <span className="font-serif text-lg italic leading-none tracking-normal">{n}</span>
      <motion.span
        aria-hidden="true"
        className={cn('h-px w-12 origin-left', dark ? 'bg-brass-light/70' : 'bg-brass')}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={inViewOnce}
        transition={{ duration: DUR.slow, ease: EASE_OUT, delay: 0.15 }}
      />
      <span className="eyebrow">{children}</span>
    </motion.p>
  );
}

/* --------------------------------------------------------------------------
   Reveal — fade-and-rise once, when scrolled into view
   -------------------------------------------------------------------------- */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={inViewOnce}
      transition={{ duration: DUR.base, ease: EASE_OUT, delay }}
    >
      {children}
    </motion.div>
  );
}

/* --------------------------------------------------------------------------
   MagneticButton — primary CTA. Drifts toward the pointer; a brass wash
   rises on hover. Falls back to a plain button with touch / reduced motion.
   -------------------------------------------------------------------------- */
export function MagneticButton({
  to,
  children,
  dark = false,
  className,
  type,
  onClick,
  strength = 0.32,
}: {
  to?: string;
  children: ReactNode;
  dark?: boolean;
  className?: string;
  type?: 'submit' | 'button';
  onClick?: () => void;
  strength?: number;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 140, damping: 20, mass: 0.8 });
  const y = useSpring(my, { stiffness: 140, damping: 20, mass: 0.8 });
  const innerX = useTransform(x, (v) => v * 0.45);
  const innerY = useTransform(y, (v) => v * 0.45);

  const onMove = (e: PointerEvent) => {
    if (reduce || e.pointerType !== 'mouse' || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - (r.left + r.width / 2)) * strength);
    my.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    mx.set(0);
    my.set(0);
  };

  const classes = cn(
    'group/btn relative inline-flex items-center gap-3 overflow-hidden rounded-full px-8 py-4 eyebrow transition-colors duration-700',
    dark ? 'bg-bone text-ink' : 'bg-ink text-bone',
    className,
  );

  const inner = (
    <>
      <span
        aria-hidden="true"
        className="absolute inset-0 translate-y-[101%] rounded-full bg-brass transition-transform duration-700 ease-weight group-hover/btn:translate-y-0 group-focus-visible/btn:translate-y-0"
      />
      <motion.span className="relative z-10 flex items-center gap-3" style={{ x: innerX, y: innerY }}>
        {children}
      </motion.span>
    </>
  );

  return (
    <motion.div
      ref={ref}
      className="inline-block"
      style={{ x, y }}
      onPointerMove={onMove}
      onPointerLeave={reset}
      data-cursor="grow"
    >
      {to ? (
        <AnchorLink to={to} className={classes}>
          {inner}
        </AnchorLink>
      ) : (
        <button type={type ?? 'button'} onClick={onClick} className={classes}>
          {inner}
        </button>
      )}
    </motion.div>
  );
}

/* --------------------------------------------------------------------------
   ManeDivider — a flowing mane-like line that draws itself with scroll
   -------------------------------------------------------------------------- */
export function ManeDivider({ dark = false, className }: { dark?: boolean; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 95%', 'end 40%'] });
  const draw = useSpring(scrollYProgress, { stiffness: 60, damping: 24, mass: 0.6 });
  const drawLag = useTransform(draw, [0, 1], [0, 0.94]);
  const full = useMotionValue(1);

  return (
    <div ref={ref} aria-hidden="true" className={cn('shell', className)}>
      <svg viewBox="0 0 1200 110" className="block h-auto w-full overflow-visible" fill="none">
        <motion.path
          d="M0 66 C 140 22, 300 106, 452 62 S 748 18, 902 64 S 1110 96, 1200 48"
          stroke={dark ? '#D4B483' : '#B08D57'}
          strokeWidth={1}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          style={{ pathLength: reduce ? full : draw }}
        />
        <motion.path
          d="M40 80 C 196 44, 330 114, 486 76 S 772 36, 924 80 S 1116 100, 1176 66"
          stroke={dark ? '#D4B483' : '#8A9A82'}
          strokeOpacity={0.6}
          strokeWidth={1}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          style={{ pathLength: reduce ? full : drawLag }}
        />
      </svg>
    </div>
  );
}
