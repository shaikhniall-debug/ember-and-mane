import { motion } from 'framer-motion';
import { PhotoFrame } from '../components/PhotoFrame';
import { Reveal, SectionLabel } from '../components/Primitives';
import { REASONS } from '../content/copy';
import { inViewOnce, riseChild, staggerParent } from '../lib/motion';

const ROMAN = ['i', 'ii', 'iii', 'iv', 'v', 'vi'];

export function Explainer() {
  return (
    <section id="what-it-is" aria-labelledby="what-title" className="section relative bg-oat">
      <div className="shell">
        <div className="grid grid-cols-1 gap-y-10 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-7">
            <SectionLabel n="03">The work</SectionLabel>
            <Reveal>
              <h2 id="what-title" className="h-section mt-8">
                What is equine intuitive <em className="text-brass-ink">communication</em>?
              </h2>
            </Reveal>
          </div>
          <Reveal className="lg:col-span-4 lg:col-start-9 lg:self-end" delay={0.1}>
            <p className="lede text-ink-soft">
              A plain-English answer, because this work deserves one — and because you should know exactly what you are
              booking.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-y-16 md:mt-24 lg:grid-cols-12 lg:gap-x-10">
          {/* Left column: what it is / isn't — sticky on desktop */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <h3 className="eyebrow text-brass-deep">What a session is</h3>
                <p className="mt-4 text-ink">
                  A quiet, focused way of tuning in to a horse — through stillness, close observation and intuition —
                  and translating the impressions that come through into words: feelings, images, preferences, small
                  physical sensations. It is unhurried, it is gentle, and your horse does not have to do anything at all.
                </p>
              </Reveal>
              <div className="rule my-8" />
              <Reveal>
                <h3 className="eyebrow text-brass-deep">What it isn’t</h3>
                <p className="mt-4 text-ink-soft">
                  It isn’t a diagnosis, a training method or a guarantee. It isn’t a substitute for your vet. And it
                  isn’t magic. Some people find a reading profound, some find it practical; most come away seeing their
                  horse a little differently, and that alone is often worth it.
                </p>
              </Reveal>
              {/* EXPLAINER PHOTO: a horse dozing in a paddock at dusk, one hind leg resting. */}
              <PhotoFrame
                tone="dusk"
                motif="field"
                aspect="16 / 10"
                className="mt-12 hidden lg:block"
                label="A horse dozing at dusk, hind leg resting"
                alt="A horse dozing by a paddock fence at dusk, head low and one hind leg resting"
                caption="Resting a hind leg, head low: the posture of a horse at ease."
              />
            </div>
          </div>

          {/* Right column: why people come */}
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal>
              <h3 className="font-serif text-3xl md:text-4xl">What people usually come for</h3>
            </Reveal>
            <motion.ol
              className="mt-10 border-t border-ink/15"
              variants={staggerParent(0.1)}
              initial="hidden"
              whileInView="show"
              viewport={inViewOnce}
            >
              {REASONS.map((r, i) => (
                <motion.li
                  key={r.title}
                  variants={riseChild}
                  className="grid grid-cols-[3rem_1fr] gap-x-4 border-b border-ink/15 py-8 md:grid-cols-[4rem_1fr]"
                >
                  <span className="pt-1 font-serif text-xl italic text-brass-deep">{ROMAN[i]}.</span>
                  <div>
                    <h4 className="font-serif text-2xl md:text-[1.75rem]">{r.title}</h4>
                    <p className="mt-3 text-ink-soft">{r.body}</p>
                  </div>
                </motion.li>
              ))}
            </motion.ol>
          </div>
        </div>
      </div>
    </section>
  );
}
