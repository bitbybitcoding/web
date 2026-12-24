/**
 * Which term is running, and which term people can sign up for next.
 *
 * This is the only file to edit when a term changes. The announcement bar, the
 * Apply page, the home page, the Pathways page and the "Our Journey" timeline
 * on the Impact page all read from here.
 *
 *   currentTerm = the term being taught right now
 *   nextTerm    = the term after that, which people sign up for
 *
 * WHAT TO EDIT, STAGE BY STAGE
 *
 * 1. You know roughly when the next term is, but sign-ups aren't open yet
 *    Fill in nextTerm and set   registration: 'upcoming'
 *    The site says when the term is expected and offers the mailing list.
 *
 *    There are two different Tally forms, don't mix them up:
 *      interestFormId      "tell me more", for students and would-be tutors. The
 *                          announcement bar and the Apply page link to it.
 *      registrationFormId  the actual application, embedded on the Apply page.
 *
 *    Leave out weeks until the length of the term is confirmed. It is then not
 *    mentioned anywhere.
 *
 * 2. Sign-ups open
 *    In nextTerm set            registration: 'open'
 *    and                        registrationFormId: '<id>'
 *    The id is the last part of the Tally link: https://tally.so/r/YjOE8B → 'YjOE8B'.
 *    The Apply page now shows that form.
 *
 * 3. Sign-ups end
 *    In nextTerm set            registration: 'full'    (no places left)
 *    or                         registration: 'closed'  (deadline passed)
 *    The Apply page goes back to the mailing list.
 *
 * 4. The next term's first lesson happens
 *    Copy its details from nextTerm into currentTerm, and add weeks, startDate
 *    (the day and month of the first lesson, e.g. '21 November') and endDate
 *    (the last lesson, e.g. '13 March 2027').
 *    Then fill nextTerm in for the term after, or, if nothing is planned yet, write
 *                               export const nextTerm: NextTerm | null = null;
 *    Finally, open src/pages/ImpactPage.tsx and add the term that just ended to
 *    the `pastMilestones` list so that it stays on the timeline.
 *
 * Keep the quote marks and commas as they are. If something is misspelt or
 * missing, the build stops with an error that points to this file.
 */

export type RegistrationStatus = 'upcoming' | 'open' | 'full' | 'closed';

export interface CurrentTerm {
  /** e.g. 'Term 3' */
  name: string;
  /** Course taught this term */
  course: string;
  weeks: number;
  /** Day and month of the first lesson, e.g. '21 November' */
  startDate: string;
  /** Day, month and year of the last lesson, e.g. '13 March 2027' */
  endDate: string;
  /** Month and year of the first lesson, e.g. 'November 2026' */
  startMonth: string;
  /** Why nobody can join the running term any more */
  registration: 'full' | 'closed';
}

interface NextTermDetails {
  /** e.g. 'Term 4' */
  name: string;
  /** Course taught that term */
  course: string;
  /** Leave out until confirmed */
  weeks?: number;
  /** Tally form for people who want to hear more: https://tally.so/r/<id> */
  interestFormId?: string;
  /** Month and year it starts, e.g. 'April 2027' */
  startMonth: string;
}

/** An open term must have a sign-up form; at any other stage the form is optional. */
export type NextTerm = NextTermDetails &
  (
    | { registration: 'open'; registrationFormId: string }
    | { registration: Exclude<RegistrationStatus, 'open'>; registrationFormId?: string }
  );

export const currentTerm: CurrentTerm = {
  name: 'Term 3',
  course: 'Python Beginner to Intermediate',
  weeks: 16,
  startDate: '21 November',
  endDate: '13 March 2027',
  startMonth: 'November 2026',
  registration: 'full',
};

export const nextTerm: NextTerm | null = {
  name: 'Term 4',
  course: 'Python Beginner to Intermediate',
  startMonth: 'April 2027',
  registration: 'open',
  registrationFormId: 'YjOE8B',
  interestFormId: 'vX2x88',
};

/** Tally form for the mailing list (https://tally.so/r/EkPpQr) */
export const newsletterFormId = 'EkPpQr';

/* ---------- Nothing below this line needs editing. ---------- */

function acceptsSignUps(term: NextTerm | null): boolean {
  return term?.registration === 'open';
}

/** True while people can sign up for the next term. */
export const isRegistrationOpen = acceptsSignUps(nextTerm);
