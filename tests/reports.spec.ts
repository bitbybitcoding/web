import type { Page } from '@playwright/test';
import { sessions, totalVisits, type ClassGroup } from '../src/data/attendance';
import * as bootcamp from '../src/data/reports/bootcamp2026';
import { reports } from '../src/data/reports';
import * as term1 from '../src/data/reports/term1';
import * as term2 from '../src/data/reports/term2';
import * as year from '../src/data/reports/year2026';
import { dismissCookies, expect, readStep, test } from './helpers';

test.beforeEach(({ page }) => dismissCookies(page));

const sum = <T>(items: T[], value: (item: T) => number) => items.reduce((total, item) => total + value(item), 0);
const count = (rows: string[], mark: string) => sum(rows, (row) => row.split(mark).length - 1);
const visits = (group: ClassGroup) => year.visitsIn(group);

test.describe('the data adds up', () => {
  test.skip(({ isMobile, viewport }) => isMobile || viewport!.width < 1000, 'no browser needed, so once is enough');

  test('one square for each visit, in the colour of its programme', () => {
    expect(totalVisits).toBe(403);
    const marks = { C: 'bootcamp', P: 'term1', K: 'partner', T: 'term2', W: 'term3' } as const;
    for (const [mark, group] of Object.entries(marks)) expect(count(year.yearRow, mark), group).toBe(visits(group));
    expect(count(year.yearBlock, 'T')).toBe(visits('term2'));
    expect(sum(year.programmes, (p) => p.visits)).toBe(totalVisits);
  });

  test('2026', () => {
    expect(sum(year.survey.groups, (g) => g.replies)).toBe(year.survey.replies);
    expect(year.survey.replies).toBe(47);
    expect(year.survey.questions.map((q) => q.count)).toEqual([45, 41, 41, 32]);
    expect(sum(year.income, (b) => b.count)).toBe(52);
    expect(sum(year.income.filter((b) => b.atOrBelowMedian), (b) => b.count)).toBe(40);
    expect(sum(year.ethnicity, (e) => e.count)).toBe(68);
    expect(year.ages.map((a) => sum(a.counts, (n) => n))).toEqual([33, 23, 38]);
    expect(year.dropOff.map((d) => d.never + d.stopped + d.stayed)).toEqual([33, 26, 38]);
    expect(year.signUps.reduce((a, b) => a + b)).toBe(127);
  });

  test('Term 2', () => {
    const columns = Array.from({ length: 16 }, (_, i) => term2.attendanceGrid.filter((row) => row[i] === '1').length);
    expect(columns).toEqual(sessions.filter((s) => s.group === 'term2').map((s) => s.students));
    expect(sum(columns, (n) => n)).toBe(130);
    expect(term2.attendanceGrid).toHaveLength(term2.came);
    expect(sum(term2.outcomes, (o) => o.count)).toBe(term2.applicants);
    expect(sum(term2.lessonPace, (l) => l.replies)).toBe(87);
    expect(sum(term2.lessonPace, (l) => l.fast)).toBe(term2.paceTotals.fast);
    expect(sum(term2.lessonPace, (l) => l.slow)).toBe(term2.paceTotals.slow);
    expect(sum(term2.lessonPace, (l) => l.replies - l.fast - l.slow)).toBe(term2.paceTotals.right);
    expect(sum(term2.ages, (a) => a.count)).toBe(23);
    expect(sum(term2.income, (b) => b.count)).toBe(25);
  });

  test('Term 1 and the bootcamp', () => {
    expect(visits('term1')).toBe(term1.visits);
    expect(sum(term1.ages, (a) => a.count)).toBe(term1.signedUp);
    expect(sum(term1.ages.slice(0, 5), (a) => a.count)).toBe(term1.eighteenOrYounger);
    expect(sum(term1.schools, (s) => s.count)).toBe(term1.signedUp);
    expect(sum(term1.income, (b) => b.count) + term1.incomeNotGiven).toBe(term1.preSurvey.replies);
    expect(sum(term1.hoursOutsideClass, (h) => h.count)).toBe(term1.surveyReplies);
    expect(visits('bootcamp')).toBe(bootcamp.came);
    expect(sum(bootcamp.pace, (p) => p.count)).toBe(bootcamp.surveyReplies);
    expect(sum(bootcamp.heardOfUs, (h) => h.count)).toBe(22);
    expect(sum(bootcamp.income, (b) => b.count)).toBe(18);
  });
});

test('the reports page and the impact page link to every report', async ({ page }) => {
  for (const path of ['/reports', '/impact']) {
    await page.goto(path);
    for (const report of reports) await expect(page.locator(`main a[href="/reports/${report.slug}"]`)).toHaveCount(1);
  }
});

test('every report has its finding as the heading', async ({ page }) => {
  for (const report of reports) {
    await page.goto(`/reports/${report.slug}`);
    await expect(page.locator('main h1')).toHaveText(report.headline);
  }
});

test('Impact looks current on a report, without claiming to be the page', async ({ page }) => {
  await page.goto('/reports/2026');
  const link = page.locator('nav a[href="/impact"]').first();
  await expect(link.locator('span')).toHaveClass(/here/);
  await expect(link).not.toHaveAttribute('aria-current');
});

test('an unknown report is not found and not indexed', async ({ page }) => {
  await page.goto('/reports/term-9');
  await expect(page.locator('main h1')).toHaveText('Page not found');
  await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', 'noindex');
});

test('a report address in another letter case shows the report, under its one title and address', async ({ page }) => {
  const report = reports.find((r) => r.slug === 'term-2')!;
  await page.goto('/reports/TERM-2');
  await expect(page.locator('main h1')).toHaveText(report.headline);
  await expect(page).toHaveTitle('Term 2 Impact Report | Bit by Bit Coding');
  await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', 'https://www.bbbcoding.org/reports/term-2');
  await expect(page.locator('meta[name=robots]')).toHaveCount(0);
});

