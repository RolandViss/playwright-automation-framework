import { Page } from '@playwright/test';

export class HomePage {
  constructor(private readonly page: Page) {}

  get signInLink() {
    return this.page.getByText('Sign in');
  }

  get searchInput() {
    return this.page.getByPlaceholder('Search');
  }

  get searchSubmitButton() {
    return this.page.getByRole('button', { name: 'Search' });
  }

  searchedForHeading(term: string) {
    return this.page.getByText(`Searched for: ${term}`);
  }

  async goto() {
    await this.page.goto('/');
  }

  async clickSignIn() {
    await this.signInLink.click();
  }

  async search(term: string) {
    await this.searchInput.fill(term);
    await this.searchSubmitButton.click();
  }

  // data-test used intentionally: there is no semantic/role-based way to isolate
  // just the product name elements (they render as <h5>, alongside unrelated
  // sidebar headings), so the app's own dedicated attribute is the stable choice
  // for collecting the whole result set.
  async getSearchResultNames() {
    return this.page.locator('[data-test="product-name"]').allTextContents();
  }

  // data-test used intentionally: product names render as <h5> among unrelated
  // sidebar headings, so there's no role/label to select by. Returns the clicked
  // name so callers can assert against it without hardcoding a catalog entry.
  async openFirstProduct(): Promise<string> {
    const firstProduct = this.page.locator('[data-test="product-name"]').first();
    const name = (await firstProduct.textContent())?.trim();

    if (!name) {
      throw new Error('Could not read a product name from the first product on the page.');
    }

    await firstProduct.click();
    return name;
  }
}
