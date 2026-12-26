import { Link } from 'react-router-dom';
import { coverTones } from '../components/report/colors';
import { ReportTile } from '../components/report/ReportTile';
import { SquareGrid } from '../components/report/SquareGrid';
import { Container, PageHeader } from '../components/ui';
import { reports } from '../data/reports';
import { cn } from '../lib/utils';

export function ReportsPage() {
  const [latest, ...earlier] = reports;
  const tone = coverTones[latest.cover.tone];

  return (
    <div className="flex flex-col">
      <PageHeader
        title="Impact reports"
        lead="What each term and year achieved, what went wrong, and how we counted. Every square is one student in one class, or one person."
      />
      <Container className="w-full pb-16 md:pb-24">
        <Link to={`/reports/${latest.slug}`} className={cn(tone.page, 'cut-b block p-6 sm:p-10')}>
          <SquareGrid rows={latest.cover.rows} fills={tone.fills} label={latest.cover.label} />
          <span className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-end">
            <span className="block lg:col-span-7">
              <span className="type-body block">{latest.period}</span>
              <span className="type-section mt-2 block underline decoration-2 underline-offset-[0.15em]">{latest.title}</span>
              <span className="type-lead mt-3 block max-w-[44ch]">{latest.headline}. {latest.summary}</span>
            </span>
            <span className="flex flex-col gap-1.5 border-t border-ink-black/30 pt-4 lg:col-span-4 lg:col-start-9">
              {latest.figures.map((f) => (
                <span key={f.label} className="type-body">
                  <strong>
                    {f.value.toLocaleString('en-US')}
                    {f.suffix}
                  </strong>{' '}
                  {f.label}
                </span>
              ))}
            </span>
          </span>
        </Link>

        <h2 className="type-section mt-16 md:mt-24">Term by term</h2>
        <ul className="mt-8 grid gap-12 md:grid-cols-3 md:gap-8">
          {earlier.map((report) => (
            <li key={report.slug}>
              <ReportTile report={report} />
            </li>
          ))}
        </ul>
      </Container>
    </div>
  );
}
