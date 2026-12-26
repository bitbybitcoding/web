/** Figures for Term 2 (18 July to 31 October 2026). Counts only, never names. */
import { sessions } from '../attendance';

export const applicants = 26;
export const came = 17;
export const finished = 10;

/**
 * One row for each of the 17 who came, one column for each of the 16 Saturdays ('1' present).
 * The first ten rows finished. Columns add up to the Term 2 numbers in ../attendance.ts.
 * The first four Saturdays were the taster; column 15 (24 October) was the showcase.
 */
export const attendanceGrid = [
  '1.11111111111111', '11111111111.1111', '11.11111111.1111', '11..1.1.111.1111', '...1.111.111111.',
  '.....1.11111.111', '11.1111111..1.1.', '111..1.11.111.1.', '11.1.111.1..111.', '...1..1.11111.1.',
  '11..11.1..11....', '.....1..........', '....1...........', '1111............', '1.1.............',
  '1...............', '...1............',
];
export const tasterWeeks = 4;
export const showcaseColumn = 14;

/** Where the 26 applicants ended up. */
export const outcomes = [
  { label: 'Never came', count: 9 },
  { label: 'Came to the taster only', count: 4 },
  { label: 'Came to one main session', count: 2 },
  { label: 'Left after five main sessions', count: 1 },
  { label: 'Finished', count: 10 },
];

/** "How was the pace?" per lesson: replies saying fast or too fast, saying slow, and in all. */
export const lessonPace = [
  { lesson: 'Basics', fast: 1, slow: 0, replies: 7 },
  { lesson: 'Control flow', fast: 2, slow: 0, replies: 7 },
  { lesson: 'Loops', fast: 1, slow: 0, replies: 7 },
  { lesson: 'Application session', fast: 2, slow: 0, replies: 7 },
  { lesson: 'Data structures', fast: 2, slow: 0, replies: 7 },
  { lesson: 'Functions and scope', fast: 1, slow: 0, replies: 7 },
  { lesson: 'File I/O', fast: 4, slow: 0, replies: 7 },
  { lesson: 'Recursion', fast: 4, slow: 0, replies: 7 },
  { lesson: 'Searching', fast: 1, slow: 0, replies: 6 },
  { lesson: 'Sorting', fast: 1, slow: 0, replies: 6 },
  { lesson: 'OOP I', fast: 2, slow: 0, replies: 6 },
  { lesson: 'OOP II and data structures', fast: 1, slow: 0, replies: 6 },
  { lesson: 'Data representation', fast: 2, slow: 1, replies: 7 },
];
export const paceTotals = { right: 62, fast: 24, slow: 1, replies: 87 };

/** Ages of 23 applicants, youngest bin first. Most were 13 to 15; the average was 15 (17 in Term 1). */
export const ages = [
  { label: '12 and under', count: 5 }, { label: '13', count: 7 }, { label: '14', count: 3 }, { label: '15', count: 1 },
  { label: '16', count: 1 }, { label: '17', count: 0 }, { label: '18', count: 1 }, { label: '19', count: 3 },
  { label: '20', count: 2 },
];
export const averageAge = 15;

export const women = { term1: { count: 14, of: 26 }, term2: { count: 8, of: 26 } };
export const assistance = { term1: { count: 6, of: 26 }, term2: { count: 6, of: 26 } };
export const bursaries = { term1: 8, term2: 1 };

/** Average ratings out of 5, Term 1 against Term 2. `replies` where only some answered. */
export const ratings = [
  { label: 'Explanations', term1: 4.2, term2: 4.9, replies: undefined },
  { label: 'Confidence with a new problem', term1: 3.9, term2: 4.4, replies: undefined },
  { label: 'Easy to follow for first-time coders', term1: 3.7, term2: 4.7, replies: { term1: 12, term2: 3 } },
];

export const survey = { replies: 7, confident: 7, explore: 6, continue: 6, neverCoded: 3 };

/** Monthly household income of 25 applicants, lowest band first. The first four are at or below the median. */
export const income = [
  { label: '$4,000 or below', count: 6 },
  { label: '$4,001 to $6,500', count: 1 },
  { label: '$6,501 to $9,000', count: 6 },
  { label: '$9,001 to $12,446', count: 5 },
  { label: 'Above $12,446', count: 7 },
];

/** What applicants wanted to learn next, of 26. */
export const learnNext = [
  { label: 'AI prompt engineering', count: 16 },
  { label: 'Deep learning', count: 13 },
  { label: 'Robotics', count: 12 },
];

/** Students in class each Saturday, from the class registers. */
export const saturdays = sessions.filter((s) => s.group === 'term2');
export const visits = saturdays.reduce((sum, s) => sum + s.students, 0);
/** Classes ran for three hours. */
export const hours = visits * 3;
export const averageInClass = Math.round(visits / saturdays.length);

/** Out of the 7 who replied. */
export const surveyQuestions = [
  { label: 'Feel more confident in coding', count: survey.confident },
  { label: 'Found the time and place convenient', count: 7 },
  { label: 'Are more likely to explore coding further', count: survey.explore },
  { label: 'Want to keep learning with us', count: survey.continue },
  { label: 'Coded two or more hours a week outside class', count: 6 },
  { label: 'Had enough time for the Grand Challenge', count: 4 },
];

/** Term 1 figures are the corrected ones. Some people are on more than one scheme. */
export const schemes = [
  { label: 'On any scheme', term1: 10, term2: 6 },
  { label: 'On MOE financial assistance or a CHAS card', term1: assistance.term1.count, term2: assistance.term2.count },
  { label: 'On a school or higher education bursary', term1: bursaries.term1, term2: bursaries.term2 },
];

export const programmesCompared = [
  ['BbB Term 2', 'Young people, with no income test', '48', 'Free'],
  ['Code for Fun, secondary (IMDA and MOE)', 'Students, through their school', '10', 'No fee listed'],
  ['Code in the Community, Python', 'Ages 13 to 16 from disadvantaged backgrounds', '16', 'Free'],
  ['A private centre’s first Python course', 'Ages 13 to 18', '10', 'S$495 before GST'],
];

export const changes = [
  ['Nine of 26 applicants never came', 'Message every applicant within a week of applying and again before the first class', 'Share who come at least once'],
  ['Six of the seven who left were gone by week six', 'Contact any student who misses a class in the first six weeks', 'Students still coming after week six'],
  ['Only 8 of 26 applicants were women', 'Keep working with the partners whose referrals brought in more women', 'Share of applicants who are women'],
  ['Partner referrals did not bring in students on assistance schemes', 'Ask partners who work with lower-income families to refer students', 'Applicants on MOE assistance or a CHAS Blue card'],
  ['Our Reddit post was delayed and then removed. In Term 1, 11 of 15 replies said they found us there', 'Post early with a backup, and ask every applicant how they heard of us', 'Applicants by channel'],
  ['Only seven students gave feedback', 'Run the survey in class before the showcase, and ask students who leave one question', 'Replies out of students attending'],
  ['We measured confidence but not skill', 'Set the same short coding task in the first and last weeks', 'Change in score'],
  ['Three of seven wanted more project time', 'No change decided. Four said the time was just right', 'The same question next term'],
];

/** Term 2 spending in Singapore dollars. */
export const spending = [
  { label: 'Showcase food and drink', amount: 660.39 },
  { label: 'Prizes', amount: 241.62 },
  { label: 'Extension cords', amount: 154.5 },
  { label: 'T-shirts', amount: 147.99 },
  { label: 'Domain name', amount: 10.59 },
];
export const spendingTotal = 1215.09;
