import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { ArrowRight, Instagram, Mail, Moon } from '../components/Icons';
import { MagneticButton, Reveal, SectionLabel } from '../components/Primitives';
import { CURRENCY, SERVICES, SITE } from '../config/site';
import { cn } from '../lib/hooks';
import { EASE_IN_OUT, EASE_OUT } from '../lib/motion';
import { getLenis } from '../lib/scroll';

type Fields = {
  name: string;
  email: string;
  horse: string;
  service: string;
  date: string;
  message: string;
  consent: boolean;
};
type Errors = Partial<Record<keyof Fields, string>>;

const EMPTY: Fields = { name: '', email: '', horse: '', service: '', date: '', message: '', consent: false };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const todayISO = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = 'Please tell me your name.';
  if (!f.email.trim()) e.email = 'I’ll need an email address to reply.';
  else if (!EMAIL_RE.test(f.email.trim())) e.email = 'That email address doesn’t look quite right.';
  if (!f.horse.trim()) e.horse = 'What’s your horse called?';
  if (!f.service) e.service = 'Choose a reading, or “Not sure yet”.';
  if (f.date && f.date < todayISO()) e.date = 'Please choose a date from today onwards.';
  if (f.message.trim().length < 10) e.message = 'A sentence or two about your horse helps me prepare.';
  if (!f.consent) e.consent = 'Please confirm you’ve read the note on veterinary care.';
  return e;
}

const ORDER: (keyof Fields)[] = ['name', 'email', 'horse', 'service', 'date', 'message', 'consent'];

