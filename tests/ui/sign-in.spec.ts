import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';
import { LoginPage } from '../../pages/LoginPage';

test('Open the sign-in page', async ({ page }) => {
  const homePage = new HomePage(page);
  const loginPage = new LoginPage(page);

  await homePage.goto();
  await homePage.clickSignIn();

  await expect(page).toHaveURL(/\/auth\/login$/);
  await expect(loginPage.emailInput).toBeVisible();
  await expect(loginPage.passwordInput).toBeVisible();
});

test('Login fails with invalid credentials', async ({ page }) => {
  const homePage = new HomePage(page);
  const loginPage = new LoginPage(page);

  await homePage.goto();
  await homePage.clickSignIn();
  await loginPage.login('invalid@example.com', 'wrongpassword123');

  await expect(loginPage.errorMessage).toBeVisible();
  await expect(page).toHaveURL(/\/auth\/login$/);
});
