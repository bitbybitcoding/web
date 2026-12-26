/**
 * Figures for Term 1 (11 April to 27 June 2026, in person at *SCAPE and WeWork Funan).
 * These are the corrected figures published in the 2026 report. Counts only, never names.
 */

export const signedUp = 33;
export const came = 30;
export const visits = 171;
export const surveyReplies = 15;

/** The survey before class, one duplicate removed. */
export const preSurvey = { replies: 26, womenAndGirls: 14, onAScheme: 10, assistance: 6, bursary: 8 };

/** Household income of the 11 of 26 who gave it; the other 15 did not. */
export const income = [
  { label: '$4,000 or below', count: 3 },
  { label: '$4,001 to $6,500', count: 4 },
  { label: '$9,001 to $12,446', count: 2 },
  { label: 'Above $12,446', count: 2 },
];
export const incomeNotGiven = 15;

export const ages = [
  { label: '14', count: 4 }, { label: '15', count: 2 }, { label: '16', count: 6 }, { label: '17', count: 5 },
  { label: '18', count: 9 }, { label: '19', count: 2 }, { label: '20', count: 2 }, { label: '21 and over', count: 3 },
];
export const eighteenOrYounger = 26;
export const averageAge = 17;

export const schools = [
  { label: 'Junior college', count: 13 },
  { label: 'Polytechnic', count: 7 },
  { label: 'Secondary school', count: 6 },
  { label: 'Other', count: 7 },
];

/** Of the 15 who answered the end survey. */
export const survey = {
  neverCoded: 12,
  confident: 15,
  explore: 14,
  continue: 13,
  challengesValuable: 11,
  extraPracticeValuable: 12,
  timeJustRight: 9,
  timeTooLittle: 6,
  requirementsClear: 13,
};

export const ratings = [
  { label: 'Explanations', score: 4.2 },
  { label: 'Confidence with a new problem', score: 3.9 },
  { label: 'Easy to follow for first-time coders (12 replies)', score: 3.7 },
];

/** Lessons most often named as needing to be clearer. */
export const clearerPlease = [
  { label: 'File input and output', count: 6 },
  { label: 'Searching and sorting', count: 5 },
  { label: 'Object-oriented programming', count: 4 },
];

export const practiceBarriers = [
  { label: 'No time', count: 10 },
  { label: 'Questions too tough', count: 6 },
];

export const hoursOutsideClass = [
  { label: 'Under 2 hours', count: 8 },
  { label: '2 to 4 hours', count: 4 },
  { label: '5 to 10 hours', count: 2 },
  { label: 'Class only', count: 1 },
];

/** More than one answer allowed. */
export const heardOfUs = [
  { label: 'Reddit', count: 11 },
  { label: 'Word of mouth', count: 4 },
  { label: 'Other', count: 2 },
];

/** How much of the weekly practice each of the 15 attempted. */
export const practiceAttempted = [
  { label: 'Some questions, every week', count: 8 },
  { label: 'Some questions, some weeks', count: 6 },
  { label: 'All or most, every week', count: 1 },
];

/** Of the 15: would have liked PDF notes beside the demo notebooks. */
export const wantedPdfNotes = 7;
