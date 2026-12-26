import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';

/**
 * A real table that reads as stacked entries on a phone. The first cell of each row is its heading.
 *
 *   <ReportTable caption="Programmes of 2026" head={['', 'Came']} rows={[['Term 1', '30']]} />
 *
 * Also use it for pairs of averages (measure, Term 1, Term 2). The roles keep the table meaning when the
 * phone layout changes the display.
 */
export function ReportTable({
  caption,
  head,
  rows,
  className,
}: {
  caption: string;
  head: string[];
  rows: ReactNode[][];
  className?: string;
}) {
  return (
    <table role="table" className={cn('w-full border-collapse text-left type-small max-md:block', className)}>
      <caption className="sr-only">{caption}</caption>
      <thead role="rowgroup" className="max-md:sr-only">
        <tr role="row" className="border-b-2 border-ink-black">
          {head.map((h) => (
            <th key={h} role="columnheader" scope="col" className="py-3 pr-4 align-bottom font-bold">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody role="rowgroup" className="max-md:block">
        {rows.map((row, i) => (
          <tr role="row" key={i} className="border-b border-ink-black/15 max-md:block max-md:py-4">
            {row.map((cell, j) =>
              j === 0 ? (
                <th key={j} role="rowheader" scope="row" className="py-3 pr-4 align-top font-bold max-md:block max-md:py-1 max-md:text-[1.0625rem]">
                  {cell}
                </th>
              ) : (
                <td key={j} role="cell" className="py-3 pr-4 align-top max-md:flex max-md:gap-3 max-md:py-1">
                  <span aria-hidden="true" className="muted w-2/5 shrink-0 md:hidden">
                    {head[j]}
                  </span>
                  <span>{cell}</span>
                </td>
              ),
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
