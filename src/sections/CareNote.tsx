import { motion } from 'framer-motion';
import { Horseshoe } from '../components/Icons';
import { SectionLabel } from '../components/Primitives';
import { SITE } from '../config/site';
import { DUR, EASE_OUT, inViewOnce } from '../lib/motion';

/** Responsible-care statement — deliberately prominent, never small print. */
export function CareNote() {
  return (
    <section id="care" aria-labelledby="care-title" className="relative pb-24 md:pb-32">
      <div className="shell">
        <motion.div
          className="relative mx-auto max-w-5xl border border-brass/70 p-2"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={inViewOnce}
          transition={{ duration: DUR.slow, ease: EASE_OUT }}
        >
          <div className="grid grid-cols-1 gap-8 border border-brass/40 bg-[#EEF0E8] px-6 py-12 md:grid-cols-[auto_1fr] md:gap-14 md:px-14 md:py-16">
            <div className="flex md:block">
              <span className="flex h-16 w-16 items-center justify-center rounded-full border border-sage-deep/50 text-sage-deep">
                <Horseshoe size={30} />
              </span>
            </div>
            <div>
              <SectionLabel n="10" className="text-sage-deep!">
                A note on care
              </SectionLabel>
              <h2 id="care-title" className="mt-6 font-serif text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08]">
                Readings are complementary. <em className="text-sage-deep">Your vet comes first.</em>
              </h2>
              <p className="measure mt-6 text-ink">
                A reading with {SITE.name} is never a substitute for veterinary care, farriery, dentistry, physiotherapy
                or qualified training. I do not diagnose, and I will not advise on medication or treatment.
              </p>
              <p className="measure mt-4 font-semibold text-ink">
                If your horse shows any sign of pain, lameness, colic, weight loss or illness, please call your vet
                before anything else. A reading can always wait — and I will always be glad you did.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
