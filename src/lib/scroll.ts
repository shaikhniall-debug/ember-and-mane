import Lenis from 'lenis';
import { useEffect } from 'react';

let instance: Lenis | null = null;
let locks = 0;

export const getLenis = () => instance;

/** Smooth scrolling (skipped entirely when the visitor prefers reduced motion). */
export function useLenis(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => 1 - Math.pow(1 - t, 4),
      smoothWheel: true,
    });
    instance = lenis;
    if (locks > 0) lenis.stop();

    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      instance = null;
    };
  }, [enabled]);
}

export function lockScroll() {
  locks += 1;
  instance?.stop();
  document.documentElement.classList.add('scroll-locked');
}

export function unlockScroll() {
  locks = Math.max(0, locks - 1);
  if (locks === 0) {
    instance?.start();
    document.documentElement.classList.remove('scroll-locked');
  }
}

const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Smooth-scroll to a section by id, then move keyboard focus there. */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;

  if (instance) {
    instance.scrollTo(el, { offset: id === 'top' ? 0 : -8, duration: 1.6 });
  } else {
    el.scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth', block: 'start' });
  }

  if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
  el.focus({ preventScroll: true });
  history.replaceState(null, '', `#${id}`);
}
