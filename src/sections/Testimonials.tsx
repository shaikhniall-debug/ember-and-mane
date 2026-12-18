import { AnimatePresence, motion } from 'framer-motion';
import { lazy, Suspense, useCallback, useEffect, useState, type KeyboardEvent } from 'react';
import { ArrowLeft, ArrowRight, Moon, Pause, Play } from '../components/Icons';
import { SectionLabel } from '../components/Primitives';
import { TESTIMONIALS } from '../content/copy';
import { cn, useReducedMotion } from '../lib/hooks';
import { EASE_OUT } from '../lib/motion';

// Heavy-ish canvas effect: loaded only when this section renders
const DustMotes = lazy(() => import('../components/DustMotes'));

const INTERVAL = 7500;

/*
 * Replace with real client testimonials, with their permission, before launch.
 * Entries live in src/content/copy.ts → TESTIMONIALS. While `placeholder` is
 * true, a visible "Placeholder" tag is shown so they're never mistaken for real.
 */
export function Testimonials() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [paused, setPaused] = useState(reduce);
  const n = TESTIMONIALS.length;
  const playing = !paused && !hovered && !focused;

  const go = useCallback((delta: number) => setIndex((i) => (i + delta + n) % n), [n]);

  useEffect(() => {
    if (!playing) return;
    const t = window.setTimeout(() => go(1), INTERVAL);
    return () => window.clearTimeout(t);
  }, [playing, index, go]);

  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      go(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      go(-1);
    }
  };

  const t = TESTIMONIALS[index];

  return (
    <section id="kind-words" aria-labelledby="kind-title" className="on-dark section relative isolate overflow-hidden bg-plum text-bone">
      {!reduce && (
        <Suspense fallback={null}>
          <DustMotes className="pointer-events-none absolute inset-0 -z-10 h-full w-full" />
        </Suspense>
      )}
      {/* Lamplight glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/3 -z-10 h-[38rem] w-[38rem] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(212,180,131,0.16) 0%, rgba(74,53,66,0) 65%)' }}
      />
      <Moon aria-hidden="true" size={120} strokeWidth={0.6} className="pointer-events-none absolute right-[6%] top-16 -z-10 text-brass-light/25" />

      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionLabel n="07" dark>
              Kind words
            </SectionLabel>
            <h2 id="kind-title" className="h-section mt-8">
              From the <em className="text-brass-light">yard</em>
            </h2>
          </div>
          <p className="max-w-xs text-sm text-bone/75">
            {TESTIMONIALS.some((x) => x.placeholder)
              ? 'Sample entries, shown until real client words are added with their permission.'
              : 'Words from people who have booked a reading, shared with permission and lightly trimmed for length.'}
          </p>
        </div>

        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Client testimonials"
          tabIndex={0}
          onKeyDown={onKey}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={() => setFocused(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node)) setFocused(false);
          }}
          className="mt-16 grid grid-cols-1 gap-y-12 rounded-sm md:mt-20 lg:grid-cols-12 lg:gap-x-10"
        >
          <div className="lg:col-span-10 lg:col-start-2">
            <div className="grid min-h-[22rem] sm:min-h-[19rem] md:min-h-[17rem]" aria-live={playing ? 'off' : 'polite'}>
              <AnimatePresence initial={false}>
                <motion.figure
                  key={index}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${n}`}
                  className="[grid-area:1/1]"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 1.2, ease: EASE_OUT }}
                >
                  <blockquote>
                    <p className="font-serif text-[clamp(1.75rem,3.6vw,3.25rem)] italic leading-[1.18]">
                      <span aria-hidden="true" className="text-brass-light">“</span>
                      {t.quote}
                      <span aria-hidden="true" className="text-brass-light">”</span>
                    </p>
                  </blockquote>
                  <figcaption className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2">
                    <span className="h-px w-10 bg-brass-light/70" aria-hidden="true" />
                    <span className="eyebrow text-bone">{t.name}</span>
                    <span className="text-sm text-bone/75">{t.detail}</span>
                    {t.placeholder && (
                      <span className="eyebrow rounded-full border border-brass-light/60 px-3 py-1 text-[0.6rem] text-brass-light">
                        Placeholder — replace before launch
                      </span>
                    )}
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>

            {/* Controls */}
            <div className="mt-12 flex flex-wrap items-center gap-6 border-t border-bone/15 pt-8">
              <div className="flex items-center gap-3">
                <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial" className="flex h-12 w-12 items-center justify-center rounded-full border border-bone/30 transition-colors duration-500 hover:border-brass-light hover:text-brass-light">
                  <ArrowLeft size={18} />
                </button>
                <button type="button" onClick={() => go(1)} aria-label="Next testimonial" className="flex h-12 w-12 items-center justify-center rounded-full border border-bone/30 transition-colors duration-500 hover:border-brass-light hover:text-brass-light">
                  <ArrowRight size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  aria-label={paused ? 'Resume automatic rotation' : 'Pause automatic rotation'}
                  className="flex h-12 w-12 items-center justify-center rounded-full text-bone/75 transition-colors duration-500 hover:text-brass-light"
                >
                  {paused ? <Play size={16} /> : <Pause size={16} />}
                </button>
              </div>

              <ol className="flex items-center gap-2" aria-label="Choose a testimonial">
                {TESTIMONIALS.map((_, i) => (
                  <li key={i}>
                    <button
                      type="button"
                      onClick={() => setIndex(i)}
                      aria-label={`Show testimonial ${i + 1}`}
                      aria-current={i === index ? 'true' : undefined}
                      className="group/dot flex h-8 items-center px-1"
                    >
                      <span className="relative block h-px w-8 overflow-hidden bg-bone/25">
                        <span
                          className={cn(
                            'absolute inset-0 origin-left bg-brass-light transition-transform ease-linear',
                            i === index ? 'scale-x-100' : 'scale-x-0',
                          )}
                          style={{ transitionDuration: i === index && playing ? `${INTERVAL}ms` : '600ms' }}
                        />
                      </span>
                    </button>
                  </li>
                ))}
              </ol>

              <p className="eyebrow ml-auto text-bone/75">
                <span className="font-serif text-base italic tracking-normal text-brass-light">{String(index + 1).padStart(2, '0')}</span>
                {' / '}
                {String(n).padStart(2, '0')}
              </p>
            </div>
            <p className="sr-only">Use the left and right arrow keys to move between testimonials.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
