import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';
import { dismissCookies, expect, test } from './helpers';

const trigger = (page: Page) => page.locator('button[aria-controls="apply-menu"]');
const panel = (page: Page) => page.locator('#apply-menu');
const option = (page: Page, name: 'Student' | 'Tutor') => panel(page).getByRole('link', { name: `Apply as ${name}` });

test.beforeEach(async ({ page }) => {
  await dismissCookies(page);
  await page.goto('/about');
  await expect(page.locator('main h1')).toHaveCount(1);
});

test.describe('with a mouse', () => {
  test.use({ viewport: { width: 1440, height: 900 }, hasTouch: false });

  test('hovering opens it, the links are reachable, and leaving closes it', async ({ page }) => {
    await expect(panel(page)).toBeHidden();
    await trigger(page).hover();
    await expect(panel(page)).toBeVisible();
    await expect(trigger(page)).toHaveAttribute('aria-expanded', 'true');
    const box = (await option(page, 'Tutor').boundingBox())!;
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 25 });
    await page.waitForTimeout(300);
    await expect(panel(page)).toBeVisible();
    await page.mouse.move(100, 600);
    await expect(panel(page)).toBeHidden();
  });

  test('clicking keeps it open and does not go anywhere', async ({ page }) => {
    await trigger(page).click();
    await page.mouse.move(100, 600);
    await page.waitForTimeout(400);
    await expect(panel(page)).toBeVisible();
    await expect(page).toHaveURL('/about');
    await trigger(page).click();
    await expect(panel(page)).toBeVisible();
  });

  test('a double click leaves it open', async ({ page }) => {
    await trigger(page).dblclick();
    await page.mouse.move(100, 600);
    await page.waitForTimeout(400);
    await expect(panel(page)).toBeVisible();
  });

  test('Escape and an outside click close it', async ({ page }) => {
    await trigger(page).click();
    await page.keyboard.press('Escape');
    await expect(panel(page)).toBeHidden();
    await expect(trigger(page)).toBeFocused();
    await page.mouse.move(100, 600);
    await trigger(page).click();
    await page.mouse.click(100, 600);
    await expect(panel(page)).toBeHidden();
  });

  for (const [name, path] of [['Student', '/apply'], ['Tutor', '/tutor']] as const) {
    test(`choosing ${name} goes there, closes, and marks the page`, async ({ page }) => {
      await trigger(page).click();
      await option(page, name).click();
      await expect(page).toHaveURL(path);
      await expect(panel(page)).toBeHidden();
      await page.mouse.move(100, 600);
      await trigger(page).click();
      await expect(option(page, name)).toHaveAttribute('aria-current', 'page');
      await page.goBack();
      await expect(page).toHaveURL('/about');
      await expect(panel(page)).toBeHidden();
    });
  }

  test('the keyboard opens, walks, toggles and leaves it', async ({ page }) => {
    await trigger(page).focus();
    await expect(panel(page)).toBeHidden();
    await page.keyboard.press('Enter');
    await expect(panel(page)).toBeVisible();
    await page.keyboard.press('Space');
    await expect(panel(page)).toBeHidden();
    await page.keyboard.press('Space');
    await page.keyboard.press('Tab');
    await expect(option(page, 'Student')).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(panel(page)).toBeHidden();
    await expect(trigger(page)).toBeFocused();
    await page.keyboard.press('Enter');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await expect(option(page, 'Tutor')).toBeFocused();
    await expect(panel(page)).toBeVisible();
    await page.keyboard.press('Tab');
    await expect(panel(page)).toBeHidden();
  });

  test('the open menu is accessible', async ({ page }) => {
    await trigger(page).click();
    const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).exclude('iframe').analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes[0].target}`)).toEqual([]);
  });
});

for (const width of [640, 768]) {
  test.describe(`on a ${width}px touch screen`, () => {
    test.use({ viewport: { width, height: 1024 }, hasTouch: true, isMobile: true });

    test('one tap opens it and keeps it open, a second or an outside tap closes it', async ({ page }) => {
      await trigger(page).tap();
      await page.waitForTimeout(400);
      await expect(panel(page)).toBeVisible();
      await expect(page).toHaveURL('/about');
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
      for (const name of ['Student', 'Tutor'] as const) {
        const box = (await option(page, name).boundingBox())!;
        expect(box.height).toBeGreaterThanOrEqual(44);
        expect(box.x).toBeGreaterThanOrEqual(0);
        expect(box.x + box.width).toBeLessThanOrEqual(width);
      }
      await trigger(page).tap();
      await expect(panel(page)).toBeHidden();
      await trigger(page).tap();
      await page.touchscreen.tap(100, 700);
      await expect(panel(page)).toBeHidden();
    });

    test('it and the hamburger menu close each other', async ({ page }) => {
      const burger = page.locator('button[aria-controls="mobile-menu"]');
      await trigger(page).tap();
      await burger.tap();
      await expect(panel(page)).toBeHidden();
      await expect(page.locator('#mobile-menu')).toBeVisible();
      await trigger(page).tap();
      await expect(panel(page)).toBeVisible();
      await expect(page.locator('#mobile-menu')).toHaveCount(0);
    });
  });
}

test.describe('on a phone', () => {
  test.use({ viewport: { width: 360, height: 740 }, hasTouch: true, isMobile: true });

  for (const [name, path] of [['Student', '/apply'], ['Tutor', '/tutor']] as const) {
    test(`the hamburger menu shows Apply as ${name} straight away`, async ({ page }) => {
      await expect(trigger(page)).toBeHidden();
      await page.locator('button[aria-controls="mobile-menu"]').tap();
      const menu = page.locator('#mobile-menu');
      await expect(menu.getByRole('link', { name: 'Apply as Student' })).toBeInViewport({ ratio: 1 });
      await expect(menu.getByRole('link', { name: 'Apply as Tutor' })).toBeInViewport({ ratio: 1 });
      await menu.getByRole('link', { name: `Apply as ${name}` }).tap();
      await expect(page).toHaveURL(path);
      await expect(menu).toHaveCount(0);
    });
  }
});
