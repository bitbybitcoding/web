/**
 * The impact reports, newest first. Plain data only: the pages, the route check and the tests all read it.
 * To add a report: an entry here, a data file beside it, a page in src/pages/reports, a line in
 * src/pages/ReportPage.tsx, a title in src/lib/routeMeta.ts and a sitemap entry.
 */
import * as bootcamp from './bootcamp2026';
import * as term1 from './term1';
import * as term2 from './term2';
import { yearRow } from './year2026';

export type CoverTone = 'lime' | 'purple' | 'tint' | 'coral';

/**
 * The report's real squares, one string per row. '.' is empty space. C bootcamp, P Term 1,
 * K partner sessions, T Term 2, W Term 3, F a visit by someone who finished, V another visit,
 * o signed up and never came.
 */
export interface Cover {
  tone: CoverTone;
  rows: string[];
  /** What the squares show, in words. */
  label: string;
}

export interface Report {
  slug: string;
  /** Short name, for bars and links. */
  title: string;
  period: string;
  /** The finding, as a sentence. The page's h1. */
  headline: string;
  summary: string;
  figures: { value: number; suffix?: string; label: string }[];
  cover: Cover;
}

/** `count` of one mark, then `rest` of another, `perRow` to a row. */
function block(count: number, mark: string, rest: number, restMark: string, perRow: number) {
  const all = mark.repeat(count) + restMark.repeat(rest);
  return Array.from({ length: Math.ceil(all.length / perRow) }, (_, i) =>
    all.slice(i * perRow, (i + 1) * perRow).padEnd(perRow, '.'),
  );
}

export const reports: Report[] = [
  {
    slug: '2026',
    title: '2026 impact report',
    period: 'January to 20 December 2026',
    headline: 'Our first year came to 403 visits to class',
    summary: 'A bootcamp, two full terms, two partner sessions and the start of a third term, all free.',
    figures: [
      { value: 403, label: 'visits to class' },
      { value: 90, suffix: '+', label: 'people came at least once' },
      { value: 45, suffix: ' of 47', label: 'survey replies felt more confident' },
    ],
    cover: { tone: 'lime', rows: yearRow, label: 'The number 2026 built from 403 squares, one for each visit to class.' },
  },
  {
    slug: 'term-2',
    title: 'Term 2 impact report',
    period: '18 July to 31 October 2026',
    headline: 'Fewer people joined Term\u00a02, and ten of them finished',
    summary: 'Sixteen Saturdays of Python in Geylang, starting with a new four-week taster.',
    figures: [
      { value: term2.came, suffix: ` of ${term2.applicants}`, label: 'applicants came' },
      { value: term2.finished, label: 'finished the term' },
      { value: 130, label: 'visits to class' },
    ],
    cover: {
      tone: 'purple',
      rows: term2.attendanceGrid.map((row, i) => row.replace(/1/g, i < term2.finished ? 'F' : 'V')),
      label: 'A square for each of the 130 visits: a row for each of 17 students, a column for each of 16 Saturdays.',
    },
  },
  {
    slug: 'term-1',
    title: 'Term 1 impact report',
    period: '11 April to 27 June 2026',
    headline: '30 people came to our first full term of Python',
    summary: 'Twelve Saturdays in person, from the first line of code to a project built from scratch.',
    figures: [
      { value: term1.came, suffix: ` of ${term1.signedUp}`, label: 'who signed up came' },
      { value: term1.visits, label: 'visits recorded' },
      { value: term1.survey.confident, suffix: ` of ${term1.surveyReplies}`, label: 'replies felt more confident' },
    ],
    cover: {
      tone: 'tint',
      rows: block(term1.came, 'P', term1.signedUp - term1.came, 'o', 11),
      label: '33 squares for the people who signed up: 30 filled for those who came.',
    },
  },
  {
    slug: 'bootcamp-2026',
    title: 'Bootcamp report',
    period: '28 March 2026',
    headline: 'Twenty strangers came to find out what a variable is',
    summary: 'One free three-hour class in Aljunied, to test whether anyone wanted this.',
    figures: [
      { value: bootcamp.came, suffix: ` of ${bootcamp.signedUp}`, label: 'who signed up came' },
      { value: bootcamp.survey.neverCoded, label: 'had never written code' },
      { value: bootcamp.survey.confident, suffix: ` of ${bootcamp.surveyReplies}`, label: 'felt more confident' },
    ],
    cover: {
      tone: 'coral',
      rows: block(bootcamp.came, 'C', bootcamp.signedUp - bootcamp.came, 'o', 10),
      label: '29 squares for the people who signed up: 20 filled for those who came.',
    },
  },
];

export const findReport = (slug: string) => reports.find((r) => r.slug === slug.toLowerCase());
