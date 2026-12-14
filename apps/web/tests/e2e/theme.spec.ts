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

test('opening one credential ID does not stretch the other cards', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/es');
  const cards = page.locator('.credential-card');
  const heights = () =>
    cards.evaluateAll((els) => els.map((el) => el.getBoundingClientRect().height));
  // Wait for the client to equalize the card heights (after hydration and fonts).
  await page.waitForFunction(async () => {
    await document.fonts.ready;
    await new Promise((resolve) => requestAnimationFrame(resolve));
    const grid = document.querySelector<HTMLElement>('.credential-grid');
    return Boolean(grid?.style.getPropertyValue('--credential-min'));
  });
  const before = await heights();
  const opened = page.locator('.credential-card:has(.credential-details)').first();
  const index = await opened.evaluate((el) => [...el.parentElement!.children].indexOf(el));
  await opened.locator('.credential-details summary').click();
  await expect(opened.locator('.credential-id')).toBeVisible();
  const after = await heights();
  after.forEach((h, i) => {
    // The opened card may absorb the ID in its spare space, but never shrinks.
    if (i === index) expect(h).toBeGreaterThanOrEqual(before[i]);
    else expect(Math.round(h)).toBe(Math.round(before[i]));
  });
});
