import { test as base, expect, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';

/** Every page in the sitemap, as paths. `pnpm run check:routes` keeps the sitemap complete. */
export const paths = [...readFileSync('public/sitemap.xml', 'utf8').matchAll(/<loc>https:\/\/www\.bbbcoding\.org([^<]*)<\/loc>/g)].map(
  (m) => m[1] || '/',
);

/** Blocks other sites (Tally, analytics, fonts) so tests are repeatable, and fails on any page error. */
export const test = base.extend<{ errors: string[] }>({
  errors: [
    async ({ page, baseURL }, use) => {
      const errors: string[] = [];
      page.on('pageerror', (e) => errors.push(e.message));
      await page.route('**/*', (route) => {
        const url = route.request().url();
        return url.startsWith(baseURL!) || url.startsWith('data:') ? route.continue() : route.abort();
      });
      await use(errors);
      expect(errors, 'JavaScript errors on the page').toEqual([]);
    },
    { auto: true },
  ],
});

/** Skips the cookie banner by storing a "no analytics" choice. */
export async function dismissCookies(page: Page) {
  await page.addInitScript(() => {
    localStorage.setItem('bbb_cookie_consent', 'true');
    localStorage.setItem('bbb_cookie_preferences', '{"analytics":false}');
  });
}

/** Scrolls so that the text of a ScrollFigure step is at the reading line: beside the stage, or just under it. */
export async function readStep(page: Page, i: number) {
  await page.locator(`[data-step-text="${i}"]`).evaluate((el) => {
    const stage = document.querySelector('[data-stage]')!.getBoundingClientRect();
    const line = innerWidth >= 1024 ? innerHeight * 0.45 : 128 + stage.height + 24;
    scrollTo(0, el.getBoundingClientRect().top + scrollY - line);
  });
  await expect(page.locator('[data-stage]')).toHaveAttribute('data-step', String(i));
}

export { expect };
