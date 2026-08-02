import { test, expect } from '@playwright/test';

test('Open home page', async ({ page }) => {
  await page.goto('/');
  //await page.screenshot({ path: 'homepage.png' });
  await expect(page).toHaveTitle(/Practice Software Testing/);
  await expect(page.getByText('Sign in')).toBeVisible();
  //await page.pause();
});