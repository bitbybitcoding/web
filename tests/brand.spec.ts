import { readFileSync } from 'node:fs';
import type { Page } from '@playwright/test';
import { dismissCookies, expect, test } from './helpers';

test.beforeEach(({ page }) => dismissCookies(page));

/** Decodes an image in the page and returns its size and the alpha at points given as fractions of it. */
function probe(page: Page, src: string, points: [number, number][]) {
  return page.evaluate(
    async ({ src, points }) => {
      const image = new Image();
      image.src = src;
      await image.decode();
      const canvas = document.createElement('canvas');
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      const context = canvas.getContext('2d')!;
      context.drawImage(image, 0, 0);
      return {
        width: canvas.width,
        height: canvas.height,
        alpha: points.map(([x, y]) => context.getImageData(Math.floor(x * canvas.width), Math.floor(y * canvas.height), 1, 1).data[3]),
      };
    },
    { src, points },
  );
}

test('every icon linked from index.html is an image', async ({ page, request }) => {
  await page.goto('/press');
  const hrefs = [...readFileSync('index.html', 'utf8').matchAll(/<link rel="(?:icon|apple-touch-icon)"[^>]*href="([^"]+)"/g)].map((m) => m[1]);
  expect(hrefs).toEqual(['/favicon.ico', '/favicon-96.png', '/favicon-192.png', '/apple-touch-icon.png']);
  // Decoded from the bytes: with request routing on, Playwright answers the page's own /favicon.ico requests itself
  for (const href of hrefs) {
    const response = await request.get(href);
    const type = response.headers()['content-type'];
    expect(type, href).toMatch(/^image\//);
    const data = `data:${type};base64,${(await response.body()).toString('base64')}`;
    expect((await probe(page, data, [])).width, href).toBeGreaterThan(0);
  }
});

// Corners, then the middle of each triangle, then a point on the left stroke that must be solid.
const logoPoints: [number, number][] = [[0, 0], [0.999, 0], [0, 0.999], [0.999, 0.999], [0.339, 0.607], [0.66, 0.393], [0.233, 0.5]];
const iconPoints: [number, number][] = [[0, 0], [0.999, 0], [0, 0.999], [0.999, 0.999], [0.265, 0.658], [0.736, 0.344], [0.11, 0.5]];

for (const [src, points] of [
  ['/favicon-96.png', iconPoints],
  ['/assets/logo.webp', logoPoints],
  ['/assets/logo.png', logoPoints],
] as const) {
  test(`${src} is transparent around and inside the flags`, async ({ page }) => {
    await page.goto('/press');
    expect((await probe(page, src, [...points])).alpha).toEqual([0, 0, 0, 0, 0, 0, 255]);
  });
}

for (const name of ['logo', 'wordmark']) {
  test(`the press page downloads the ${name} as a PNG of the stated size`, async ({ page }) => {
    await page.goto('/press');
    const link = page.getByRole('link', { name: `Download the ${name}` });
    const [download] = await Promise.all([page.waitForEvent('download'), link.click()]);
    expect(download.suggestedFilename()).toBe(`bit-by-bit-coding-${name}.png`);
    const file = readFileSync(await download.path());
    expect(file.subarray(0, 8).toString('hex')).toBe('89504e470d0a1a0a');
    // A PNG stores its width and height at bytes 16 and 20
    await expect(page.getByText(`PNG, ${file.readUInt32BE(16)} × ${file.readUInt32BE(20)} px.`)).toBeVisible();
  });
}
