/**
 * Figures for the 2026 impact report (counted to 20 December 2026). Counts only, never names.
 * Attendance by class comes from ../attendance.ts.
 */
import { sessions, type ClassGroup } from '../attendance';

/** Visits in one group, from the class registers. */
export const visitsIn = (group: ClassGroup) =>
  sessions.filter((s) => s.group === group).reduce((sum, s) => sum + s.students, 0);

/**
 * The cover: 403 squares spelling 2026, each digit 10 wide and 13 tall.
 * C bootcamp, P Term 1, K partner sessions, T Term 2, W Term 3, '.' empty.
 */
export const yearDigits: string[][] = [
  [
    '.CCCCCCCC.', 'CCCCCCCCCC', 'CCPPPPPPPP', '.......PPP', '.......PPP', 'PPPPPPPPPP', 'PPPPPPPPPP',
    'PPPPPPPPPP', 'PPP.......', 'PPP.......', 'PPPPPPPPPP', 'PPPPPPPPPP', 'PPPPPPPPPP',
  ],
  [
    '.PPPPPPPP.', 'PPPPPPPPPP', 'PPPPPPPPPP', 'PPP....PPP', 'PPP....PPP', 'PPP....PPP', 'PPP....PPP',
    'PPP....PPP', 'PPP....PPP', 'PPP....PPP', 'PPPPPPPPPP', 'PPPPPPPPPP', '.PKKKKKKT.',
  ],
  [
    '.TTTTTTTT.', 'TTTTTTTTTT', 'TTTTTTTTTT', '.......TTT', '.......TTT', 'TTTTTTTTTT', 'TTTTTTTTTT',
    'TTTTTTTTTT', 'TTT.......', 'TTT.......', 'TTTTTTTTTT', 'TTTTTTTTTT', 'TTTTTTTTTT',
  ],
  [
    '.TTTTTTTTT', 'TTTTTTTTTT', 'TTTTTTTTTT', 'WWW.......', 'WWW.......', 'WWWWWWWWWW', 'WWWWWWWWWW',
    'WWWWWWWWWW', 'WWW....WWW', 'WWW....WWW', 'WWWWWWWWWW', 'WWWWWWWWWW', '.WWWWWWWW.',
  ],
];

/** The four digits side by side, one string per row, for covers and miniatures. */
export const yearRow = yearDigits[0].map((_, row) => yearDigits.map((d) => d[row]).join('..'));

/** The four digits two by two, for narrow screens. */
export const yearBlock = [
  ...yearDigits[0].map((row, i) => `${row}..${yearDigits[1][i]}`),
  '',
  '',
  ...yearDigits[2].map((row, i) => `${row}..${yearDigits[3][i]}`),
];

export const headline = [
  { value: 127, label: 'sign-ups for our bootcamp and three terms' },
  { value: 90, suffix: '+', label: 'people came to at least one class' },
  { value: 1200, label: 'hours in class, added up across everyone' },
  { value: 45, suffix: ' of 47', label: 'survey replies said they felt more confident' },
];

/** Partner sessions are shown together, so no row stands for a very small group. */
export const programmes = [
  { name: 'Bootcamp', dates: '28 March', where: 'CSM Academy, Aljunied', signedUp: '29', came: '20', visits: 20 },
  { name: 'Term 1', dates: '11 April to 27 June', where: '*SCAPE and WeWork Funan', signedUp: '33', came: '30', visits: 171 },
  { name: 'Partner sessions', dates: 'July and September', where: 'With Club Rainbow (Singapore), and in Boon Lay with MSF’s ComLink+ office', signedUp: 'Not shown', came: 'Not shown', visits: 6 },
  { name: 'Term 2', dates: '18 July to 31 October', where: 'Ismaili CIVIC, Geylang', signedUp: '26', came: '17', visits: 130 },
  { name: 'Term 3 so far', dates: 'From 21 November', where: 'Serangoon and Buona Vista', signedUp: '39', came: '29', visits: 76 },
];

/** Sign-ups for the bootcamp and Terms 1 to 3. One Term 3 form was sent twice, so 38 people are described. */
export const signUps = [29, 33, 26, 39];

export const women = [
  { term: 'Term 1', count: 14, of: 26, source: 'survey before class' },
  { term: 'Term 2', count: 8, of: 26, source: 'sign-up form' },
  { term: 'Term 3', count: 21, of: 38, source: 'sign-up form' },
];

export const ageLabels = ['12 and under', '13', '14', '15', '16', '17', '18', '19', '20', '21 and over'];

/** Counts in the order of ageLabels. Term 2 leaves out two adults who did not take part and one likely typing error. */
export const ages = [
  { term: 'Term 1', counts: [0, 0, 4, 2, 6, 5, 9, 2, 2, 3], average: 17 },
  { term: 'Term 2', counts: [5, 7, 3, 1, 1, 0, 1, 3, 2, 0], average: 15 },
  { term: 'Term 3', counts: [1, 2, 3, 6, 7, 3, 5, 2, 4, 5], average: 17 },
];

