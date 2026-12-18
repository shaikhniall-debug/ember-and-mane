import { motion } from 'framer-motion';
import { PhotoFrame } from '../components/PhotoFrame';
import { Reveal, SectionLabel } from '../components/Primitives';
import { SITE } from '../config/site';
import { inViewOnce, riseChild, staggerParent } from '../lib/motion';

const FACTS = [
  { k: 'First pony', v: 'Pippin, a Welsh Section A with opinions, 1995' },
  { k: 'Yard work', v: 'Livery, eventing and hunting yards across the Weald' },
  { k: 'Rescue', v: 'Eight years volunteering with neglected and rehomed horses' },
  { k: 'Readings', v: `Since ${SITE.established}, for horses across the UK and beyond` },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section relative">
      <div className="shell grid grid-cols-1 gap-y-16 lg:grid-cols-12 lg:gap-x-10">
        {/* Overlapping image composition */}
        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-[30rem] pb-10 md:pb-14 lg:sticky lg:top-28 lg:max-w-none">
          {/* ABOUT PHOTO: Isla in the yard at first light, her hand resting on a grey mare's neck. */}
          <PhotoFrame
            tone="sage"
            motif="hands"
            aspect="4 / 5"
            className="w-[86%]"
            label="Isla at first light, hand on a grey mare’s neck"
            alt={`${SITE.practitioner} standing in a stable yard at first light, one hand resting on a grey mare’s neck`}
            caption={<span className="font-serif text-lg italic">Isla with Willow, the yard’s oldest resident</span>}
          />
          {/* DETAIL PHOTO: a worn leather headcollar hanging on a stable door. */}
          <div className="absolute bottom-0 right-0 w-[46%] bg-bone p-2 shadow-[0_30px_60px_-30px_rgba(42,33,28,0.5)]">
            <PhotoFrame
              tone="ember"
              motif="mane"
              aspect="1 / 1"
              label="Worn leather headcollar on a stable door"
              alt="A worn leather headcollar hanging from a hook on a wooden stable door"
              caption="Pippin’s first headcollar, still on the hook"
            />
          </div>
          </div>
        </div>

        {/* Copy */}
        <div className="lg:col-span-6 lg:col-start-7 lg:pt-6">
          <SectionLabel n="02">About {SITE.practitionerFirstName}</SectionLabel>
          <Reveal>
            <h2 id="about-title" className="h-section mt-8">
              Thirty years of mud, hay and <em className="text-brass-ink">quiet attention</em>.
            </h2>
          </Reveal>

          <motion.div
            className="measure mt-10 space-y-6 text-ink-soft"
            variants={staggerParent(0.12)}
            initial="hidden"
            whileInView="show"
            viewport={inViewOnce}
          >
            <motion.p variants={riseChild} className="lede text-ink">
              I’m {SITE.practitioner}. I grew up on the edge of the Kentish Weald, where my first pony taught me
              more about patience than any person has since.
            </motion.p>
            <motion.p variants={riseChild}>
              From the age of fourteen I mucked out at livery yards in exchange for rides, groomed for an eventing yard
              through my twenties, and spent long winters on hunting yards where the days began in the dark. I learned
              horses the ordinary way: by being around them, every day, in all weathers.
            </motion.p>
            <motion.p variants={riseChild}>
              The turning point came during eight years volunteering with a horse rescue in East Sussex. Many of the
              horses who arrived were frightened and shut down, and the only thing that seemed to help was time — sitting
              quietly in the corner of a stable, saying nothing, until they chose to come closer. Somewhere in those
              hours I began to notice impressions that weren’t quite my own.
            </motion.p>
            <motion.p variants={riseChild}>
              I trained in animal communication over several years, alongside a Level 3 certificate in equine behaviour
              and welfare, and I have been reading for horses since {SITE.established}. My approach is unhurried and
              honest. I tell you what comes through and what doesn’t, I never diagnose, and I work happily alongside
              your vet, farrier, physio and trainer.
            </motion.p>
          </motion.div>

          <motion.dl
            className="mt-12 grid grid-cols-1 border-t border-brass/50 sm:grid-cols-2"
            variants={staggerParent(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={inViewOnce}
          >
            {FACTS.map((f) => (
              <motion.div key={f.k} variants={riseChild} className="border-b border-ink/10 py-5 sm:pr-6">
                <dt className="eyebrow text-brass-deep">{f.k}</dt>
                <dd className="mt-2 font-serif text-xl leading-snug">{f.v}</dd>
              </motion.div>
            ))}
          </motion.dl>
        </div>
      </div>

      {/* Pull quote */}
      <Reveal className="shell mt-28 md:mt-36">
        <figure className="relative mx-auto max-w-5xl lg:pl-24">
          <span aria-hidden="true" className="absolute -top-14 left-0 font-serif text-[9rem] leading-none text-brass/40 lg:-top-10">
            “
          </span>
          <blockquote>
            <p className="font-serif text-[clamp(2rem,4.4vw,3.9rem)] italic leading-[1.12] tracking-[-0.01em] text-ink">
              Horses are always speaking. Most of my work is simply slowing down long enough to listen, then finding the
              plainest words for what I hear.
            </p>
          </blockquote>
          <figcaption className="eyebrow mt-8 flex items-center gap-4 text-brass-deep">
            <span aria-hidden="true" className="h-px w-10 bg-brass" />
            {SITE.practitioner}
          </figcaption>
        </figure>
      </Reveal>
    </section>
  );
}
