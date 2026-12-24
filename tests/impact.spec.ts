import type { Page } from '@playwright/test';
import { confidentCount, continueCount, headlineFigures, incomeCount, signUpCounts } from '../src/data/impactStats';
import { dismissCookies, expect, test } from './helpers';

test.beforeEach(({ page }) => dismissCookies(page));

const finals = headlineFigures.map((f) => `${f.value.toLocaleString('en-US')}${f.suffix ?? ''}`);
const groups = [confidentCount, continueCount, ...signUpCounts, incomeCount];
const total = groups.reduce((sum, g) => sum + g.of, 0);

const figures = (page: Page) => page.locator('main dl dd');
const squares = (page: Page) => page.locator('[data-squares] > span');

/** What is drawn: the running number while counting, then the figure itself. */
const shown = (page: Page) =>
  figures(page).evaluateAll((dds) => dds.map((dd) => (dd.querySelector('[data-counting]') ?? dd).textContent));

/** What a screen reader is given. */
const spoken = (page: Page) =>
  figures(page).evaluateAll((dds) =>
    dds.map((dd) => {
      const copy = dd.cloneNode(true) as Element;
      copy.querySelectorAll('[aria-hidden]').forEach((el) => el.remove());
      return copy.textContent;
    }),
  );

const boxes = (page: Page) =>
  page.locator('main dl, main dl dd, main dl dt').evaluateAll((els) =>
    els.map((el) => {
      const r = el.getBoundingClientRect();
      return [r.x, r.y + window.scrollY, r.width, r.height].map(Math.round).join(' ');
    }),
  );

/** A screen too short to show the figures or the squares, with the clock stopped. */
async function openShort(page: Page) {
  await page.setViewportSize({ width: page.viewportSize()!.width, height: 200 });
  await page.clock.install({ time: 0 });
  await page.goto('/impact');
  await expect(figures(page)).toHaveCount(headlineFigures.length);
  await page.evaluate(() => document.fonts.ready);
  await page.clock.pauseAt(60_000);
}

test('headline figures wait to be seen, then count up to the exact figure without moving anything', async ({ page }) => {
  await openShort(page);
  await page.clock.runFor(3000);
  expect(await shown(page)).toEqual(headlineFigures.map((f) => `0${f.suffix ?? ''}`));
  expect(await spoken(page)).toEqual(finals);
  const before = await boxes(page);

  // All four fit this screen once the row is at the top of it, on desktop; a phone takes two goes
  await page.setViewportSize({ width: page.viewportSize()!.width, height: 600 });
  await page.locator('main dl').evaluate((el) => el.scrollIntoView({ block: 'center' }));

  const targets = headlineFigures.map((f) => f.value);
  const seen: string[][] = [];
  await expect
    .poll(async () => {
      await page.clock.runFor(100);
      seen.push((await shown(page)) as string[]);
      expect(await boxes(page)).toEqual(before);
      expect(await spoken(page)).toEqual(finals);
      return seen.at(-1);
    }, { intervals: [50], timeout: 20_000 })
    .toEqual(finals);

  for (const [i, target] of targets.entries()) {
    const numbers = seen.map((row) => Number(row[i].replace(headlineFigures[i].suffix ?? '', '').replace(/,/g, '')));
    expect(numbers.some((n) => n > 0 && n < target), `figure ${i} was seen part way`).toBe(true);
    expect(Math.max(...numbers)).toBe(target);
    expect(numbers).toEqual([...numbers].sort((a, b) => a - b));
  }
});

test('squares stay hidden until their group is scrolled to, then all land', async ({ page }) => {
  await page.setViewportSize({ width: page.viewportSize()!.width, height: 300 });
  await page.goto('/impact');
  const all = page.locator('[data-squares]');
  await expect(all).toHaveCount(groups.length);
  await expect(squares(page)).toHaveCount(total);
  await expect(squares(page).filter({ visible: true })).toHaveCount(0);

  for (const [i, group] of groups.entries()) {
    const own = all.nth(i).locator('span');
    await expect(own).toHaveCount(group.of);
    await expect(all.nth(i).locator('span.bg-primary')).toHaveCount(group.count);
    await all.nth(i).evaluate((el) => el.scrollIntoView({ block: 'center' }));
    await expect(own.filter({ visible: true })).toHaveCount(group.of);
    // The last square has landed within the group's time
    const ends = await own.evaluateAll((els) =>
      els.map((el) => {
        const style = getComputedStyle(el);
        return parseFloat(style.animationDelay) + parseFloat(style.animationDuration);
      }),
    );
    expect(Math.max(...ends)).toBeLessThanOrEqual(1.2);
    await expect.poll(() => own.last().evaluate((el) => getComputedStyle(el).opacity)).toBe('1');
    // A group far below has not started
    if (i === 0) await expect(all.last().locator('span').filter({ visible: true })).toHaveCount(0);
  }
  await expect(page.locator('.bit-drop')).toHaveCount(0);
});

for (const [name, setUp] of [
  ['reduced motion', (page: Page) => page.emulateMedia({ reducedMotion: 'reduce' })],
  ['no IntersectionObserver', (page: Page) => page.addInitScript(() => Reflect.deleteProperty(window, 'IntersectionObserver'))],
] as const) {
  test(`${name}: everything is there at once`, async ({ page }) => {
    await setUp(page);
    await page.goto('/impact');
    await expect(figures(page)).toHaveText(finals);
    await expect(page.locator('[data-counting]')).toHaveCount(0);
    await expect(squares(page).filter({ visible: true })).toHaveCount(total);
    await expect(page.locator('.square-drop')).toHaveCount(0);
  });
}

test('a printout made before scrolling has the figures and the squares', async ({ page }) => {
  await openShort(page);
  await page.emulateMedia({ media: 'print' });
  await expect(squares(page).filter({ visible: true })).toHaveCount(total);
  await expect(page.locator('[data-counting]').filter({ visible: true })).toHaveCount(0);
  for (const [i, final] of finals.entries()) {
    await expect(figures(page).nth(i).getByText(final, { exact: true }).last()).toBeVisible();
  }
});

test('the home page counts stay still', async ({ page }) => {
  await page.goto('/');
  const own = squares(page);
  await expect(own).toHaveCount(confidentCount.of + continueCount.of);
  await expect(own.filter({ visible: true })).toHaveCount(confidentCount.of + continueCount.of);
  await expect(page.locator('.square-drop')).toHaveCount(0);
});
