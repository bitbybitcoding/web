import { lazy, type ComponentType } from 'react';
import { useParams } from 'react-router-dom';
import { findReport } from '../data/reports';
import { NotFoundPage } from './NotFoundPage';

/** The page of each report in src/data/reports, loaded when first opened. */
const pages: Record<string, ComponentType> = {
  '2026': lazy(() => import('./reports/Year2026Report').then((m) => ({ default: m.Year2026Report }))),
  'term-2': lazy(() => import('./reports/Term2Report').then((m) => ({ default: m.Term2Report }))),
  'term-1': lazy(() => import('./reports/Term1Report').then((m) => ({ default: m.Term1Report }))),
  'bootcamp-2026': lazy(() => import('./reports/Bootcamp2026Report').then((m) => ({ default: m.Bootcamp2026Report }))),
};

export function ReportPage() {
  const { slug = '' } = useParams();
  const report = findReport(slug);
  if (!report) return <NotFoundPage />;
  const Page = pages[report.slug];
  return <Page key={report.slug} />;
}
