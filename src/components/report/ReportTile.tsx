import { Link } from 'react-router-dom';
import type { Report } from '../../data/reports';
import { cn } from '../../lib/utils';
import { coverTones } from './colors';
import { SquareGrid } from './SquareGrid';

/** A link to a report, with a miniature made of its own squares. Used on /reports and /impact. */
export function ReportTile({ report, compact = false }: { report: Report; compact?: boolean }) {
  const tone = coverTones[report.cover.tone];
  return (
    <Link to={`/reports/${report.slug}`} className="group flex h-full flex-col">
      <span className={cn(tone.page, 'cut-a flex items-center justify-center', compact ? 'h-32 p-4' : 'h-72 p-8')}>
        <SquareGrid
          rows={report.cover.rows}
          fills={tone.fills}
          className={cn('!w-auto max-w-full', compact ? 'h-24' : 'h-56')}
        />
      </span>
      <span className="mt-4 block">
        <span className={cn(compact ? 'type-body font-bold' : 'type-item', 'block underline decoration-2 decoration-primary underline-offset-4')}>
          {report.title}
        </span>
        <span className="type-small muted mt-1 block">{report.period}</span>
        {!compact && (
          <>
            <span className="type-body mt-3 block max-w-[34ch]">{report.headline}.</span>
            <span className="mt-4 flex flex-col gap-1 border-t border-ink-black/15 pt-3">
              {report.figures.map((f) => (
                <span key={f.label} className="type-small">
                  <strong>
                    {f.value.toLocaleString('en-US')}
                    {f.suffix}
                  </strong>{' '}
                  {f.label}
                </span>
              ))}
            </span>
          </>
        )}
      </span>
    </Link>
  );
}
