import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  private readonly page: Page;
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  private readonly dashboardHeader: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.getByPlaceholder('Username');
    this.passwordInput = page.getByPlaceholder('Password');
    this.loginButton = page.locator("//button[text()=' Login ']");
    this.dashboardHeader=page.locator("//span/h6[text()='Dashboard']")
  }

  async navigateToWebsite(): Promise<void> {
    await this.page.goto('/web/index.php/auth/login');
  }

  async login(username: string, password: string): Promise<void> {
      
      // the dialogs box is appearing thats why i have used it here 
      this.page.on('dialog', async (dialog) => {
      await dialog.accept(); // Clicks on ok to close the alert pop up
    });

    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async verifyLoginSuccessful(): Promise<void> {
    await expect(this.dashboardHeader, 'Dashboard validation').toBeVisible();
  }
}
