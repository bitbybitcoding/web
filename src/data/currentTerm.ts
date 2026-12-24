/**
 * Single source of truth for the current term.
 *
 * Update this file when a term opens, fills up or a new one is announced.
 * It drives the announcement bar, the Apply page and the "Our Journey"
 * timeline on the Impact page.
 *
 *   registration: 'open'   → banner invites sign-ups, Apply page shows the registration form
 *   registration: 'full'   → banner says the term is full, Apply page shows the newsletter form
 *   registration: 'closed' → same as 'full', worded as "registration has closed"
 */

export type RegistrationStatus = 'open' | 'full' | 'closed';

export interface TermInfo {
  /** e.g. "Term 3" */
  name: string;
  /** Course taught this term */
  course: string;
  weeks: number;
  /** Shown in sentences, e.g. "started on 21 November" */
  startDate: string;
  /** Month + year for the timeline, e.g. "November 2026" */
  startMonth: string;
  registration: RegistrationStatus;
  /** Tally form ID for student registration (https://tally.so/r/<id>) */
  registrationFormId: string;
}

export const currentTerm: TermInfo = {
  name: 'Term 3',
  course: 'Python Beginner to Intermediate',
  weeks: 12,
  startDate: '21 November',
  startMonth: 'November 2026',
  registration: 'full',
  registrationFormId: 'pbQgXP',
};

/** The next term, if one has been announced. Set to null to hide it. */
export const nextTerm: { name: string; expected: string } | null = {
  name: 'Term 4',
  expected: 'April 2027',
};

/** Tally newsletter form (from the prod site), used when registration isn't open. */
export const newsletterFormId = 'EkPpQr';

export const isRegistrationOpen = currentTerm.registration === 'open';
