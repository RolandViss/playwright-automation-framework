import { test, expect } from '@playwright/test';

test('Open home page', async ({ page }) => {
  await page.goto('/');
});