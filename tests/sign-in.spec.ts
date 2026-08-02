import { test, expect } from '@playwright/test';

test('Open the sign-in page', async ({ page }) => {
  await page.goto('/');
  await page.getByText('Sign in').click();

  await expect(page).toHaveURL(/\/auth\/login$/);
  await expect(page.getByLabel('Email address')).toBeVisible();
  await expect(page.getByLabel(/^Password/)).toBeVisible();
});

test('Login fails with invalid credentials', async ({ page }) => {
  await page.goto('/');
  await page.getByText('Sign in').click();

  await page.getByLabel('Email address').fill('invalid@example.com');
  await page.getByLabel(/^Password/).fill('wrongpassword123');
  await page.getByRole('button', { name: 'Login' }).click();

  // data-test used intentionally: the scenario only requires an auth error to be
  // displayed, not specific wording, and the app has no ARIA role on this element —
  // asserting on the exact message text would make the test brittle to copy changes.
  await expect(page.locator('[data-test="login-error"]')).toBeVisible();
  await expect(page).toHaveURL(/\/auth\/login$/);
});
