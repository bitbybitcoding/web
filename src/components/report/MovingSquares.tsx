import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';
import { squarePath } from '../../lib/wobble';

export interface PlacedSquare {
  /** Stable for the life of the picture: the same id is the same square in every layout. */
  id: number;
  x: number;
  y: number;
  size: number;
  /** SVG fill and stroke classes. */
  className: string;
  /** Fades the square back, to pick out the others. */
  dim?: boolean;
  /** Overrides `dim`, for instance 0 for a square this layout doesn't show. */
  opacity?: number;
}

/** All squares have set off within this many ms; each travels for 700ms (.moving-square). */
const SPREAD_MS = 450;

/**
 * Squares that travel to new places when their layout changes, by CSS transform only.
 *
 *   <MovingSquares width={400} height={300} label="130 squares, one for each visit." squares={layout[step]} />
 *
 * Give the same ids in every layout, in the same order. `label` describes the current state in words.
 * `children` are extra SVG, such as axis labels. Scales to fit its box.
 */
export function MovingSquares({
  squares,
  width,
  height,
  label,
  className,
  children,
}: {
  squares: PlacedSquare[];
  width: number;
  height: number;
  label: string;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label={label}
      className={cn('block w-full h-full', className)}
    >
      {squares.map((s) => (
        <path
          key={s.id}
          data-square={s.id}
          // Drawn once at 10 by 10; only the transform moves it
          d={squarePath(0, 0, 10, s.id * 17)}
          className={cn('moving-square', s.className)}
          vectorEffect="non-scaling-stroke"
          style={{
            transform: `translate(${s.x.toFixed(2)}px, ${s.y.toFixed(2)}px) scale(${(s.size / 10).toFixed(3)})`,
            opacity: s.opacity ?? (s.dim ? 0.14 : 1),
            transitionDelay: `${Math.round(Math.min(Math.max(s.x / width, 0), 1) * SPREAD_MS)}ms`,
          }}
        />
      ))}
      {children}
    </svg>
  );
}
