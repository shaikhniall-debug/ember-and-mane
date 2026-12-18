import { motion, useScroll, useTransform } from 'framer-motion';
import { Fragment } from 'react';
import { PhotoFrame } from '../components/PhotoFrame';
import { ArrowRight, Hoofprint, Moon } from '../components/Icons';
import { AnchorLink, MagneticButton } from '../components/Primitives';
import { SITE } from '../config/site';
import { cn, useReady, useReducedMotion } from '../lib/hooks';
import { EASE_OUT } from '../lib/motion';

const HEADLINE: Array<{ w: string; em?: boolean }> = [
  { w: 'Listening' },
  { w: 'to' },
  { w: 'horses,' },
  { w: 'so' },
  { w: 'you' },
  { w: 'can' },
  { w: 'hear', em: true },
  { w: 'them' },
  { w: 'too.' },
];

export function Hero() {
  const ready = useReady();
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const k = reduce ? 0 : 1;

  // Slow parallax: each layer drifts at its own pace as the page scrolls
  const moonY = useTransform(scrollY, [0, 900], [0, 120 * k]);
  const farY = useTransform(scrollY, [0, 900], [0, 150 * k]);
  const midY = useTransform(scrollY, [0, 900], [0, 80 * k]);
  const mistY = useTransform(scrollY, [0, 900], [0, 40 * k]);
  const photoY = useTransform(scrollY, [0, 900], [0, -70 * k]);

  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 18 },
    animate: ready ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 1.1, ease: EASE_OUT, delay },
  });

  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate flex flex-col justify-between overflow-hidden pb-16 pt-28 md:pt-32 lg:min-h-[100svh] lg:pb-10">
      {/* ---------- Background layers (decorative) ---------- */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        {/* Hills: far, mid, near (near matches the page so it melts away) */}
        <motion.svg style={{ y: farY }} viewBox="0 0 1440 420" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[42%] w-full">
          <path d="M0 250 C180 186 360 222 540 200 S900 136 1080 178 S1340 222 1440 190 L1440 420 L0 420 Z" fill="#E5DACA" />
        </motion.svg>
        <motion.div style={{ y: mistY }} className="absolute inset-x-0 bottom-[22%] h-32">
          <div className="mist absolute left-[-10%] h-full w-[70%] rounded-full" style={{ background: 'radial-gradient(ellipse at center, rgba(244,239,230,0.95) 0%, rgba(244,239,230,0) 70%)' }} />
          <div className="mist-slow absolute right-[-15%] top-6 h-full w-[60%] rounded-full" style={{ background: 'radial-gradient(ellipse at center, rgba(244,239,230,0.85) 0%, rgba(244,239,230,0) 70%)' }} />
        </motion.div>
        <motion.svg style={{ y: midY }} viewBox="0 0 1440 420" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[30%] w-full">
          <path d="M0 270 C200 220 420 262 640 240 S1000 196 1200 232 S1380 262 1440 250 L1440 420 L0 420 Z" fill="#D8D9C8" />
        </motion.svg>
        <svg viewBox="0 0 1440 420" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[18%] w-full">
          <path d="M0 300 C240 262 520 310 760 288 S1160 254 1440 286 L1440 420 L0 420 Z" fill="#F4EFE6" />
        </svg>
      </div>

      {/* ---------- Content ---------- */}
      <div className="shell relative grid grid-cols-1 gap-y-12 lg:grid-cols-12 lg:gap-x-10">
        <div className="lg:col-span-8 lg:pt-4 xl:col-span-7">
          <motion.p {...fade(0)} className="flex items-center gap-4 text-brass-deep">
            <span className="font-serif text-lg italic leading-none">01</span>
            <span aria-hidden="true" className="h-px w-12 bg-brass" />
            <span className="eyebrow">Equine intuitive · {SITE.practitioner}</span>
          </motion.p>

          <h1 id="hero-title" className="display mt-7 text-ink">
            <span className="sr-only">Listening to horses, so you can hear them too.</span>
            <span aria-hidden="true">
              {HEADLINE.map(({ w, em }, i) => (
                <Fragment key={i}>
                  <motion.span
                    className={cn('inline-block will-change-transform', em && 'italic text-brass-ink')}
                    initial={{ opacity: 0, y: '0.35em', filter: 'blur(14px)' }}
                    animate={ready ? { opacity: 1, y: '0em', filter: 'blur(0px)' } : undefined}
                    transition={{ duration: 1.2, ease: EASE_OUT, delay: 0.15 + i * 0.085 }}
                  >
                    {w}
                  </motion.span>
                  {i < HEADLINE.length - 1 && ' '}
                </Fragment>
              ))}
            </span>
          </h1>

          <motion.p {...fade(1.0)} className="lede measure mt-7 max-w-[34rem] text-ink-soft">
            Intuitive readings for horses and the people who love them. Quiet, honest sessions from Kent — in person at
            your yard, or remotely from a single photograph.
          </motion.p>

          <motion.div {...fade(1.15)} className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
            <MagneticButton to="book">
              Book a reading <ArrowRight size={18} />
            </MagneticButton>
            <AnchorLink to="how-it-works" className="eyebrow link-line text-ink">
              How it works
            </AnchorLink>
          </motion.div>
        </div>

        {/* Arched portrait, overlapping the hills */}
        <motion.div
          style={{ y: photoY }}
          className="relative mx-auto w-[78%] max-w-[22rem] sm:w-[52%] lg:col-span-4 lg:col-start-9 lg:mx-0 lg:ml-auto lg:mt-4 lg:w-full lg:max-w-[19rem] xl:max-w-[21rem]"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : undefined}
            transition={{ duration: 1.4, ease: EASE_OUT, delay: 0.5 }}
          >
            <div className="relative">
              {/* Moon, rising behind the arch (slower parallax layer) */}
              <motion.div
                aria-hidden="true"
                style={{ y: moonY }}
                className="pointer-events-none absolute -left-[22%] -top-[7%] aspect-square w-[46%] rounded-full opacity-75 lg:-left-[52%] lg:top-[-6%] lg:w-[64%]"
              >
                <div
                  className="h-full w-full rounded-full"
                  style={{
                    background: 'radial-gradient(circle at 38% 36%, #F1E3C4 0%, #DCC193 42%, #C2A06A 100%)',
                    boxShadow: '0 0 120px 40px rgba(212,180,131,0.22)',
                  }}
                />
              </motion.div>
              {/* Decorative offset arch outline */}
              <div aria-hidden="true" className="absolute -right-3 -top-3 bottom-3 left-3 rounded-t-[999px] border border-brass/60" />
              {/* HERO PHOTO: close-up of a horse's eye, golden hour. Warm side light, lashes in focus. */}
              <PhotoFrame
                shape="arch"
                aspect="3 / 4"
                tone="gold"
                motif="eye"
                interactive={false}
                priority
                label="Close-up of a horse’s eye, golden hour"
                alt="Close-up of a dark horse’s eye and lashes, lit by low golden evening sun"
              />
            </div>
            <p className="mt-4 text-right font-serif text-[0.95rem] italic text-ink-soft">
              fig. i — the soft eye, at the end of a summer day
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* ---------- Footer line of the hero ---------- */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : undefined}
        transition={{ duration: 1.2, delay: 1.4 }}
        className="shell relative mt-14 grid grid-cols-1 items-end gap-4 sm:grid-cols-2 sm:gap-6 lg:mt-6 lg:grid-cols-3"
      >
        <p className="eyebrow flex items-center gap-3 text-ink-soft">
          <Moon size={18} className="shrink-0 text-brass-deep" />
          <span>{SITE.location}</span>
        </p>

        {/* Scroll indicator: a little trail of hoofprints */}
        <AnchorLink to="about" className="group hidden flex-col items-center gap-3 justify-self-center text-ink-soft lg:flex" aria-label="Scroll to the next section">
          <span aria-hidden="true" className="flex flex-col items-center">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className="block" style={{ transform: `translateX(${i % 2 ? 7 : -7}px)` }}>
                <Hoofprint size={14} className="hoof-step rotate-180 text-brass-deep" style={{ animationDelay: `${i * 0.35}s` }} />
              </span>
            ))}
          </span>
          <span className="eyebrow">Scroll</span>
        </AnchorLink>

        <p className="eyebrow pl-[30px] text-ink-soft sm:pl-0 sm:text-right">Readings since {SITE.established}</p>
      </motion.div>
    </section>
  );
}
