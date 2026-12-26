import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';

export interface LegendItem {
  name: string;
  /** Background classes of the swatch, such as from groupSwatch. */
  swatch: string;
}

/** Key to the colours. Use it whenever a chart has two categories or more. */
export function Legend({ items, className }: { items: LegendItem[]; className?: string }) {
  return (
    <ul className={cn('flex flex-wrap gap-x-4 gap-y-1.5 type-small', className)}>
      {items.map((item) => (
        <li key={item.name} className="inline-flex items-center gap-2">
          <span aria-hidden="true" className={cn('cut-square w-3 h-3', item.swatch)} />
          {item.name}
        </li>
      ))}
    </ul>
  );
}

/**
 * The frame of every chart: an optional h3, the legend, the chart, and a caption saying who was asked and how many.
 *
 *   <Chart title="Pace" caption="7 Term 2 students answered after each lesson." legend={[...]}>...</Chart>
 */
export function Chart({
  title,
  caption,
  legend,
  children,
  className,
}: {
  title?: string;
  caption: ReactNode;
  legend?: LegendItem[];
  children: ReactNode;
  className?: string;
}) {
  return (
    <figure className={cn('min-w-0 break-inside-avoid', className)}>
      {title && <h3 className="type-item mb-4">{title}</h3>}
      {legend && <Legend items={legend} className="mb-5" />}
      {children}
      <figcaption className="type-small muted mt-4 max-w-[60ch]">{caption}</figcaption>
    </figure>
  );
}
