import { useInView } from '../../lib/useInView';
import { cn } from '../../lib/utils';

export interface Bar {
  label: string;
  value: number;
  /** Written at the end of the bar; the value itself if not given. */
  display?: string;
  swatch?: string;
}

/**
 * Horizontal bars with the value at the end. They grow once, when first seen.
 *
 *   <BarRows rows={[{ label: 'Prizes', value: 241.62, display: 'S$241.62' }]} />
 */
export function BarRows({
  rows,
  max,
  swatch = 'bg-primary',
  className,
}: {
  rows: Bar[];
  max?: number;
  swatch?: string;
  className?: string;
}) {
  const { ref, animates, seen } = useInView<HTMLUListElement>(true, 0.3);
  const top = max ?? Math.max(...rows.map((r) => r.value));
  return (
    <ul ref={ref} className={cn('flex flex-col gap-4', className)}>
      {rows.map((row) => (
        <li key={row.label}>
          <p className="type-small">{row.label}</p>
          <div className="mt-1 flex items-center gap-3">
            <span
              aria-hidden="true"
              data-bar=""
              className={cn(
                'h-4 min-w-[6px] origin-left print:scale-x-100 [clip-path:polygon(0_2px,calc(100%-3px)_0,100%_calc(100%-1px),2px_100%)]',
                row.swatch ?? swatch,
                animates && 'transition-transform duration-700 ease-out',
                animates && !seen && 'scale-x-0',
              )}
              style={{ width: `calc((100% - 6rem) * ${row.value / top})` }}
            />
            <span className="type-small font-bold tabular-nums whitespace-nowrap">{row.display ?? row.value}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}
