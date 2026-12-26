import type { ReactNode } from 'react';
import type { Report } from '../../data/reports';
import { cn } from '../../lib/utils';
import { Container } from '../ui';
import { coverTones } from './colors';
import { SquareGrid } from './SquareGrid';

/**
 * The full-width colour cover: the finding as the h1, the period, and the report's real squares.
 *
 *   <ReportCover report={findReport('term-2')!} legend={<Legend items={...} />} />
 *
 * By default the picture is `report.cover.rows`; pass `picture` to draw your own.
 */
export function ReportCover({ report, picture, legend }: { report: Report; picture?: ReactNode; legend?: ReactNode }) {
  const tone = coverTones[report.cover.tone];
  return (
    <header className={cn(tone.page, 'py-12 md:py-20 print:py-6')}>
      <Container className="grid gap-x-12 gap-y-10 lg:grid-cols-12 lg:grid-rows-[1fr_auto_auto_1fr]">
        <div className="lg:col-span-5 lg:row-start-2">
          <p className="type-body">
            {report.title}, {report.period}
          </p>
          <h1 className="type-page mt-4 max-w-[14ch]">{report.headline}</h1>
          <p className="type-lead mt-6 max-w-[40ch]">{report.summary}</p>
        </div>
        <div className="lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:row-span-4 lg:self-center">
          {picture ?? (
            <SquareGrid rows={report.cover.rows} fills={tone.fills} label={report.cover.label} land className="max-h-[70vh] print:max-h-[40vh]" />
          )}
        </div>
        {legend && <div className="-mt-2 lg:col-span-5 lg:row-start-3">{legend}</div>}
      </Container>
    </header>
  );
}
