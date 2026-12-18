import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import { SITE } from '../config/site';
import { EASE_OUT } from '../lib/motion';
import { lockScroll, unlockScroll } from '../lib/scroll';
import { HorseHead } from './HorseHead';

const SEEN_KEY = 'em-intro-seen';
const TOTAL_MS = 1350; // draw + short hold; the fade-out adds ~450ms → ≤ 1.8s total

const shouldShow = () => {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  try {
    return !sessionStorage.getItem(SEEN_KEY);
  } catch {
    return true;
  }
};

/**
 * Intro: a horse's head draws itself in a single line, then the veil
 * lifts into the hero. Once per browser session, ≤1.8s, skippable with
 * the button, a click, or any key. Not shown with reduced motion.
 */
export function Preloader({ onDone }: { onDone: () => void }) {
  const [visible, setVisible] = useState(shouldShow);
  const doneRef = useRef(false);

  const finish = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    try {
      sessionStorage.setItem(SEEN_KEY, '1');
    } catch {
      /* storage unavailable — fine */
    }
    setVisible(false);
    onDone(); // hero starts revealing underneath while the veil fades
  }, [onDone]);

  useEffect(() => {
    if (!visible) {
      if (!doneRef.current) {
        doneRef.current = true;
        onDone();
      }
      return;
    }
    lockScroll();
    const t = window.setTimeout(finish, TOTAL_MS);
    const onKey = () => finish();
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', onKey);
      unlockScroll();
    };
  }, [visible, finish, onDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[150] flex flex-col items-center justify-center bg-bone text-ink"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: EASE_OUT } }}
          onClick={finish}
          role="presentation"
        >
          <motion.div
            exit={{ y: -16, opacity: 0, transition: { duration: 0.45, ease: EASE_OUT } }}
            className="flex flex-col items-center"
          >
            <HorseHead draw duration={0.9} className="h-40 w-40 text-brass-deep md:h-52 md:w-52" strokeWidth={1.2} />
            <motion.p
              className="eyebrow mt-6 text-ink-soft"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.5, duration: 0.6 } }}
            >
              {SITE.name}
            </motion.p>
          </motion.div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              finish();
            }}
            className="eyebrow link-grow absolute bottom-8 right-8 text-ink-soft"
          >
            Skip intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
