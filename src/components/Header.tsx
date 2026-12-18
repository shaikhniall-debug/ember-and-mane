import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import { NAV_FULL, NAV_PRIMARY, SITE } from '../config/site';
import { cn } from '../lib/hooks';
import { EASE_OUT, EASE_SILK } from '../lib/motion';
import { lockScroll, scrollToId, unlockScroll } from '../lib/scroll';
import { Horseshoe, Instagram, Mail } from './Icons';
import { AnchorLink } from './Primitives';

export function Wordmark({ className }: { className?: string }) {
  const [a, amp, b] = SITE.wordmark;
  return (
    <span className={cn('font-serif tracking-[-0.01em]', className)}>
      {a} <span className="italic text-brass-deep">{amp}</span> {b}
    </span>
  );
}

/**
 * Sticky minimal header: hides on scroll down, returns on scroll up,
 * and only gains its blurred backing once the page has moved.
 */
export function Header() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeMenu = useCallback((focusToggle = true) => {
    setOpen(false);
    if (focusToggle) toggleRef.current?.focus();
  }, []);

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    if (Math.abs(y - prev) < 3) return;
    setHidden(y > prev && y > 220);
  });

  return (
    <>
      <motion.header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-700',
          scrolled
            ? 'border-b border-brass/20 bg-bone/80 backdrop-blur-md supports-[not(backdrop-filter:blur(1px))]:bg-bone'
            : 'border-b border-transparent bg-transparent',
        )}
        initial={false}
        animate={{ y: hidden && !open ? '-105%' : '0%' }}
        transition={{ duration: 0.8, ease: EASE_OUT }}
        onFocusCapture={() => setHidden(false)}
      >
        <div className="shell flex h-[72px] items-center justify-between gap-6 md:h-20">
          <AnchorLink to="top" className="flex items-center gap-2.5 text-ink" aria-label={`${SITE.name} — back to top`}>
            <Horseshoe size={22} className="text-brass-deep" />
            <Wordmark className="text-[1.45rem] leading-none md:text-[1.6rem]" />
          </AnchorLink>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {NAV_PRIMARY.map((item) => (
                <li key={item.id}>
                  <AnchorLink to={item.id} className="link-grow eyebrow py-1 text-ink-soft transition-colors duration-500 hover:text-ink">
                    {item.label}
                  </AnchorLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <AnchorLink
              to="book"
              className="eyebrow hidden rounded-full border border-ink/70 px-5 py-2.5 transition-colors duration-500 hover:border-ink hover:bg-ink hover:text-bone sm:inline-flex"
            >
              Book a reading
            </AnchorLink>
            <button
              ref={toggleRef}
              type="button"
              className="eyebrow flex items-center gap-3 py-2 lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(true)}
            >
              Menu
              <span aria-hidden="true" className="flex w-6 flex-col gap-[5px]">
                <span className="h-px w-full bg-current" />
                <span className="h-px w-2/3 self-end bg-current" />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <MobileMenu open={open} onClose={closeMenu} />
    </>
  );
}

/* --------------------------------------------------------------------------
   Full-screen mobile menu with staggered link reveals
   -------------------------------------------------------------------------- */
function MobileMenu({ open, onClose }: { open: boolean; onClose: (focusToggle?: boolean) => void }) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    lockScroll();
    const panel = panelRef.current;
    const first = panel?.querySelector<HTMLElement>('a, button');
    window.setTimeout(() => first?.focus(), 50);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab' && panel) {
        const items = Array.from(panel.querySelectorAll<HTMLElement>('a, button'));
        const firstEl = items[0];
        const lastEl = items[items.length - 1];
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault();
          lastEl.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      unlockScroll();
    };
  }, [open, onClose]);

  const go = (id: string) => {
    onClose(false);
    // let the overlay begin to lift before scrolling
    window.setTimeout(() => scrollToId(id), 120);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="on-dark fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-plum text-bone"
          initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)', transition: { duration: 0.7, ease: EASE_SILK, delay: 0.1 } }}
          transition={{ duration: 0.9, ease: EASE_SILK }}
        >
          <div className="shell flex h-[72px] shrink-0 items-center justify-between md:h-20">
            <span className="flex items-center gap-2.5">
              <Horseshoe size={22} className="text-brass-light" />
              <span className="font-serif text-[1.45rem] leading-none">
                {SITE.wordmark[0]} <span className="italic text-brass-light">{SITE.wordmark[1]}</span> {SITE.wordmark[2]}
              </span>
            </span>
            <button type="button" className="eyebrow flex items-center gap-3 py-2" onClick={() => onClose()}>
              Close
              <span aria-hidden="true" className="relative block h-4 w-6">
                <span className="absolute left-0 top-1/2 h-px w-full rotate-45 bg-current" />
                <span className="absolute left-0 top-1/2 h-px w-full -rotate-45 bg-current" />
              </span>
            </button>
          </div>

          <nav aria-label="Mobile" className="shell flex flex-1 flex-col justify-center py-10">
            <motion.ul
              initial="hidden"
              animate="show"
              exit="hidden"
              variants={{
                hidden: { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
                show: { transition: { staggerChildren: 0.07, delayChildren: 0.25 } },
              }}
            >
              {NAV_FULL.map((item) => (
                <li key={item.id} className="overflow-hidden border-b border-bone/10">
                  <motion.a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      go(item.id);
                    }}
                    className="flex items-baseline gap-5 py-3.5"
                    variants={{
                      hidden: { y: '110%', opacity: 0 },
                      show: { y: '0%', opacity: 1, transition: { duration: 0.9, ease: EASE_OUT } },
                    }}
                  >
                    <span className="w-7 font-serif text-base italic text-brass-light">{item.n}</span>
                    <span className="font-serif text-[2.1rem] leading-none sm:text-5xl">{item.label}</span>
                  </motion.a>
                </li>
              ))}
            </motion.ul>
          </nav>

          <motion.div
            className="shell flex shrink-0 flex-wrap items-center justify-between gap-4 pb-10 text-sm text-bone/80"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { delay: 0.8, duration: 0.8 } }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
          >
            <a href={`mailto:${SITE.email}`} className="flex items-center gap-2 hover:text-bone">
              <Mail size={18} /> {SITE.email}
            </a>
            <a href={SITE.instagramUrl} className="flex items-center gap-2 hover:text-bone" target="_blank" rel="noreferrer">
              <Instagram size={18} /> {SITE.instagram}
            </a>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
