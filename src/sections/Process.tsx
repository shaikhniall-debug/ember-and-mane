import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion';
import { useLayoutEffect, useRef, useState, type ComponentType, type SVGProps } from 'react';
import { Eye, Hoofprint, Horseshoe, ManeLine, Moon } from '../components/Icons';
import { Reveal, SectionLabel } from '../components/Primitives';
import { STEPS } from '../content/copy';
import { cn, useMediaQuery, useReducedMotion } from '../lib/hooks';
import { DUR, EASE_OUT } from '../lib/motion';

const ICONS: ComponentType<SVGProps<SVGSVGElement> & { size?: number }>[] = [Horseshoe, Eye, Moon, ManeLine, Hoofprint];

const Intro = ({ className }: { className?: string }) => (
  <div className={className}>
    <SectionLabel n="05">How a session works</SectionLabel>
    <h2 id="process-title" className="h-section mt-8">
      From first note to <em className="text-brass-ink">follow-up</em>
    </h2>
    <p className="mt-8 max-w-md text-ink-soft">
      Five unhurried steps. Nothing is rushed, nothing is charged until we have agreed it, and you will always know what
      happens next.
    </p>
  </div>
);

export function Process() {
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const reduce = useReducedMotion();
  return isDesktop && !reduce ? <ProcessPinned /> : <ProcessStacked />;
}

/* --------------------------------------------------------------------------
   Desktop: scroll-pinned horizontal sequence with a filling progress line
   -------------------------------------------------------------------------- */
function ProcessPinned() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const [active, setActive] = useState(0);

  useLayoutEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      if (track) setDistance(Math.max(0, track.scrollWidth - window.innerWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, (v) => -v * distance);

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    setActive(Math.min(STEPS.length - 1, Math.max(0, Math.round(v * (STEPS.length - 1)))));
  });

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      aria-labelledby="process-title"
      className="relative bg-oat"
      style={{ height: `calc(100vh + ${distance}px)` }}
    >
      <div className="sticky top-0 flex h-screen flex-col overflow-hidden">
        <motion.div
          ref={trackRef}
          style={{ x }}
          className="flex w-max flex-1 items-center pl-[max(3.5rem,calc((100vw-1320px)/2+3.5rem))] pr-[12vw] will-change-transform"
        >
          <Intro className="w-[30rem] shrink-0 pr-20" />
          {STEPS.map((step, i) => {
            const Icon = ICONS[i];
            return (
              <motion.article
                key={step.title}
                aria-labelledby={`step-${i}`}
                className="relative w-[34rem] shrink-0 border-l border-brass/50 px-14 xl:w-[38rem]"
                initial={{ opacity: 0, x: 90 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: DUR.slow, ease: EASE_OUT }}
              >
                <span aria-hidden="true" className="block font-serif text-[9rem] italic leading-[0.8] text-brass/35">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <Icon size={30} className="mt-8 text-brass-deep" />
                <h3 id={`step-${i}`} className="mt-5 font-serif text-[2.6rem] leading-[1.05]">
                  {step.title}
                </h3>
                <p className="mt-5 max-w-[28rem] text-ink-soft">{step.body}</p>
                <p className="eyebrow mt-6 text-brass-deep">{step.detail}</p>
              </motion.article>
            );
          })}
        </motion.div>

        {/* Progress */}
        <div className="shell pb-12">
          <div className="flex items-center justify-between">
            <ol className="flex gap-8" aria-label="Steps">
              {STEPS.map((s, i) => (
                <li
                  key={s.title}
                  className={cn('eyebrow transition-colors duration-700', i === active ? 'text-ink' : 'text-ink-soft/70')}
                  aria-current={i === active ? 'step' : undefined}
                >
                  <span className="font-serif text-sm italic tracking-normal">{String(i + 1).padStart(2, '0')}</span>{' '}
                  <span className="hidden xl:inline">{s.short}</span>
                </li>
              ))}
            </ol>
            <p className="eyebrow text-ink-soft" aria-live="polite">
              Step {active + 1} of {STEPS.length}
            </p>
          </div>
          <div className="relative mt-4 h-px bg-ink/15">
            <motion.div style={{ scaleX: scrollYProgress }} className="absolute inset-0 origin-left bg-brass" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   Mobile / tablet / reduced motion: a vertical stack with a filling line
   -------------------------------------------------------------------------- */
function ProcessStacked() {
  const listRef = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 75%', 'end 60%'] });

  return (
    <section id="how-it-works" aria-labelledby="process-title" className="section relative bg-oat">
      <div className="shell">
        <Intro />
        <div className="relative mt-16">
          <div aria-hidden="true" className="absolute bottom-0 left-[0.95rem] top-0 w-px bg-ink/15">
            <motion.div style={{ scaleY: reduce ? 1 : scrollYProgress }} className="absolute inset-0 origin-top bg-brass" />
          </div>
          <ol ref={listRef} className="space-y-14">
            {STEPS.map((step, i) => {
              const Icon = ICONS[i];
              return (
                <li key={step.title} className="relative grid grid-cols-[2rem_1fr] gap-x-6">
                  <span aria-hidden="true" className="relative z-10 mt-1 flex h-8 w-8 items-center justify-center rounded-full border border-brass bg-oat">
                    <Icon size={16} className="text-brass-deep" />
                  </span>
                  <Reveal>
                    <p className="font-serif text-lg italic text-brass-deep">{String(i + 1).padStart(2, '0')}</p>
                    <h3 className="mt-1 font-serif text-3xl leading-tight md:text-4xl">{step.title}</h3>
                    <p className="measure mt-4 text-ink-soft">{step.body}</p>
                    <p className="eyebrow mt-4 text-brass-deep">{step.detail}</p>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
