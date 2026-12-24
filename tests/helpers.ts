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

export { expect };
