import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';
import { ProductPage } from '../../pages/ProductPage';

test('Open product details', async ({ page }) => {
  const homePage = new HomePage(page);
  const productPage = new ProductPage(page);

  await homePage.goto();
  const productName = await homePage.openFirstProduct();

  await expect(page).toHaveURL(/\/product\//);
  await expect(productPage.name).toHaveText(productName);
  await expect(productPage.price).toBeVisible();
  await expect(productPage.description).toBeVisible();
});
