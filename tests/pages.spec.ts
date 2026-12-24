import AxeBuilder from '@axe-core/playwright';
import { dismissCookies, expect, paths, test } from './helpers';

test.beforeEach(({ page }) => dismissCookies(page));

for (const path of paths) {
  test(`${path} loads, fits the screen and is accessible`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator('main h1')).toHaveCount(1);
    await expect(page).not.toHaveTitle(/not found/i);
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', `https://www.bbbcoding.org${path}`);

    // Scroll through, so lazy images load
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 500) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 30));
      }
    });
    await expect
      .poll(() => page.evaluate(() => [...document.images].filter((i) => !i.complete || !i.naturalWidth).map((i) => i.src)))
      .toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), 'sideways scroll').toBeLessThanOrEqual(0);

    const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).exclude('iframe').analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes[0].target} (${v.nodes.length})`)).toEqual([]);
  });
}

test('every internal link leads to a real page', async ({ page }) => {
  test.slow();
  const seen = new Set<string>();
  for (const path of paths) {
    await page.goto(path);
    await expect(page.locator('main h1')).toHaveCount(1);
    for (const href of await page.locator('a[href^="/"]').evaluateAll((as) => as.map((a) => a.getAttribute('href')!))) seen.add(href);
  }
  const known = new Set(paths);
  const broken = [...seen].filter((href) => !href.startsWith('/assets/') && !known.has(href.split(/[?#]/)[0]));
  expect(broken).toEqual([]);
});
