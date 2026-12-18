import { AnimatePresence, motion } from 'framer-motion';
import { useState, type FormEvent } from 'react';
import { ArrowRight, Horseshoe, Instagram, Mail } from '../components/Icons';
import { AnchorLink } from '../components/Primitives';
import { NAV_FULL, SITE } from '../config/site';
import { EASE_OUT } from '../lib/motion';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function Footer() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [joined, setJoined] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    // TODO: connect your newsletter provider (Buttondown, Mailchimp, Formspree…).
    console.log('[Ember & Mane] Newsletter signup', { email: email.trim() });
    setJoined(true);
  };

  const letters = SITE.name.split('');

  return (
    <footer className="on-dark relative overflow-hidden bg-ink text-bone" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Site footer
      </h2>
      <div className="shell pt-24 md:pt-32">
        <div className="grid grid-cols-1 gap-y-14 lg:grid-cols-12 lg:gap-x-10">
          {/* Newsletter */}
          <div className="lg:col-span-5">
            <p className="eyebrow text-brass-light">Letters from the yard</p>
            <p className="mt-5 max-w-md font-serif text-3xl leading-snug md:text-[2.2rem]">
              A short seasonal note, four times a year. Body-language notes, yard stories, no noise.
            </p>
            <AnimatePresence mode="wait" initial={false}>
              {joined ? (
                <motion.p
                  key="joined"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: EASE_OUT }}
                  className="mt-8 font-serif text-xl italic text-brass-light"
                  role="status"
                >
                  Thank you — the next letter will find you at the turn of the season.
                </motion.p>
              ) : (
                <motion.form key="form" noValidate onSubmit={onSubmit} className="mt-8 max-w-md" exit={{ opacity: 0 }}>
                  <label htmlFor="newsletter-email" className="eyebrow text-bone/75">
                    Email address
                  </label>
                  <div className="mt-1 flex items-end gap-4">
                    <input
                      id="newsletter-email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      aria-invalid={!!error}
                      aria-describedby={error ? 'newsletter-error' : undefined}
                      placeholder="you@example.com"
                      className="field"
                    />
                    <button
                      type="submit"
                      className="eyebrow group flex shrink-0 items-center gap-2 border-b border-brass-light pb-3 text-brass-light transition-colors duration-500 hover:text-bone"
                    >
                      Subscribe <ArrowRight size={16} className="transition-transform duration-700 ease-weight group-hover:translate-x-1" />
                    </button>
                  </div>
                  {error && (
                    <p id="newsletter-error" className="mt-2 text-sm text-[#E9A893]">
                      {error}
                    </p>
                  )}
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* Nav */}
          <nav aria-label="Footer" className="lg:col-span-3 lg:col-start-7">
            <p className="eyebrow text-brass-light">The site</p>
            <ul className="mt-5 space-y-2.5">
              {NAV_FULL.map((item) => (
                <li key={item.id}>
                  <AnchorLink to={item.id} className="link-grow text-bone/80 transition-colors duration-500 hover:text-bone">
                    {item.label}
                  </AnchorLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="lg:col-span-3 lg:col-start-10">
            <p className="eyebrow text-brass-light">Say hello</p>
            <ul className="mt-5 space-y-3">
              <li>
                <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 text-bone/80 hover:text-bone">
                  <Mail size={18} className="text-brass-light" />
                  <span className="link-grow">{SITE.email}</span>
                </a>
              </li>
              <li>
                <a href={SITE.instagramUrl} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-bone/80 hover:text-bone">
                  <Instagram size={18} className="text-brass-light" />
                  <span className="link-grow">{SITE.instagram}</span>
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-bone/75">{SITE.location}</p>
          </div>
        </div>
      </div>

      {/* Wordmark: reveals letter by letter */}
      <div className="shell mt-20 md:mt-28">
        {/* The parent watches the viewport: each letter starts clipped inside its own mask */}
        <motion.p
          aria-label={SITE.name}
          role="img"
          className="flex select-none justify-between overflow-hidden whitespace-nowrap font-serif text-[clamp(3.6rem,14.2vw,14.5rem)] leading-[0.95] tracking-[-0.03em]"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.055 } } }}
        >
          {letters.map((ch, i) => (
            <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.08em]">
              <motion.span
                className={ch === '&' ? 'inline-block italic text-brass-light' : 'inline-block'}
                variants={{
                  hidden: { y: '105%', opacity: 0 },
                  show: { y: '0%', opacity: 1, transition: { duration: 1.1, ease: EASE_OUT } },
                }}
              >
                {ch === ' ' ? ' ' : ch}
              </motion.span>
            </span>
          ))}
        </motion.p>
      </div>

      {/* Bottom line */}
      <div className="shell mt-8 border-t border-bone/15 py-8">
        <p className="max-w-4xl text-xs leading-relaxed text-bone/75">
          Readings are complementary and are never a substitute for veterinary care, farriery, physiotherapy or qualified
          training. If your horse shows any sign of pain, lameness or illness, please contact your vet first.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-bone/75">
          <p className="flex items-center gap-2">
            <Horseshoe size={14} className="text-brass-light" /> © {new Date().getFullYear()} {SITE.name} · {SITE.practitioner}
          </p>
          <AnchorLink to="top" className="eyebrow link-grow text-bone/75 hover:text-bone">
            Back to top
          </AnchorLink>
        </div>
      </div>
    </footer>
  );
}
