import { AnimatePresence, motion } from 'framer-motion';
import { useId, useState } from 'react';
import { Reveal, SectionLabel } from '../components/Primitives';
import { SITE } from '../config/site';
import { FAQS } from '../content/copy';
import { EASE_OUT, inViewOnce, riseChild, staggerParent } from '../lib/motion';

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" aria-labelledby="faq-title" className="section relative">
      <div className="shell grid grid-cols-1 gap-y-14 lg:grid-cols-12 lg:gap-x-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionLabel n="09">Questions</SectionLabel>
            <Reveal>
              <h2 id="faq-title" className="h-section mt-8">
                Asked, and <em className="text-brass-ink">answered honestly</em>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-8 text-ink-soft">
                Can’t see yours? Write to{' '}
                <a href={`mailto:${SITE.email}`} className="link-line text-ink">
                  {SITE.email}
                </a>{' '}
                and I’ll answer personally, usually within a day or two.
              </p>
            </Reveal>
          </div>
        </div>

        <motion.div
          className="border-t border-ink/15 lg:col-span-8 lg:col-start-5"
          variants={staggerParent(0.06)}
          initial="hidden"
          whileInView="show"
          viewport={inViewOnce}
        >
          {FAQS.map((item, i) => (
            <motion.div key={item.q} variants={riseChild}>
              <FaqItem q={item.q} a={item.a} index={i} open={open === i} onToggle={() => setOpen(open === i ? null : i)} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function FaqItem({ q, a, index, open, onToggle }: { q: string; a: string; index: number; open: boolean; onToggle: () => void }) {
  const id = useId();
  return (
    <div className="border-b border-ink/15">
      <h3>
        <button
          type="button"
          id={`${id}-btn`}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={onToggle}
          className="group grid w-full grid-cols-[2.25rem_1fr_1.5rem] items-baseline gap-x-3 py-7 text-left md:grid-cols-[3rem_1fr_1.5rem] md:gap-x-4"
        >
          <span className="font-serif text-lg italic text-brass-deep">{String(index + 1).padStart(2, '0')}</span>
          <span className="font-serif text-[1.6rem] leading-snug transition-colors duration-500 group-hover:text-brass-ink md:text-[2rem]">
            {q}
          </span>
          <PlusMinus open={open} />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`${id}-panel`}
            role="region"
            aria-labelledby={`${id}-btn`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ height: { duration: 0.8, ease: EASE_OUT }, opacity: { duration: 0.6, ease: EASE_OUT } }}
            className="overflow-hidden"
          >
            <p className="measure pb-9 pl-[2.25rem] pr-6 text-ink-soft md:pl-[4rem]">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function PlusMinus({ open }: { open: boolean }) {
  return (
    <motion.span
      aria-hidden="true"
      className="relative block h-4 w-4 self-center text-brass-deep"
      animate={{ rotate: open ? 180 : 0 }}
      transition={{ duration: 0.8, ease: EASE_OUT }}
    >
      <span className="absolute left-0 top-1/2 h-px w-full bg-current" />
      <motion.span
        className="absolute left-1/2 top-0 h-full w-px bg-current"
        animate={{ scaleY: open ? 0 : 1 }}
        transition={{ duration: 0.8, ease: EASE_OUT }}
      />
    </motion.span>
  );
}
