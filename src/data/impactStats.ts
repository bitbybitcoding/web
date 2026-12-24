/**
 * Impact figures from the 2026 impact report. Counts, with who was asked: the groups are too
 * small for percentages. Update here when new data comes in.
 */

export interface Figure {
  value: number;
  /** Text after the number, such as '+' */
  suffix?: string;
  label: string;
}

export const headlineFigures: Figure[] = [
  { value: 127, label: 'sign-ups for the bootcamp and three terms' },
  { value: 90, suffix: '+', label: 'people came to at least one class' },
  { value: 1200, label: 'hours in class, added up across everyone' },
  { value: 45, suffix: ' of 47', label: 'survey replies said they felt more confident' },
];

export interface Count {
  count: number;
  of: number;
  label: string;
}

export const confidentCount: Count = { count: 45, of: 47, label: 'Felt more confident' };
export const continueCount: Count = { count: 41, of: 47, label: 'Want to keep learning with us' };

/** Who answered, so readers can judge what the two survey counts are worth. */
export const surveyNote =
  'From 47 survey replies: bootcamp 20, Term 1 15, Club Rainbow 5, Term 2 7. Most replies come from people who stayed. Confidence is self-reported, and we did not test skill.';

export const signUpCounts: Count[] = [
  { count: 30, of: 38, label: 'Term 3 sign-ups who had never programmed' },
  { count: 21, of: 38, label: 'Term 3 sign-ups who are girls or women' },
];

export const incomeCount = { count: 40, of: 52 };
export const incomeNote =
  "40 of 52 applicants who told us their household income were at or below Singapore's median.";
export const incomeSource = 'Median household income: $12,446 a month (2025). From our 2026 impact report.';
