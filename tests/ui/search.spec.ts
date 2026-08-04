import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';

test('Search for a product', async ({ page }) => {
  const homePage = new HomePage(page);

  await homePage.goto();
  await homePage.search('Pliers');

  await expect(homePage.searchedForHeading('Pliers')).toBeVisible();

  // data-test used intentionally: there is no semantic/role-based way to isolate
  // just the product name elements (they render as <h5>, alongside unrelated
  // sidebar headings), so the app's own dedicated attribute is the stable choice
  // for collecting the whole result set.
  //
  // Wrapped in toPass(): the results grid can briefly still show the previous
  // (unfiltered) product list after the "Searched for" heading has already
  // updated, so a single read can race and capture stale results.
  await expect(async () => {
    const productNames = await homePage.getSearchResultNames();
    expect(productNames.length).toBeGreaterThan(0);
    expect(productNames.every((name) => name.includes('Pliers'))).toBe(true);
  }).toPass();
});