export function Booking() {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<keyof Fields, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState<Fields | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);

  const errors = validate(fields);
  const show = (k: keyof Fields) => (submitted || touched[k]) && errors[k];

  // "Book this reading" buttons in the menu pre-select a service
  useEffect(() => {
    const onSelect = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      setSuccess(null);
      setFields((f) => ({ ...f, service: id }));
    };
    window.addEventListener('em:select-service', onSelect);
    return () => window.removeEventListener('em:select-service', onSelect);
  }, []);

  useEffect(() => {
    if (!success) return;
    // Bring the thank-you note into view (the form above it has just collapsed)
    const t = window.setTimeout(() => {
      const el = successRef.current;
      if (!el) return;
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(el, { offset: -200, duration: 1.2 });
      else el.scrollIntoView({ block: 'center' });
      el.focus({ preventScroll: true });
    }, 950);
    return () => window.clearTimeout(t);
  }, [success]);

  const set = <K extends keyof Fields>(k: K, v: Fields[K]) => setFields((f) => ({ ...f, [k]: v }));
  const blur = (k: keyof Fields) => setTouched((t) => ({ ...t, [k]: true }));

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const errs = validate(fields);
    const firstBad = ORDER.find((k) => errs[k]);
    if (firstBad) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstBad}"]`)?.focus();
      return;
    }
    setSending(true);

    // TODO: connect a form service before launch, e.g. Formspree:
    //   await fetch('https://formspree.io/f/YOUR_FORM_ID', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    //     body: JSON.stringify(fields),
    //   });
    // Until then, submissions are only logged to the browser console.
    console.log('[Ember & Mane] Booking enquiry', { ...fields, submittedAt: new Date().toISOString() });
    await new Promise((r) => setTimeout(r, 700));

    setSending(false);
    setSuccess(fields);
  };

  const reset = () => {
    setFields(EMPTY);
    setTouched({});
    setSubmitted(false);
    setSuccess(null);
  };

  return (
    <section id="book" aria-labelledby="book-title" className="section relative bg-oat">
      <div className="shell grid grid-cols-1 gap-y-16 lg:grid-cols-12 lg:gap-x-10">
        {/* Left: invitation + contact */}
        <div className="lg:col-span-5">
          <SectionLabel n="11">Book a reading</SectionLabel>
          <Reveal>
            <h2 id="book-title" className="h-section mt-8">
              Tell me about <em className="text-brass-ink">your horse</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="measure mt-8 text-ink-soft">
              Send a short note and I will reply within two working days with available dates, a simple intake form
              and anything else you need to know. There is no payment and no commitment until we have agreed a date
              together.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="mt-12 space-y-5 border-t border-brass/50 pt-8">
            <a href={`mailto:${SITE.email}`} className="group flex items-center gap-4">
              <Mail size={20} className="text-brass-deep" />
              <span className="link-grow">{SITE.email}</span>
            </a>
            <a href={SITE.instagramUrl} target="_blank" rel="noreferrer" className="group flex items-center gap-4">
              <Instagram size={20} className="text-brass-deep" />
              <span className="link-grow">{SITE.instagram}</span>
              <span className="sr-only">(opens Instagram in a new tab)</span>
            </a>
            <p className="flex items-center gap-4 text-ink-soft">
              <Moon size={20} className="shrink-0 text-brass-deep" />
              {SITE.location}
            </p>
            <p className="pt-2 text-sm text-ink-soft">
              Readings Tuesday to Saturday. Yard visits book about three weeks ahead in spring and summer.
            </p>
          </Reveal>
        </div>

        {/* Right: form / success */}
        <div className="lg:col-span-7 lg:col-start-6 xl:col-span-6 xl:col-start-7">
          <AnimatePresence mode="wait" initial={false}>
            {success ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.9, ease: EASE_OUT }}
                className="flex min-h-[32rem] flex-col justify-center border border-brass/50 bg-bone px-8 py-14 md:px-14"
                role="status"
              >
                <svg viewBox="0 0 64 64" className="h-16 w-16 text-brass-deep" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" aria-hidden="true">
                  <motion.path
                    d="M17 12C10 25 11.5 41 22 48.5c6 4.2 14 4.2 20 0C52.5 41 54 25 47 12"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.2, ease: EASE_IN_OUT, delay: 0.2 }}
                  />
                  <motion.path
                    d="M25 13.5c-4 11-3 24.5 3.6 29.4 2.4 1.7 5.4 1.7 7.8 0C43 38 44 24.5 40 13.5"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.1, ease: EASE_IN_OUT, delay: 0.45 }}
                  />
                </svg>
                <h3 ref={successRef} tabIndex={-1} className="mt-8 font-serif text-4xl md:text-5xl">
                  Thank you, <em className="text-brass-ink">{success.name.trim().split(' ')[0]}</em>.
                </h3>
                <p className="measure mt-6 text-ink-soft">
                  Your note about {success.horse.trim()} is safely with me. I will reply to {success.email.trim()} within
                  two working days, usually sooner, with dates and a short intake form. In the meantime, the checklist in
                  “Preparing for your reading” is a good place to start.
                </p>
                <button type="button" onClick={reset} className="eyebrow link-line mt-10 self-start text-ink">
                  Send another enquiry
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                ref={formRef}
                noValidate
                onSubmit={onSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.7, ease: EASE_OUT }}
                className="grid grid-cols-1 gap-x-8 gap-y-9 sm:grid-cols-2"
                aria-describedby="form-note"
              >
                <Field label="Your name" name="name" error={show('name')} required>
                  {(p) => (
                    <input {...p} type="text" autoComplete="name" value={fields.name} onChange={(e) => set('name', e.target.value)} onBlur={() => blur('name')} className="field" />
                  )}
                </Field>
                <Field label="Email" name="email" error={show('email')} required>
                  {(p) => (
                    <input {...p} type="email" autoComplete="email" inputMode="email" value={fields.email} onChange={(e) => set('email', e.target.value)} onBlur={() => blur('email')} className="field" />
                  )}
                </Field>
                <Field label="Your horse’s name" name="horse" error={show('horse')} required>
                  {(p) => (
                    <input {...p} type="text" value={fields.horse} onChange={(e) => set('horse', e.target.value)} onBlur={() => blur('horse')} className="field" />
                  )}
                </Field>
                <Field label="Preferred date" name="date" error={show('date')} hint="Optional">
                  {(p) => (
                    <input {...p} type="date" min={todayISO()} value={fields.date} onChange={(e) => set('date', e.target.value)} onBlur={() => blur('date')} className="field" />
                  )}
                </Field>
                <Field label="Reading" name="service" error={show('service')} required className="sm:col-span-2">
                  {(p) => (
                    <div className="relative">
                      <select {...p} value={fields.service} onChange={(e) => set('service', e.target.value)} onBlur={() => blur('service')} className="field cursor-pointer pr-8">
                        <option value="" disabled>
                          Choose a reading…
                        </option>
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.name}
                            {s.italic ? ` ${s.italic}` : ''} — {CURRENCY}
                            {s.price}
                          </option>
                        ))}
                        <option value="unsure">Not sure yet — help me choose</option>
                      </select>
                      <ArrowRight size={16} className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 rotate-90 text-brass-deep" />
                    </div>
                  )}
                </Field>
                <Field label="About your horse, and what you’d like to ask" name="message" error={show('message')} required className="sm:col-span-2">
                  {(p) => (
                    <textarea {...p} rows={5} value={fields.message} onChange={(e) => set('message', e.target.value)} onBlur={() => blur('message')} className="field resize-y" placeholder="Age, breed, how long you’ve been together, and what’s on your mind." />
                  )}
                </Field>

                <div className="sm:col-span-2">
                  <label className="grid cursor-pointer grid-cols-[1.5rem_1fr] gap-4 text-[0.95rem] text-ink">
                    <input
                      type="checkbox"
                      name="consent"
                      checked={fields.consent}
                      onChange={(e) => set('consent', e.target.checked)}
                      onBlur={() => blur('consent')}
                      aria-invalid={!!show('consent')}
                      aria-describedby={show('consent') ? 'consent-error' : undefined}
                      className="mt-1 h-5 w-5 cursor-pointer accent-[#7A5C2E]"
                    />
                    <span>
                      I understand a reading is complementary and doesn’t replace my vet, farrier or other professionals.
                    </span>
                  </label>
                  <ErrorText id="consent-error" text={show('consent')} />
                </div>

                <div className="flex flex-wrap items-center gap-6 sm:col-span-2">
                  <MagneticButton type="submit">
                    {sending ? 'Sending…' : 'Send my enquiry'} <ArrowRight size={18} />
                  </MagneticButton>
                  <p id="form-note" className="text-sm text-ink-soft">
                    Fields marked <span aria-hidden="true">*</span>
                    <span className="sr-only">with an asterisk</span> are required. Your details are only used to reply to you.
                  </p>
                </div>
                <p className="sr-only" role="status" aria-live="polite">
                  {sending ? 'Sending your enquiry' : submitted && Object.keys(errors).length ? `${Object.keys(errors).length} fields need attention` : ''}
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

