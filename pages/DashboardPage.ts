import { Page, Locator, expect } from '@playwright/test';

export class DashboardPage {
  private readonly page: Page;
  private readonly userDropdown: Locator;
  private readonly logoutLink: Locator;
  private readonly pimMenuItem: Locator;
  private readonly loginButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.userDropdown = page.locator('.oxd-userdropdown-tab');
    this.logoutLink = page.locator("//a[text()='Logout']");
    this.pimMenuItem = page.locator("//span[text()='PIM']");
    this.loginButton = page.locator("//button[text()=' Login ']");
  }

  async goToPIM(): Promise<void> {
    await this.pimMenuItem.click();
  }

  async logout(): Promise<void> {
    await this.userDropdown.click();
    await this.logoutLink.click();
  }

  async verifyLoggedOut(): Promise<void> {
    // After logout, OrangeHRM redirects back to the login page.
    await expect(this.loginButton, 'Login button should be visible after logout').toBeVisible();
    await expect(this.page, 'URL should redirect to the login page after logout').toHaveURL(/auth\/login/);
  }
}
