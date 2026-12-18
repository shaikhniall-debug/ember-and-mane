import { motion } from 'framer-motion';
import { useState } from 'react';
import { PhotoFrame } from '../components/PhotoFrame';
import { Reveal, SectionLabel } from '../components/Primitives';
import { CHECKLIST } from '../content/copy';
import { EASE_OUT, inViewOnce, riseChild, staggerParent } from '../lib/motion';

export function Preparing() {
  const [checked, setChecked] = useState<boolean[]>(() => CHECKLIST.map(() => false));
  const done = checked.filter(Boolean).length;

  return (
    <section id="preparing" aria-labelledby="preparing-title" className="section relative">
      <div className="shell grid grid-cols-1 gap-y-16 lg:grid-cols-12 lg:gap-x-10">
        <div className="lg:col-span-6">
          <SectionLabel n="06">Preparing for your reading</SectionLabel>
          <Reveal>
            <h2 id="preparing-title" className="h-section mt-8">
              A little <em className="text-brass-ink">groundwork</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="measure mt-8 text-ink-soft">
              None of this is complicated, but it makes a real difference to the reading. Tick things off as you go —
              the list is just for you and isn’t sent anywhere.
            </p>
          </Reveal>

          <motion.ul
            className="mt-12 border-t border-ink/15"
            variants={staggerParent(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={inViewOnce}
          >
            {CHECKLIST.map((item, i) => {
              const id = `prep-${i}`;
              return (
                <motion.li key={item.title} variants={riseChild} className="border-b border-ink/15">
                  <label htmlFor={id} className="grid cursor-pointer grid-cols-[2rem_1fr] gap-x-5 py-6">
                    <span className="relative mt-1 h-7 w-7">
                      <input
                        id={id}
                        type="checkbox"
                        className="peer absolute inset-0 h-full w-full cursor-pointer appearance-none rounded-full border border-brass bg-transparent transition-colors duration-500 checked:bg-brass/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brass-deep"
                        checked={checked[i]}
                        onChange={() => setChecked((c) => c.map((v, j) => (j === i ? !v : v)))}
                      />
                      <svg viewBox="0 0 24 24" aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full p-1.5 text-brass-deep">
                        <motion.path
                          d="M5 12.5l4.2 4.2L19 7"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={1.6}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          initial={false}
                          animate={{ pathLength: checked[i] ? 1 : 0, opacity: checked[i] ? 1 : 0 }}
                          transition={{ duration: 0.6, ease: EASE_OUT }}
                        />
                      </svg>
                    </span>
                    <span>
                      <span className="block font-serif text-2xl leading-snug md:text-[1.7rem]">{item.title}</span>
                      <span className="mt-2 block text-ink-soft">{item.body}</span>
                    </span>
                  </label>
                </motion.li>
              );
            })}
          </motion.ul>
          <p className="eyebrow mt-6 text-brass-deep" aria-live="polite">
            {done === CHECKLIST.length ? 'All set — you’re ready to book' : `${done} of ${CHECKLIST.length} ready`}
          </p>
        </div>

        {/* Photo guidance */}
        <div className="lg:col-span-5 lg:col-start-8 lg:pt-28">
          <div className="lg:sticky lg:top-28">
            {/* GUIDE PHOTO: a horse standing side-on in daylight, head up, both eyes visible, no headcollar. */}
            <PhotoFrame
              tone="sage"
              motif="horse"
              aspect="5 / 4"
              label="Horse in daylight, head up, both eyes visible"
              alt="A chestnut horse photographed in soft daylight, head up and facing the camera, both eyes clearly visible"
              caption="A good reading photo: daylight, a calm moment, eyes clear."
            />
            <Reveal className="mt-10 bg-oat p-8 md:p-10">
              <h3 className="font-serif text-3xl">A good photo, in practice</h3>
              <dl className="mt-6 space-y-5 text-[0.95rem]">
                <div>
                  <dt className="eyebrow text-sage-deep">Best</dt>
                  <dd className="mt-1 text-ink">
                    Natural light, a quiet moment, your horse looking towards the camera. A phone photo is perfect.
                  </dd>
                </div>
                <div>
                  <dt className="eyebrow text-sage-deep">Fine</dt>
                  <dd className="mt-1 text-ink">An older photo, if it is the clearest one you have. Just let me know its age.</dd>
                </div>
                <div>
                  <dt className="eyebrow text-error">Avoid</dt>
                  <dd className="mt-1 text-ink">
                    Heavy filters, group shots, flash at night, or photos where a rider or rug hides most of the horse.
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
