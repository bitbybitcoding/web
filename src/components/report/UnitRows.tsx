import { useInView } from '../../lib/useInView';
import { cn } from '../../lib/utils';

export interface UnitPart {
  value: number;
  /** Said after the number, such as 'never came'. */
  name: string;
  swatch: string;
}

export interface UnitRow {
  label: string;
  parts: UnitPart[];
}

function Row({ row, size, showParts }: { row: UnitRow; size: string; showParts: boolean }) {
  const { ref, animates, seen } = useInView<HTMLDivElement>();
  const total = row.parts.reduce((sum, p) => sum + p.value, 0);
  const squares = row.parts.flatMap((p) => Array.from({ length: p.value }, () => p.swatch));
  const step = Math.min(16, 780 / Math.max(total, 1));
  return (
    <li className="break-inside-avoid">
      <p className="type-body font-bold">{row.label}</p>
      <div ref={ref} aria-hidden="true" data-units="" className="mt-2 flex flex-wrap gap-1">
        {squares.map((swatch, i) => (
          <span
            key={i}
            className={cn('cut-square', size, swatch, animates && (seen ? 'square-drop' : 'invisible print:visible'))}
            style={animates && seen ? { animationDelay: `${Math.round(i * step)}ms` } : undefined}
          />
        ))}
      </div>
      <p className={cn('type-small mt-2', !showParts && 'sr-only')}>
        {row.parts.map((p, i) => (
          <span key={p.name} className="mr-5 inline-flex items-baseline gap-1.5">
            {row.parts.length > 1 && <span aria-hidden="true" className={cn('cut-square w-2.5 h-2.5', p.swatch)} />}
            <span>
              <strong>{p.value}</strong> {p.name}
              {i < row.parts.length - 1 && <span className="sr-only">,</span>}
            </span>
          </span>
        ))}
      </p>
    </li>
  );
}

/**
 * Labelled rows of squares split into categories, in order. The counts are written under each row.
 *
 *   <UnitRows rows={[{ label: 'Term 2', parts: [{ value: 9, name: 'never came', swatch: noSwatch }] }]} />
 */
export function UnitRows({
  rows,
  size = 'w-3.5 h-3.5',
  showParts = true,
  className,
}: {
  rows: UnitRow[];
  size?: string;
  /** false hides the counts from view (screen readers keep them), when the labels already say them. */
  showParts?: boolean;
  className?: string;
}) {
  return (
    <ul className={cn('flex flex-col gap-6', className)}>
      {rows.map((row) => (
        <Row key={row.label} row={row} size={size} showParts={showParts} />
      ))}
    </ul>
  );
}
