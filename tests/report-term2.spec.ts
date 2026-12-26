import type { Page } from '@playwright/test';
import * as term1 from '../src/data/reports/term1';
import * as term2 from '../src/data/reports/term2';
import { dismissCookies, expect, readStep, test } from './helpers';

test.beforeEach(({ page }) => dismissCookies(page));

const sum = (values: number[]) => values.reduce((a, b) => a + b, 0);
const rows = term2.attendanceGrid;
const has = (row: string, from: number, to: number) => row.slice(from, to).includes('1');
const finishers = rows.slice(0, term2.finished);

test.describe('the Term 2 claims follow from the register', () => {
  test.skip(({ isMobile, viewport }) => isMobile || viewport!.width < 1000, 'no browser needed, so once is enough');

  test('visits, taster, leavers, finishers and showcase', () => {
    expect(term2.visits).toBe(130);
    expect(term2.hours).toBe(390);
    expect(term2.averageInClass).toBe(8);
    const main = (row: string) => row.slice(term2.tasterWeeks).split('1').length - 1;
    for (const row of finishers) {
      expect(main(row)).toBeGreaterThan(6);
      expect(row[term2.showcaseColumn]).toBe('1');
    }
    expect(finishers.filter((row) => main(row) >= 9)).toHaveLength(6);
    expect(rows.filter((row) => row[term2.showcaseColumn] === '1')).toHaveLength(term2.finished);
    expect(rows.filter((row) => has(row, 0, term2.tasterWeeks))).toHaveLength(14);
    expect(finishers.filter((row) => has(row, 0, term2.tasterWeeks))).toHaveLength(9);
    // Week six is column 6, 22 August
    expect(rows.filter((row) => !has(row, 6, 16))).toHaveLength(6);
    expect(rows.filter((row) => has(row, 6, 16))).toHaveLength(11);
    expect(term2.outcomes.map((o) => o.count)).toEqual([9, 4, 2, 1, 10]);
  });

  test('money, income and ratings', () => {
    expect(sum(term2.spending.map((s) => s.amount))).toBeCloseTo(1215.09, 2);
    expect((term2.spendingTotal / term2.hours).toFixed(2)).toBe('3.12');
    expect(Math.round(term2.spendingTotal / term2.finished)).toBe(122);
    expect(sum(term2.income.slice(0, 4).map((b) => b.count))).toBe(18);
    expect(term2.ratings.map((r) => r.term1)).toEqual(term1.ratings.map((r) => r.score));
  });
});

const stage = (page: Page) => page.locator('#attendance [data-stage]');
const squares = (page: Page) => stage(page).locator('[data-square]');
const lit = (page: Page) => squares(page).evaluateAll((els) => els.filter((el) => (el as SVGElement).style.opacity === '1').length);

test('scrolling picks out the taster, the leavers, the finishers and the showcase', async ({ page }) => {
  await page.goto('/reports/term-2');
  await expect(squares(page)).toHaveCount(term2.visits);
  const count = (pick: (row: string, r: number, c: number) => boolean) =>
    sum(rows.map((row, r) => [...row].filter((mark, c) => mark === '1' && pick(row, r, c)).length));
  const expected = [
    term2.visits,
    count((_row, _r, c) => c < term2.tasterWeeks),
    count((row) => !has(row, 6, 16)),
    count((_row, r) => r < term2.finished),
    term2.finished,
  ];
  for (const [i, n] of expected.entries()) {
    await readStep(page, i);
    expect(await lit(page), `step ${i}`).toBe(n);
  }
});

test('with reduced motion the whole grid and every text are there at once', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/reports/term-2');
  await expect(squares(page)).toHaveCount(term2.visits);
  expect(await lit(page)).toBe(term2.visits);
  await expect(page.locator('#attendance h3')).toHaveCount(5);
  for (const text of await page.locator('#attendance h3').all()) await expect(text).toBeVisible();
});

test('one row of squares for each lesson, one square for each rating', async ({ page }) => {
  await page.goto('/reports/term-2');
  const lessons = page.locator('#pace [data-units] li');
  await expect(lessons).toHaveCount(term2.lessonPace.length);
  await expect(page.locator('#pace [data-units] li .cut-square')).toHaveCount(term2.paceTotals.replies);
});

test('Term 1 comparisons are the corrected ones, and say so', async ({ page }) => {
  await page.goto('/reports/term-2');
  const main = page.locator('main');
  await expect(main).toContainText('Term 1 comparisons use corrected figures');
  await expect(main).toContainText('Term 1: 14 of 26 were women');
  await expect(main).not.toContainText('18.2');
  // The private course is named only in the sources
  await expect(page.locator('#fits')).not.toContainText('Coding Lab');
});
