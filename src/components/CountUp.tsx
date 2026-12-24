import { useEffect, useState } from 'react';
import { useInView } from '../lib/useInView';

const format = new Intl.NumberFormat('en-US');

/**
 * Counts from 0 up to `value` the first time it scrolls into view. The suffix stays still.
 * The finished figure holds the width from the start, so nothing around it moves, and it is
 * what screen readers and printouts get.
 */
export function CountUp({ value, suffix = '', duration = 1400 }: { value: number; suffix?: string; duration?: number }) {
  const { ref, animates, seen } = useInView<HTMLSpanElement>();
  const [current, setCurrent] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!seen) return;
    let frame = 0;
    let start: number | null = null;
    const tick = (now: number) => {
      start = start ?? now;
      const t = Math.min(Math.max((now - start) / duration, 0), 1);
      setCurrent(Math.round((1 - (1 - t) ** 3) * value)); // ease-out cubic
      if (t < 1) frame = requestAnimationFrame(tick);
      else setDone(true);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [seen, value, duration]);

  const final = `${format.format(value)}${suffix}`;

  return (
    <span ref={ref} className="relative inline-block lining-nums tabular-nums">
      {!animates || done ? (
        final
      ) : (
        <>
          <span className="sr-only">{final}</span>
          <span aria-hidden="true" className="invisible print:visible">
            {final}
          </span>
          <span aria-hidden="true" data-counting="" className="absolute left-0 top-0 print:hidden">
            {format.format(current)}
            {suffix}
          </span>
        </>
      )}
    </span>
  );
}
