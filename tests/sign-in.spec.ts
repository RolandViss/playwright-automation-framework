import { test, expect } from '@playwright/test';

test('Open the sign-in page', async ({ page }) => {
  await page.goto('/');
  await page.getByText('Sign in').click();

  await expect(page).toHaveURL(/\/auth\/login$/);
  await expect(page.getByLabel('Email address')).toBeVisible();
  await expect(page.getByLabel(/^Password/)).toBeVisible();
});