test('nothing sticks out sideways on a 320px screen', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  for (const path of ['/reports', ...reports.map((r) => `/reports/${r.slug}`)]) {
    await page.goto(path);
    await expect(page.locator('main h1')).toHaveCount(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), path).toBeLessThanOrEqual(0);
  }
});

const stage = (page: Page) => page.locator('[data-stage]');
const moving = (page: Page) => stage(page).locator('[data-square]');
const dimmed = (page: Page) => moving(page).evaluateAll((els) => els.filter((el) => (el as SVGElement).style.opacity !== '1').length);

test('scrolling re-sorts the squares from 2026 into classes, then picks out each programme', async ({ page }) => {
  await page.goto('/reports/2026');
  await expect(moving(page)).toHaveCount(totalVisits);
  await expect(stage(page)).toHaveAttribute('data-step', '0');
  const places = () => moving(page).evaluateAll((els) => els.map((el) => (el as SVGElement).style.transform));

  await readStep(page, 0);
  const digits = await places();
  await readStep(page, 1);
  const chart = await places();
  expect(chart.filter((place, i) => place !== digits[i]).length).toBeGreaterThan(totalVisits * 0.9);
  expect(new Set(chart).size, 'no two squares share a place').toBe(totalVisits);
  expect(await dimmed(page)).toBe(0);

  // The text is below the stage, not behind it
  if (page.viewportSize()!.width < 1024) {
    const stageBox = (await stage(page).boundingBox())!;
    const textBox = (await page.locator('[data-step-text="1"]').boundingBox())!;
    expect(textBox.y).toBeGreaterThanOrEqual(stageBox.y + stageBox.height);
  }

  const groups: ClassGroup[] = ['bootcamp', 'term1', 'partner', 'term2', 'term3'];
  for (const [i, group] of groups.entries()) {
    await readStep(page, i + 2);
    expect(await dimmed(page), group).toBe(totalVisits - visits(group));
    expect(await places()).toEqual(chart);
  }
});

/** The complete chart, every text, and no scrolling effect. */
async function expectFinished(page: Page) {
  await expect(stage(page)).toHaveAttribute('data-step', '1');
  await expect(moving(page)).toHaveCount(totalVisits);
  expect(await dimmed(page)).toBe(0);
  await expect(page.locator('#visits h3')).toHaveCount(7);
  for (const text of await page.locator('#visits h3').all()) await expect(text).toBeVisible();
  await expect(page.locator('[data-units] > .invisible')).toHaveCount(0);
  await expect(page.locator('[data-bar].scale-x-0')).toHaveCount(0);
  await expect(page.locator('[data-counting]')).toHaveCount(0);
}

for (const [name, setUp] of [
  ['reduced motion', (page: Page) => page.emulateMedia({ reducedMotion: 'reduce' })],
  ['no IntersectionObserver', (page: Page) => page.addInitScript(() => Reflect.deleteProperty(window, 'IntersectionObserver'))],
] as const) {
  test(`${name}: the report is complete from the start`, async ({ page }) => {
    await setUp(page);
    await page.goto('/reports/2026');
    await expectFinished(page);
  });
}

test('a printout has the complete chart and all the texts', async ({ page }) => {
  await page.goto('/reports/2026');
  await expect(moving(page)).toHaveCount(totalVisits);
  await page.emulateMedia({ media: 'print' });
  await expect(stage(page)).toBeHidden();
  // The still copy that only print shows
  const chart = page.locator('#visits svg[role=img]').filter({ visible: true });
  await expect(chart).toHaveCount(1);
  await expect(chart.locator('[data-square]')).toHaveCount(totalVisits);
  for (const text of await page.locator('#visits h3').all()) await expect(text).toBeVisible();
  await expect(page.locator('[data-units] > *').filter({ visible: false })).toHaveCount(0);
  expect(await page.locator('[data-bar]').evaluateAll((els) => els.every((el) => el.getBoundingClientRect().width > 0))).toBe(true);
  await expect(page.locator('[data-report-bar]')).toBeHidden();
});

test('the contents list works from the keyboard and follows the reader', async ({ page }) => {
  await page.goto('/reports/2026');
  const button = page.getByRole('button', { name: 'Contents' });
  const list = page.getByRole('navigation', { name: 'Contents' });
  await expect(list).toBeHidden();

  await button.focus();
  await page.keyboard.press('Enter');
  await expect(list).toBeVisible();
  await expect(button).toHaveAttribute('aria-expanded', 'true');
  for (const link of await list.getByRole('link').all()) {
    await expect(page.locator((await link.getAttribute('href'))!)).toHaveCount(1);
  }
  await page.keyboard.press('Tab');
  await expect(list.getByRole('link').first()).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(list).toBeHidden();
  await expect(button).toBeFocused();

  await button.click();
  await list.getByRole('link', { name: 'Household income' }).click();
  await expect(list).toBeHidden();
  const bar = page.locator('[data-report-bar]');
  await expect(bar).toContainText('Household income');
  await expect(bar.locator('[data-filled]')).toHaveCount(7);
  // The chapter's title is clear of both bars
  await expect
    .poll(async () => (await page.locator('#income h2').boundingBox())!.y - (await bar.boundingBox())!.y)
    .toBeGreaterThan(56);
});

test('the letters open in full', async ({ page }) => {
  await page.goto('/reports/2026');
  const letters = page.locator('#letters details');
  await expect(letters).toHaveCount(2);
  for (const letter of await letters.all()) await letter.locator('summary').click();
  await expect(letters.nth(1)).toContainText('far more enduring skill');
});
