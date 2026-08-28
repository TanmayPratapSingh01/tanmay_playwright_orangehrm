import { Page, Locator, expect } from '@playwright/test';

export class PersonalDetailsPage {
  private readonly page: Page;
  private readonly jobTab: Locator;
  private readonly jobTitleDropdown: Locator;
  private readonly employmentStatusDropdown: Locator;
  private readonly dropdownOption: (name: string) => Locator;
  private readonly saveButton: Locator;
  private readonly successToast: Locator;

  constructor(page: Page) {
    this.page = page;
    this.jobTab = page.locator("//a[text()='Job']");
    this.jobTitleDropdown = page.locator('.oxd-input-group').filter({ hasText: 'Job Title' }).locator('.oxd-select-text');
    this.employmentStatusDropdown = page.locator('.oxd-input-group').filter({ hasText: 'Employment Status' }).locator('.oxd-select-text');
    this.dropdownOption = (name: string) => page.getByRole('option', { name });
    this.saveButton = page.locator("//button[text()=' Save ']");
    this.successToast = page.locator('.oxd-toast-content--success');
  }

  async openJobTab(): Promise<void> {
    await this.jobTab.click();
  }

  async updateJobTitle(jobTitle: string): Promise<void> {
    await this.jobTitleDropdown.click();
    await this.dropdownOption(jobTitle).click();
  }

  async updateEmploymentStatus(status: string): Promise<void> {
    await this.employmentStatusDropdown.click();
    await this.dropdownOption(status).click();
  }

  async savePage(): Promise<void> {
    await this.saveButton.first().click();
  }

  async verifyChangesSaved(): Promise<void> {
    await expect(this.successToast, 'Success toast should appear').toBeVisible({ timeout: 15_000 });
  }

  
  async verifyJobTitleReflected(jobTitle: string): Promise<void> {
    await expect(this.jobTitleDropdown, `Job Title field should reflect the updated value: ${jobTitle}`).toHaveText(jobTitle);
  }

  async verifyEmploymentStatusReflected(status: string): Promise<void> {
    await expect(this.employmentStatusDropdown, `Employment Status field should reflect the updated value: ${status}`).toHaveText(status);
  }
}
