import { Page } from '@playwright/test';

export class ProductPage {
  constructor(private readonly page: Page) {}

  get name() {
    return this.page.getByRole('heading', { level: 1 });
  }

  // data-test used intentionally: price and description are plain <span>/<p>
  // elements with no distinguishing semantic role or label to select by.
  get price() {
    return this.page.locator('[data-test="unit-price"]');
  }

  get description() {
    return this.page.locator('[data-test="product-description"]');
  }
}
