import { currentTerm, nextTerm } from '../src/data/currentTerm';
import { sessions, totalVisits } from '../src/data/attendance';
import { dismissCookies, expect, test } from './helpers';

test.describe('sign-ups', () => {
  test.beforeEach(({ page }) => dismissCookies(page));

  test('the banner opens the interest form', async ({ page }) => {
    test.skip(!nextTerm?.interestFormId);
    await page.goto('/');
    const link = page.getByRole('link', { name: 'Register your interest' }).first();
    await expect(link).toHaveAttribute('href', `https://tally.so/r/${nextTerm?.interestFormId}`);
  });

  test('the apply page shows the registration form of the next term', async ({ page }) => {
    test.skip(nextTerm?.registration !== 'open');
    await page.goto('/apply');
    await expect(page.locator(`iframe[data-tally-src*="${nextTerm?.registrationFormId}"]`)).toHaveCount(1);
  });

  test('forms of past terms are gone', async ({ page }) => {
    for (const path of ['/', '/apply', '/impact', '/pathways', '/faq']) {
      await page.goto(path);
      await expect(page.locator('main h1')).toHaveCount(1);
      expect(await page.content()).not.toMatch(/pbQgXP|rjLWOv/);
    }
  });

  test('the running term is not offered for sign-up', () => {
    expect(['full', 'closed']).toContain(currentTerm.registration);
  });
});

test('the class picture draws one square per visit', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.bit-drop')).toHaveCount(totalVisits);
  expect(sessions.every((s) => s.students > 0)).toBe(true);
});

test('tapping a class in the picture names it, and it stays named', async ({ page }, info) => {
  test.skip(info.project.name !== 'phone');
  await dismissCookies(page);
  await page.goto('/');
  const first = sessions[0];
  await page.waitForTimeout(1800); // squares have landed
  await page.locator('figure svg g').first().tap();
  await expect(page.locator('figure figcaption').first()).toContainText(`${first.students} students in class`);
});

test.describe('cookies', () => {
  const granted = () => (window as unknown as { dataLayer: ArrayLike<unknown>[] }).dataLayer.some((e) => JSON.stringify(Array.from(e)).includes('"granted"'));

  test('analytics stays off until accepted, and the choice is remembered', async ({ page }) => {
    await page.goto('/');
    expect(await page.evaluate(granted)).toBe(false);
    await page.getByRole('button', { name: 'Accept all' }).click();
    expect(await page.evaluate(granted)).toBe(true);
    await page.reload();
    await expect(page.getByRole('button', { name: 'Accept all' })).toHaveCount(0);
  });

  test('rejecting keeps analytics off, and the footer reopens the choice', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Reject non-essential' }).click();
    expect(await page.evaluate(granted)).toBe(false);
    await page.getByRole('button', { name: 'Cookie settings' }).click();
    await expect(page.getByRole('switch')).toHaveAttribute('aria-checked', 'false');
  });
});

test.describe('old and broken addresses', () => {
  test.beforeEach(({ page }) => dismissCookies(page));

  for (const [from, to] of [['/#/partners', '/partners'], ['/#about', '/about']]) {
    test(`${from} goes to ${to}`, async ({ page }) => {
      await page.goto(from);
      await expect(page).toHaveURL(to);
    });
  }

  test('an unknown page says so and is not indexed', async ({ page }) => {
    await page.goto('/no-such-page');
    await expect(page).toHaveTitle(/not found/i);
    await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', 'noindex');
  });

  test('a malformed hash does not break the page', async ({ page }) => {
    await page.goto('/about#%');
    await expect(page.locator('main h1')).toHaveCount(1);
  });

  test('a page file missing after a deploy leaves the menu usable', async ({ page }) => {
    await page.goto('/');
    await page.route('**/FAQPage*.js', (r) => r.fulfill({ status: 404, body: '' }));
    await page.locator('footer a[href="/faq"]').first().click();
    await expect(page.getByRole('button', { name: 'Reload page' })).toBeVisible();
    await expect(page.locator('header nav, nav').first()).toBeVisible();
  });
});

test('gallery viewer keeps focus inside and gives it back', async ({ page }) => {
  await dismissCookies(page);
  await page.goto('/gallery');
  const photo = page.getByRole('button', { name: /^View larger/ }).first();
  await photo.click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  for (let i = 0; i < 6; i++) await page.keyboard.press('Tab');
  expect(await dialog.evaluate((d) => d.contains(document.activeElement))).toBe(true);
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(photo).toBeFocused();
});

test('mobile menu opens, reaches every link and closes', async ({ page, isMobile }, info) => {
  test.skip(info.project.name !== 'phone' && !isMobile);
  await dismissCookies(page);
  await page.goto('/');
  const button = page.locator('button[aria-controls="mobile-menu"]');
  await button.click();
  await page.locator('#mobile-menu a[href="/contact"]').scrollIntoViewIfNeeded();
  await expect(page.locator('#mobile-menu a[href="/contact"]')).toBeInViewport();
  await page.keyboard.press('Escape');
  await expect(page.locator('#mobile-menu')).toHaveCount(0);
  await expect(button).toBeFocused();
});
