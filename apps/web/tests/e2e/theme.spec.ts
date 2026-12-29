import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('light mode is the default and the toggle persists dark mode', async ({ page }) => {
  await page.goto('/es');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.getByRole('button', { name: 'Activar modo oscuro' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.getByRole('button', { name: 'Activar modo claro' })).toBeVisible();
});

test('the chosen theme survives switching between ES and EN', async ({ page }) => {
  await page.goto('/es');
  await page.getByRole('button', { name: 'Activar modo oscuro' }).click();
  await page.getByRole('link', { name: 'Read in English' }).click();
  await page.waitForURL('**/en');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.getByRole('button', { name: 'Switch to light mode' }).click();
  await page.getByRole('link', { name: 'Leer en español' }).click();
  await page.waitForURL('**/es');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});

test('dark mode has no WCAG A/AA violations', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('portfolio-theme', 'dark'));
  for (const url of ['/es', '/en/projects', '/es/proyectos/becasfind']) {
    await page.goto(url);
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    // Pages rise in with a short entrance animation; check the settled page.
    await page.waitForFunction(() =>
      document.getAnimations().every((animation) => animation.playState !== 'running'),
    );
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze();
    expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
  }
});

test('credential IDs show next to the dates, without a toggle', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/es');
  const card = page.locator('.credential-card:has(.credential-id)').first();
  await expect(card.locator('.credential-dates .credential-id')).toBeVisible();
  await expect(card.locator('.credential-dates dt').last()).toHaveText('ID de la credencial');
  await expect(page.locator('.credential-details')).toHaveCount(0);
});

test('the contact sketch fades with the theme instead of flashing a box', async ({ page }) => {
  await page.goto('/es');
  const sketch = () =>
    page.locator('.contact-section').evaluate((section) => {
      const style = getComputedStyle(section, '::before');
      return { filter: style.filter, mask: style.maskImage, color: style.backgroundColor };
    });
  const light = await sketch();
  expect(light.filter).toBe('none');
  expect(light.mask).toContain('boceto-lineas.webp');
  await page.getByRole('button', { name: 'Activar modo oscuro' }).click();
  await expect.poll(async () => (await sketch()).color).toBe('rgba(255, 255, 255, 0.2)');
  expect((await sketch()).filter).toBe('none');
});

test('the logo shows left of the name on every phone width', async ({ page }) => {
  for (const width of [320, 360, 390]) {
    await page.setViewportSize({ width, height: 700 });
    await page.goto('/es');
    const logo = page.locator('.header .brand-symbol');
    await expect(logo).toBeVisible();
    const [logoBox, wordmark, actions] = await Promise.all([
      logo.boundingBox(),
      page.locator('.header .wordmark').boundingBox(),
      page.locator('.header .nav-actions').boundingBox(),
    ]);
    expect(logoBox!.x).toBeLessThanOrEqual(wordmark!.x + 1);
    expect(wordmark!.x + wordmark!.width).toBeLessThanOrEqual(actions!.x);
  }
});
