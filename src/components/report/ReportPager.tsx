import { Link } from 'react-router-dom';
import { reports } from '../../data/reports';
import { coverTones } from './colors';
import { SquareGrid } from './SquareGrid';

/**
 * The end of every report: the newer and older reports, and one line on how to help.
 *
 *   <ReportPager slug="term-2" />
 */
export function ReportPager({ slug }: { slug: string }) {
  const at = reports.findIndex((r) => r.slug === slug);
  const links = [
    { kind: 'Newer report', report: reports[at - 1] },
    { kind: 'Older report', report: reports[at + 1] },
  ];
  return (
    <div>
      <nav aria-label="Other reports" className="grid gap-4 sm:grid-cols-2 sm:gap-6">
        {links.map(({ kind, report }) =>
          report ? (
            <Link key={report.slug} to={`/reports/${report.slug}`} className={`${coverTones[report.cover.tone].page} cut-b flex items-center gap-5 p-6`}>
              <SquareGrid rows={report.cover.rows} fills={coverTones[report.cover.tone].fills} className="!w-20 shrink-0 max-h-24" />
              <span>
                <span className="type-small block">{kind}</span>
                <span className="type-item block underline underline-offset-4">{report.title}</span>
              </span>
            </Link>
          ) : null,
        )}
      </nav>
      <p className="type-lead mt-12 max-w-[52ch]">
        Teach with us, refer a student, lend us a room or fund a term. Write to{' '}
        <a href="mailto:info@bbbcoding.org" className="link">
          info@bbbcoding.org
        </a>
        . Or see <Link to="/reports" className="link">all reports</Link>.
      </p>
    </div>
  );
}
