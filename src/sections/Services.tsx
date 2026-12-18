import { motion } from 'framer-motion';
import { ArrowRight } from '../components/Icons';
import { PhotoFrame } from '../components/PhotoFrame';
import { Reveal, SectionLabel } from '../components/Primitives';
import { CURRENCY, SERVICES, SITE } from '../config/site';
import { DUR, EASE_OUT, inViewOnce } from '../lib/motion';
import { scrollToId } from '../lib/scroll';

/** Pre-selects a service in the booking form, then scrolls there. */
export function chooseService(id: string) {
  window.dispatchEvent(new CustomEvent('em:select-service', { detail: id }));
  scrollToId('book');
}

export function Services() {
  return (
    <section id="readings" aria-labelledby="readings-title" className="section relative">
      <div className="shell grid grid-cols-1 gap-y-14 lg:grid-cols-12 lg:gap-x-10">
        {/* Intro column, sticky on desktop */}
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionLabel n="04">Readings &amp; prices</SectionLabel>
            <Reveal>
              <h2 id="readings-title" className="h-section mt-8">
                The reading <em className="text-brass-ink">menu</em>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-8 text-ink-soft">
                Five ways to work together. Every reading includes written notes in plain language and a follow-up, so
                nothing is left hanging. If you are unsure which to choose, write and tell me a little about your horse —
                I will point you to the right one, or tell you honestly if a reading isn’t what you need.
              </p>
            </Reveal>
            {/* SERVICES PHOTO: Isla's notebook and pencil on a hay bale, a photo of a horse tucked inside. */}
            <PhotoFrame
              shape="arch"
              aspect="4 / 5"
              tone="oat"
              motif="horse"
              interactive={false}
              className="mt-12 hidden w-3/4 lg:block"
              label="Notebook and pencil on a hay bale"
              alt="An open notebook and pencil resting on a hay bale, a photograph of a horse tucked between the pages"
            />
          </div>
        </div>

        {/* The menu */}
        <div className="lg:col-span-8 lg:col-start-5 xl:col-span-7 xl:col-start-6">
          <ol className="border-t border-brass/60">
            {SERVICES.map((s, i) => (
              <motion.li
                key={s.id}
                className="group border-b border-ink/15 py-10 md:py-12"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={inViewOnce}
                transition={{ duration: DUR.base, ease: EASE_OUT }}
              >
                <article aria-labelledby={`svc-${s.id}`}>
                  <div className="grid grid-cols-[2.25rem_1fr_auto] items-baseline gap-x-3 md:grid-cols-[3rem_1fr_auto] md:gap-x-4">
                    <span className="font-serif text-lg italic text-brass-deep">{String(i + 1).padStart(2, '0')}</span>
                    <h3 id={`svc-${s.id}`} className="flex min-w-0 items-baseline font-serif text-[1.75rem] leading-tight md:text-[2.4rem]">
                      <span>
                        {s.name}
                        {s.italic && <em className="text-brass-ink"> {s.italic}</em>}
                      </span>
                      <span
                        aria-hidden="true"
                        className="mx-4 hidden h-px flex-1 translate-y-[-0.3em] origin-left scale-x-75 bg-[repeating-linear-gradient(90deg,var(--color-brass)_0_2px,transparent_2px_7px)] transition-transform duration-1000 ease-weight group-hover:scale-x-100 sm:block"
                      />
                    </h3>
                    <p className="font-serif text-[1.75rem] leading-tight md:text-[2.4rem]">
                      <span className="sr-only">Price: </span>
                      {CURRENCY}
                      {s.price}
                    </p>
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-x-4 md:ml-[3rem] md:pl-4">
                    <p className="eyebrow text-brass-deep">
                      {s.duration} <span aria-hidden="true">·</span> {s.format}
                    </p>
                    <p className="measure mt-5 text-ink-soft">{s.summary}</p>

                    <div className="mt-6 grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-[1fr_auto] sm:items-end">
                      <div>
                        <h4 className="sr-only">Included</h4>
                        <ul className="space-y-2 text-[0.95rem] text-ink">
                          {s.includes.map((inc) => (
                            <li key={inc} className="grid grid-cols-[1.25rem_1fr] gap-2">
                              <span aria-hidden="true" className="mt-[0.8em] h-px w-3 bg-brass" />
                              <span>{inc}</span>
                            </li>
                          ))}
                        </ul>
                        {s.priceNote && <p className="mt-4 text-sm italic text-ink-soft">{s.priceNote}.</p>}
                      </div>
                      <button
                        type="button"
                        onClick={() => chooseService(s.id)}
                        className="eyebrow group/link inline-flex items-center gap-2 justify-self-start text-ink sm:justify-self-end"
                      >
                        <span className="link-grow py-1">Book this reading</span>
                        <ArrowRight size={16} className="transition-transform duration-700 ease-weight group-hover/link:translate-x-1" />
                      </button>
                    </div>
                  </div>
                </article>
              </motion.li>
            ))}
          </ol>
          <Reveal>
            <p className="mt-8 text-sm text-ink-soft">
              Prices include VAT where applicable. Yard visits are within {SITE.travelRadius} of Canterbury; further afield
              is very welcome, with travel quoted at cost. Gift vouchers are available for any reading.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
