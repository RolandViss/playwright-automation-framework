import { Page } from '@playwright/test';

export class LoginPage {
  constructor(private readonly page: Page) {}

  get emailInput() {
    return this.page.getByLabel('Email address');
  }

  get passwordInput() {
    return this.page.getByLabel(/^Password/);
  }

  get loginButton() {
    return this.page.getByRole('button', { name: 'Login' });
  }

  // data-test used intentionally: the scenario only requires an auth error to be
  // displayed, not specific wording, and the app has no ARIA role on this element —
  // asserting on the exact message text would make the test brittle to copy changes.
  get errorMessage() {
    return this.page.locator('[data-test="login-error"]');
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
