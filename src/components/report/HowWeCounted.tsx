import type { ReactNode } from 'react';

/**
 * Definitions and sources, as a list. Every report ends with one, before the ReportPager.
 *
 *   <HowWeCounted items={[{ term: 'Period', text: 'January to 20 December 2026.' }]} />
 */
export function HowWeCounted({ items }: { items: { term: string; text: ReactNode }[] }) {
  return (
    <dl className="border-t border-ink-black/15">
      {items.map((item) => (
        <div key={item.term} className="grid gap-1 border-b border-ink-black/15 py-4 md:grid-cols-12 md:gap-8">
          <dt className="type-body font-bold md:col-span-3">{item.term}</dt>
          <dd className="type-body md:col-span-9 max-w-[65ch]">{item.text}</dd>
        </div>
      ))}
    </dl>
  );
}
