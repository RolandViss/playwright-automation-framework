import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';

test('Open home page', async ({ page }) => {
  const homePage = new HomePage(page);

  await homePage.goto();

  await expect(page).toHaveTitle(/Practice Software Testing/);
  await expect(homePage.signInLink).toBeVisible();
});
