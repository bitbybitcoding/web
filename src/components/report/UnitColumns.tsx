import { cn } from '../../lib/utils';

export interface Bin {
  label: string;
  /** Shown under the column when `label` is too long; screen readers get `label`. */
  short?: string;
  value: number;
  swatch?: string;
}

/**
 * A histogram made of squares, one per person, stacked from the baseline.
 *
 *   <UnitColumns label="Ages in Term 2" bins={[{ label: '13', value: 7 }]} max={9} />
 *
 * Give small multiples the same `max` so their heights compare.
 */
export function UnitColumns({
  bins,
  max,
  label,
  swatch = 'bg-primary',
  showValues = false,
  className,
}: {
  bins: Bin[];
  max?: number;
  label: string;
  swatch?: string;
  /** Writes each count on top of its column. */
  showValues?: boolean;
  className?: string;
}) {
  const tallest = max ?? Math.max(...bins.map((b) => b.value));
  return (
    <ol aria-label={label} className={cn('flex items-stretch gap-[3px]', className)}>
      {bins.map((bin) => (
        <li key={bin.label} className="flex min-w-0 flex-1 flex-col items-center">
          <span className="sr-only">
            {bin.label}: {bin.value}
          </span>
          <div
            aria-hidden="true"
            data-units=""
            className="flex w-full flex-col-reverse items-center gap-[3px] border-b-2 border-ink-black pb-1"
            style={{ minHeight: `${tallest * 19 + 6 + (showValues ? 24 : 0)}px` }}
          >
            {Array.from({ length: bin.value }, (_, i) => (
              <span key={i} className={cn('cut-square w-full max-w-4 h-4', bin.swatch ?? swatch)} />
            ))}
            {showValues && <span className="type-small leading-none tabular-nums">{bin.value}</span>}
          </div>
          <span aria-hidden="true" className="type-small mt-1 whitespace-nowrap">
            {bin.short ?? bin.label}
          </span>
        </li>
      ))}
    </ol>
  );
}
