/**
 * Students in class at each session in 2026, from the class registers.
 * Totals match the 2026 impact report: 403 visits by 20 December.
 * There is no register for the last class of Term 1.
 *
 * To add a class, put a new line at the end. The home page picture grows by itself.
 * Counts only: never put names or anything else that points to one student here, and
 * join sessions together if only one or two students came.
 */

export type ClassGroup = 'bootcamp' | 'term1' | 'partner' | 'term2' | 'term3';

export interface ClassSession {
  date: string;
  group: ClassGroup;
  students: number;
}

export const groupNames: Record<ClassGroup, string> = {
  bootcamp: 'Bootcamp',
  term1: 'Term 1',
  partner: 'Partner sessions',
  term2: 'Term 2',
  term3: 'Term 3',
};

const weekly = (group: ClassGroup, rows: [string, number][]): ClassSession[] =>
  rows.map(([date, students]) => ({ date, group, students }));

export const sessions: ClassSession[] = [
  ...weekly('bootcamp', [['28 March', 20]]),
  ...weekly('term1', [
    ['11 April', 20], ['18 April', 26], ['25 April', 18], ['2 May', 19], ['9 May', 14], ['16 May', 16],
    ['23 May', 13], ['30 May', 11], ['6 June', 15], ['13 June', 8], ['20 June', 11],
  ]),
  // Two sessions, counted together so that no column stands for a single student
  ...weekly('partner', [['July and September', 6]]),
  ...weekly('term2', [
    ['18 July', 11], ['25 July', 8], ['1 August', 5], ['8 August', 9], ['15 August', 7], ['22 August', 10],
    ['29 August', 8], ['5 September', 9], ['12 September', 8], ['19 September', 9], ['26 September', 9], ['3 October', 6], ['10 October', 9],
    ['17 October', 7], ['24 October', 10], ['31 October', 5],
  ]),
  ...weekly('term3', [
    ['21 November', 22], ['28 November', 17], ['5 December', 12], ['12 December', 14], ['19 December', 11],
  ]),
];

export const totalVisits = sessions.reduce((sum, s) => sum + s.students, 0);
export const countedTo = '20 December 2026';
