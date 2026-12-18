import { createContext, useContext, useEffect, useState } from 'react';

/** Synchronous media-query hook (correct on the very first render). */
export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() =>
    typeof window === 'undefined' ? false : window.matchMedia(query).matches,
  );
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setMatches(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [query]);
  return matches;
}

export const useReducedMotion = () => useMediaQuery('(prefers-reduced-motion: reduce)');

/** True once the preloader has finished (or been skipped) — hero waits on it. */
export const ReadyContext = createContext(false);
export const useReady = () => useContext(ReadyContext);

export const cn = (...parts: Array<string | false | null | undefined>) => parts.filter(Boolean).join(' ');
