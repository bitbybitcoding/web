import type { Page } from '@playwright/test';
import * as bootcamp from '../src/data/reports/bootcamp2026';
import * as term1 from '../src/data/reports/term1';
import { dismissCookies, expect, readStep, test } from './helpers';

test.beforeEach(({ page }) => dismissCookies(page));

const stage = (page: Page) => page.locator('[data-stage]');
const squares = (page: Page) => stage(page).locator('[data-square]');
const shown = (page: Page) => squares(page).evaluateAll((els) => els.filter((el) => (el as SVGElement).style.opacity !== '0').length);

const cases = [
  {
    slug: 'term-1',
    total: term1.signedUp,
    steps: 6,
    final: 2,
    // Squares on view at each step
    visible: [33, 33, 33, 33, 33, 33],
  },
  {
    slug: 'bootcamp-2026',
    total: bootcamp.signedUp,
    steps: 5,
    final: 3,
    visible: [29, 29, bootcamp.came, bootcamp.came, bootcamp.came],
  },
];

for (const report of cases) {
  test(`${report.slug}: the squares regroup as the reader scrolls`, async ({ page }) => {
    await page.goto(`/reports/${report.slug}`);
    await expect(squares(page)).toHaveCount(report.total);
    const places: string[] = [];
    for (let i = 0; i < report.steps; i++) {
      await readStep(page, i);
      expect(await shown(page), `step ${i}`).toBe(report.visible[i]);
      places.push(await squares(page).evaluateAll((els) => els.map((el) => (el as SVGElement).style.transform).join()));
      const texts = stage(page).locator('svg text');
      expect(await texts.count()).toBeGreaterThan(1);
    }
    expect(new Set(places).size, 'every step is a different arrangement').toBe(report.steps);
  });

  test(`${report.slug}: every chapter in the contents exists, and the page is complete without motion`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(`/reports/${report.slug}`);
    await expect(stage(page)).toHaveAttribute('data-step', String(report.final));
    await expect(page.locator('#sorted h3')).toHaveCount(report.steps);
    await expect(page.locator('[data-units] > .invisible')).toHaveCount(0);
    await expect(page.locator('[data-bar].scale-x-0')).toHaveCount(0);
    for (const link of await page.locator('nav[aria-label="Contents"] a').all()) {
      await expect(page.locator((await link.getAttribute('href'))!)).toHaveCount(1);
    }
  });
}

test('the Term 1 report says what was corrected and gets the figures right', async ({ page }) => {
  await page.goto('/reports/term-1');
  await expect(page.locator('#corrected h2')).toHaveText('Corrected since this report was first written');
  await expect(page.locator('#attendance li')).toHaveCount(11);
  await expect(page.locator('#who')).toContainText(`${term1.preSurvey.womenAndGirls} of ${term1.preSurvey.replies}`);
  await expect(page.locator('main')).not.toContainText('completed the full term');
});