type FieldProps = {
  id: string;
  name: string;
  'aria-invalid': boolean;
  'aria-describedby'?: string;
  'aria-required'?: boolean;
};

function Field({
  label,
  name,
  error,
  required,
  hint,
  className,
  children,
}: {
  label: string;
  name: keyof Fields;
  error?: string | false;
  required?: boolean;
  hint?: string;
  className?: string;
  children: (p: FieldProps) => ReactNode;
}) {
  const uid = useId();
  const id = `${uid}-${name}`;
  const errId = `${id}-error`;
  return (
    <div className={cn('flex flex-col', className)}>
      <label htmlFor={id} className="eyebrow flex items-baseline justify-between text-ink-soft">
        <span>
          {label}
          {required && <span aria-hidden="true" className="text-brass-deep"> *</span>}
        </span>
        {hint && (
          <span className="text-[0.6rem] tracking-[0.2em] text-ink-soft">
            <span className="sr-only"> (</span>
            {hint}
            <span className="sr-only">)</span>
          </span>
        )}
      </label>
      {children({
        id,
        name,
        'aria-invalid': !!error,
        'aria-describedby': error ? errId : undefined,
        'aria-required': required || undefined,
      })}
      <ErrorText id={errId} text={error} />
    </div>
  );
}

function ErrorText({ id, text }: { id: string; text?: string | false }) {
  return (
    <AnimatePresence initial={false}>
      {text && (
        <motion.p
          id={id}
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
          className="overflow-hidden pt-2 text-sm text-error"
        >
          {text}
        </motion.p>
      )}
    </AnimatePresence>
  );
}
