import { cn } from '../../lib/utils';
import { CountUp } from '../CountUp';

export interface FigureItem {
  value: number;
  suffix?: string;
  label: string;
}

/**
 * Large numbers that count up once, each with a line saying what it counts.
 *
 *   <Figures items={[{ value: 17, suffix: ' of 26', label: 'applicants came' }]} />
 */
export function Figures({ items, className }: { items: FigureItem[]; className?: string }) {
  return (
    <dl className={cn('grid grid-cols-2 gap-x-6 gap-y-10 border-t border-ink-black/15 pt-10 lg:grid-cols-4', className)}>
      {items.map((item) => (
        <div key={item.label} className="flex flex-col-reverse justify-end">
          <dt className="type-body muted mt-3 max-w-[22ch]">{item.label}</dt>
          <dd className="font-display font-semibold leading-none whitespace-nowrap text-[clamp(2.25rem,0.9rem+5vw,4.25rem)] text-primary">
            <CountUp value={item.value} suffix={item.suffix} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
