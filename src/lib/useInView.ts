import { useEffect, useRef, useState } from 'react';

/** False for reduced motion and for browsers without IntersectionObserver. */
export const canAnimate = () =>
  typeof IntersectionObserver !== 'undefined' && !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/**
 * For things that animate once, the first time they scroll into view. `animates` is false for
 * reduced motion, browsers without IntersectionObserver, or when not `enabled`: show the
 * finished state then.
 */
export function useInView<T extends Element>(enabled = true, threshold = 0.4) {
  const ref = useRef<T>(null);
  const [animates] = useState(() => enabled && canAnimate());
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    if (!animates || !ref.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        // isIntersecting alone can be true for a sliver below the threshold
        if (!entries.some((e) => e.isIntersecting && e.intersectionRatio >= threshold - 0.01)) return;
        observer.disconnect();
        setSeen(true);
      },
      { threshold },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [animates, threshold]);

  return { ref, animates, seen };
}