export const newToCoding = [
  { term: 'Term 2', count: 15, of: 26 },
  { term: 'Term 3', count: 30, of: 38 },
];

export const ethnicity = [
  { label: 'Chinese', count: 50 },
  { label: 'Indian', count: 12 },
  { label: 'Malay', count: 2 },
  { label: 'Other', count: 4 },
];

/** Monthly household income of 52 applicants, Terms 1 to 3. The first four bands are at or below the median. */
export const income = [
  { label: '$4,000 or below', count: 13, atOrBelowMedian: true },
  { label: '$4,001 to $6,500', count: 5, atOrBelowMedian: true },
  { label: '$6,501 to $9,000', count: 13, atOrBelowMedian: true },
  { label: '$9,001 to $12,446', count: 9, atOrBelowMedian: true },
  { label: 'Above $12,446', count: 12, atOrBelowMedian: false },
];

export const schemes = [
  { label: 'People who filled in the form', term1: 26, term2: 26, term3: 16 },
  { label: 'On any scheme', term1: 10, term2: 6, term3: 5 },
  { label: 'On MOE financial assistance or a CHAS card', term1: 6, term2: 6, term3: 4 },
  { label: 'On a school or higher education bursary', term1: 8, term2: 1, term3: 1 },
];

/**
 * Totals over the four surveys. The answers are not split by group, so no number here stands for one or
 * two children at a partner session.
 */
export const survey = {
  groups: [
    { group: 'Bootcamp', replies: 20 },
    { group: 'Term 1', replies: 15 },
    { group: 'Club Rainbow', replies: 5 },
    { group: 'Term 2', replies: 7 },
  ],
  replies: 47,
  questions: [
    { label: 'Felt more confident', count: 45 },
    { label: 'More likely to explore coding', count: 41 },
    { label: 'Want to keep learning with us', count: 41 },
    { label: 'Had never coded before', count: 32 },
  ],
};

/** Each row is everyone who signed up for a term. Registers differ, so rows cannot be ranked. */
export const dropOff = [
  { term: 'Term 1', never: 3, stopped: 12, stayed: 18, stoppedLabel: 'stopped by week seven', stayedLabel: 'came in one of the last four recorded weeks', group: 'term1' as const },
  { term: 'Term 2', never: 9, stopped: 7, stayed: 10, stoppedLabel: 'left before the end', stayedLabel: 'finished', group: 'term2' as const },
  { term: 'Term 3 so far', never: 9, stopped: 12, stayed: 17, stoppedLabel: 'not seen at the last two classes', stayedLabel: 'came to one of the last two classes', group: 'term3' as const },
];

export const partners = [
  'BAGUS Together', 'Singapore Government Partnerships Office', '*SCAPE', 'SCOGA', 'Club Rainbow', 'Ismaili CIVIC',
  'Hub with a Heart @ Serangoon', 'Buona Vista Zone D RN', 'MSF ComLink+', 'WeWork', 'CSM Academy International', 'Dibs',
  'Stick ’Em', 'Educado SDC', 'Soristic', 'SG Social Support', 'The Changemakers Guild', 'Victoria Junior College',
  'NVPC', 'Temasek Foundation', 'Tote Board', 'MCCY', 'People’s Association',
];

export const plan = [
  ['One in three Term 2 applicants never came to a class', 'Message every applicant within a week of signing up, and again before the first class', 'Share of applicants who come at least once'],
  ['Most people who leave do so in the first half of a term', 'Have a tutor contact anyone who misses two classes in a row', 'Share still coming after week six'],
  ['41 of 47 want to continue, but there is no next course', 'Open C++ and machine learning branches in May, as a next step for people who finish Python', 'Finishers who start the next course'],
  ['Partner sessions reached few students, and some were bored', 'Plan with staff whom families know, and start with a game or a build', 'Students referred who come back for a second class'],
  ['We have reached two Malay students in three terms', 'Work with community organisations such as Yayasan MENDAKI, and with neighbourhood schools', 'Applicants by ethnicity, each term'],
  ['We measured how confident people feel, not what they can do', 'Set the same short coding task in the first and last weeks', 'Change in score'],
  ['Seven people answered the Term 2 survey, and registers changed every term', 'Run the survey in class, ask leavers one question, and use one register for every site', 'Replies as a share of students attending'],
];

export const quotes = [
  { text: 'Somehow, I had this preconceived opinion that coding is something only people ‘good at tech’ can master', by: 'Term 1 student' },
  { text: 'I used to only be able to print and now i can print but better.', by: 'Term 2 student' },
  { text: 'before bit by bit i didnt know about any python functions i only knew print()', by: 'Term 1 student' },
  { text: 'encouraging tchers and they all around my age so they are all relatable to HAHA', by: 'Term 2 student' },
  { text: 'I can now better understand the code I am writing (or generating through AI)', by: 'Term 1 student' },
  { text: 'Sometimes the instructor would explain in a difficult manner or move too quickly', by: 'Term 1 student' },
  { text: 'Lack motivation and feels boring sometimes', by: 'Partner session student' },
];
