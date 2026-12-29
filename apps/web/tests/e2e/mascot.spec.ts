import { expect, test, type Page } from '@playwright/test';

/** Pixels that are not transparent, to know that Perla is really drawn. */
const drawn = (page: Page) =>
  page.locator('.mascot canvas').evaluate((canvas: HTMLCanvasElement) => {
    const { width, height } = canvas;
    const data = canvas.getContext('2d')?.getImageData(0, 0, width, height).data;
    return data ? data.filter((value, index) => index % 4 === 3 && value > 0).length : 0;
  });

test('Perla lives above the footer without blocking the page', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/es');
  await page.locator('.footer').scrollIntoViewIfNeeded();
  await expect.poll(() => drawn(page)).toBeGreaterThan(600);
  await expect(page.locator('.mascot-tag')).toHaveText('Mi gata Perla');

  // She stands on the footer line and what is behind her still takes the click.
  const canvas = await page.locator('.mascot').boundingBox();
  const footer = await page.locator('.footer').boundingBox();
  expect(Math.abs(canvas!.y + canvas!.height - footer!.y)).toBeLessThanOrEqual(1);
  await page
    .locator('#contacto')
    .getByRole('link', { name: 'Abrir en Gmail' })
    .click({ trial: true });

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
  expect(errors).toEqual([]);
});

test('Perla caption follows the page language', async ({ page }) => {
  await page.goto('/en');
  await expect(page.locator('.mascot-tag')).toHaveText('My cat Perla');
});
