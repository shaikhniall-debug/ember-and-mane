import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Close } from '../components/Icons';
import { PhotoFrame } from '../components/PhotoFrame';
import { Reveal, SectionLabel } from '../components/Primitives';
import { SITE } from '../config/site';
import { ARTICLES, type Article } from '../content/journal';
import { cn } from '../lib/hooks';
import { EASE_OUT } from '../lib/motion';
import { getLenis } from '../lib/scroll';

export function Journal() {
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const readerRef = useRef<HTMLDivElement>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const open = ARTICLES.find((a) => a.slug === openSlug) ?? null;

  const toggle = (slug: string) => setOpenSlug((s) => (s === slug ? null : slug));

  const close = () => {
    const slug = openSlug;
    setOpenSlug(null);
    if (slug) {
      const btn = triggerRefs.current[slug];
      btn?.focus({ preventScroll: true });
      const target = document.getElementById('journal');
      if (target) {
        const lenis = getLenis();
        if (lenis) lenis.scrollTo(target, { duration: 1.2 });
        else target.scrollIntoView({ block: 'start' });
      }
    }
  };

  useEffect(() => {
    if (!open || !readerRef.current) return;
    const el = readerRef.current;
    const t = window.setTimeout(() => {
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(el, { offset: -90, duration: 1.4 });
      else el.scrollIntoView({ block: 'start' });
      el.querySelector<HTMLElement>('h3')?.focus({ preventScroll: true });
    }, 200);
    return () => window.clearTimeout(t);
  }, [open]);

  const [feature, ...rest] = ARTICLES;

  return (
    <section id="journal" aria-labelledby="journal-title" className="section relative">
      <div className="shell">
        <div className="grid grid-cols-1 gap-y-8 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-7">
            <SectionLabel n="08">Journal</SectionLabel>
            <Reveal>
              <h2 id="journal-title" className="h-section mt-8">
                Notes from the <em className="text-brass-ink">field</em>
              </h2>
            </Reveal>
          </div>
          <Reveal className="lg:col-span-4 lg:col-start-9 lg:self-end" delay={0.1}>
            <p className="text-ink-soft">
              Practical writing on horse behaviour, horse-and-rider partnerships and the quieter parts of horse ownership.
              Useful whether or not you ever book a reading.
            </p>
          </Reveal>
        </div>

        {/* Asymmetric layout: one feature, two stacked */}
        <div className="mt-16 grid grid-cols-1 gap-x-10 gap-y-14 md:mt-20 lg:grid-cols-12">
          <Teaser article={feature} index={0} large open={openSlug === feature.slug} onToggle={toggle} registerRef={(el) => (triggerRefs.current[feature.slug] = el)} className="lg:col-span-7" />
          <div className="grid grid-cols-1 gap-y-14 md:grid-cols-2 md:gap-x-10 lg:col-span-5 lg:grid-cols-1">
            {rest.map((a, i) => (
              <Teaser key={a.slug} article={a} index={i + 1} open={openSlug === a.slug} onToggle={toggle} registerRef={(el) => (triggerRefs.current[a.slug] = el)} />
            ))}
          </div>
        </div>

        {/* Reader */}
        <AnimatePresence mode="wait">
          {open && (
            <motion.div
              key={open.slug}
              ref={readerRef}
              id="journal-reader"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.9, ease: EASE_OUT }}
              className="overflow-hidden"
            >
              <ArticleReader article={open} onClose={close} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function Teaser({
  article,
  index,
  large = false,
  open,
  onToggle,
  registerRef,
  className,
}: {
  article: Article;
  index: number;
  large?: boolean;
  open: boolean;
  onToggle: (slug: string) => void;
  registerRef: (el: HTMLButtonElement | null) => void;
  className?: string;
}) {
  return (
    <Reveal className={className} delay={index * 0.08}>
      <article aria-labelledby={`teaser-${article.slug}`} className={cn('group', large ? '' : 'grid grid-cols-1 gap-6 sm:grid-cols-[minmax(0,11rem)_1fr] md:grid-cols-1 lg:grid-cols-[minmax(0,12rem)_1fr]')}>
        {/* Mouse convenience only; the real control is the "Read the note" button below */}
        <div onClick={() => onToggle(article.slug)} className="block w-full cursor-pointer">

          {/* JOURNAL PHOTO — see label */}
          <PhotoFrame
            tone={article.image.tone}
            motif={article.image.motif}
            aspect={large ? '16 / 11' : '1 / 1'}
            label={article.image.label}
            alt={article.image.alt}
            caption={large ? <span className="eyebrow">{article.readTime}</span> : undefined}
          />
        </div>
        <div className={large ? 'mt-8' : ''}>
          <p className="eyebrow flex items-center gap-3 text-brass-deep">
            <span className="font-serif text-base italic tracking-normal">{String(index + 1).padStart(2, '0')}</span>
            <span aria-hidden="true" className="h-px w-6 bg-brass" />
            {article.category}
          </p>
          <h3 id={`teaser-${article.slug}`} className={cn('mt-4', large ? 'h-sub md:text-[2.6rem]' : 'text-2xl leading-tight md:text-[1.7rem]')}>
            {article.title}
          </h3>
          <p className={cn('mt-4 text-ink-soft', !large && 'text-[0.95rem]')}>{article.excerpt}</p>
          <button
            ref={registerRef}
            type="button"
            onClick={() => onToggle(article.slug)}
            aria-expanded={open}
            aria-controls="journal-reader"
            className="eyebrow group/link mt-6 inline-flex items-center gap-2 text-ink"
          >
            <span className="link-grow py-1">{open ? 'Close the note' : 'Read the note'}</span>
            <ArrowRight size={16} className={cn('transition-transform duration-700 ease-weight', open ? 'rotate-90' : 'group-hover/link:translate-x-1')} />
            <span className="sr-only">: {article.title}</span>
          </button>
        </div>
      </article>
    </Reveal>
  );
}

function ArticleReader({ article, onClose }: { article: Article; onClose: () => void }) {
  return (
    <article aria-labelledby={`reader-${article.slug}`} className="mt-20 border-t border-brass/60 pt-14 md:mt-24">
      <div className="grid grid-cols-1 gap-y-10 lg:grid-cols-12 lg:gap-x-10">
        <header className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow text-brass-deep">
              {article.category} · {article.readTime}
            </p>
            <h3 id={`reader-${article.slug}`} tabIndex={-1} className="mt-5 font-serif text-4xl leading-[1.08] md:text-5xl">
              {article.title}
            </h3>
            <p className="mt-6 text-sm text-ink-soft">By {SITE.practitioner}</p>
            <button type="button" onClick={onClose} className="eyebrow mt-8 inline-flex items-center gap-2 text-ink">
              <Close size={14} /> <span className="link-grow py-1">Close the note</span>
            </button>
          </div>
        </header>
        <div className="measure lg:col-span-7 lg:col-start-6">
          {article.blocks.map((b, i) => {
            if (b.type === 'h')
              return (
                <h4 key={i} className="mt-12 font-serif text-[1.9rem] leading-tight first:mt-0">
                  {b.text}
                </h4>
              );
            if (b.type === 'list')
              return (
                <ul key={i} className="mt-6 space-y-4">
                  {b.items.map((item) => (
                    <li key={item} className="grid grid-cols-[1.5rem_1fr] gap-2 text-ink-soft">
                      <span aria-hidden="true" className="mt-[0.85em] h-px w-3.5 bg-brass" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              );
            return (
              <p key={i} className={cn('mt-6 text-ink-soft', i === 0 && 'lede mt-0 text-ink')}>
                {b.text}
              </p>
            );
          })}
          <p className="mt-12 border-t border-ink/15 pt-6 text-sm italic text-ink-soft">
            This note is general information, not veterinary advice. If you are worried about your horse’s health or
            behaviour, please speak to your vet.
          </p>
        </div>
      </div>
    </article>
  );
}
