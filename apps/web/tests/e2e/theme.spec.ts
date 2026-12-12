import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('dark mode is the default and the toggle persists light mode', async ({ page }) => {
  await page.goto('/es');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.getByRole('button', { name: 'Activar modo claro' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(page.getByRole('button', { name: 'Activar modo oscuro' })).toBeVisible();
});

test('light mode has no WCAG A/AA violations', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('portfolio-theme', 'light'));
  for (const url of ['/es', '/en/projects', '/es/proyectos/becasfind']) {
    await page.goto(url);
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze();
    expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
  }
});
