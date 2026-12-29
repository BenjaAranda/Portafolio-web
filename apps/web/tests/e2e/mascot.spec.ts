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

test('on phones Perla is stroked, lifted and scrolled past without side effects', async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, 'touch only');
  await page.goto('/es');
  await page.evaluate(() => window.scrollTo({ top: 1e6, behavior: 'instant' }));
  await expect.poll(() => drawn(page)).toBeGreaterThan(600);

  const session = await page.context().newCDPSession(page);
  const touch = (type: 'touchStart' | 'touchMove' | 'touchEnd', x = 0, y = 0) =>
    session.send('Input.dispatchTouchEvent', {
      type,
      touchPoints: type === 'touchEnd' ? [] : [{ x, y }],
    });
  const box = (await page.locator('.mascot-touch').boundingBox())!;
  const x = box.x + box.width / 2;
  const y = box.y + box.height / 2;

  // A long press lifts her: the page stays still and no text gets selected.
  const before = await page.evaluate(() => window.scrollY);
  await touch('touchStart', x, y);
  await expect(page.locator('html')).toHaveAttribute('data-mascot', 'held');
  for (let i = 1; i <= 8; i += 1) await touch('touchMove', x, y - i * 14);
  const gmail = page.locator('#contacto .gmail-button');
  await expect(gmail).toHaveCSS('user-select', 'none');
  await gmail.click({ trial: true });
  await touch('touchEnd');
  await expect(page.locator('html')).not.toHaveAttribute('data-mascot', /.+/);
  expect(await page.evaluate(() => window.scrollY)).toBe(before);
  expect(await page.evaluate(() => String(getSelection()))).toBe('');
});

test('on phones Perla walks to a tap on the floor', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'touch only');
  await page.goto('/es');
  await page.evaluate(() => window.scrollTo({ top: 1e6, behavior: 'instant' }));
  await expect.poll(() => drawn(page)).toBeGreaterThan(600);
  const area = (await page.locator('.mascot').boundingBox())!;
  const target = area.width - 50;
  await page.touchscreen.tap(target, area.y + area.height - 10);
  // She stops about a body away from the finger and stays there.
  await page.waitForTimeout(5000);
  const box = (await page.locator('.mascot-touch').boundingBox())!;
  expect(Math.abs(box.x + box.width / 2 - target)).toBeLessThan(100);
});
