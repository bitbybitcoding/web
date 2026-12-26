import { cn } from '../../lib/utils';
import { squarePath } from '../../lib/wobble';

/**
 * A still picture of squares from a character grid, for covers and miniatures.
 *
 *   <SquareGrid rows={['CC.', 'PPP']} fills={{ C: 'fill-primary', P: 'fill-ink-black' }} label="Five squares." />
 *
 * '.' is a gap; every other character needs a fill. Leave out `label` if it is decoration.
 * `land` makes the squares drop into place once, for a cover.
 */
export function SquareGrid({
  rows,
  fills,
  label,
  land = false,
  className,
}: {
  rows: string[];
  fills: Record<string, string>;
  label?: string;
  land?: boolean;
  className?: string;
}) {
  const columns = Math.max(...rows.map((r) => r.length));
  return (
    <svg
      viewBox={`-1 -1 ${columns * 10 + 1} ${rows.length * 10 + 1}`}
      className={cn('block w-full h-auto overflow-visible', className)}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    >
      {rows.flatMap((row, y) =>
        [...row].map((mark, x) =>
          mark === '.' ? null : (
            <path
              key={`${x}-${y}`}
              d={squarePath(x * 10 + 0.5, y * 10 + 0.5, 8.6, x * 131 + y * 17)}
              className={cn(fills[mark], land && 'bit-drop print:animate-none')}
              vectorEffect="non-scaling-stroke"
              style={land ? { animationDelay: `${x * 14 + y * 9}ms` } : undefined}
            />
          ),
        ),
      )}
    </svg>
  );
}
