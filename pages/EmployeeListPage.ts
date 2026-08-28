import { Page, Locator, expect } from '@playwright/test';

export class EmployeeListPage {
  private readonly page: Page;
  private readonly employeeListTab: Locator;
  private readonly employeeIdSearchInput: Locator;
  private readonly searchButton: Locator;
  private readonly resultsTableRows: Locator;
  private readonly deleteButtonInRow: Locator;
  private readonly confirmDeleteButton: Locator;
  private readonly noRecordsFoundText: Locator;
  private readonly yesDeleteOption: Locator;

  constructor(page: Page) {
    this.page = page;
    this.employeeListTab = page.locator("//a[text()='Employee List']");
    this.employeeIdSearchInput = page.locator('.oxd-input-group').filter({ hasText: 'Employee Id' }).locator('input');
    this.searchButton = page.locator("//button[text()=' Search ']");
    this.resultsTableRows = page.locator('.oxd-table-card');
    this.deleteButtonInRow = page.locator('.oxd-table-card button').filter({ hasText: '' }).nth(1);
    this.confirmDeleteButton = page.locator("//button/i[@class='oxd-icon bi-trash']");
   // this.noRecordsFoundText = page.locator("//span[text()='No Records Found']");
    this.noRecordsFoundText = page.locator('p.oxd-text--toast-message').getByText('No Records Found').last();
    this.yesDeleteOption = page.locator("//button[text()=' Yes, Delete ']");
  }

  async open(): Promise<void> {
    await this.employeeListTab.click();
  }

  async searchByEmployeeId(employeeId: string): Promise<void> {
    await this.employeeIdSearchInput.fill(employeeId);
    await this.searchButton.click();
  }

  async openFirstResult(): Promise<void> {
    await this.resultsTableRows.first().click();
  }

  async verifyEmployeeExistsInList(employeeId: string): Promise<void> {
    await expect(
      this.resultsTableRows.first(),
      `Employee with ID ${employeeId} should appear in the search results`
    ).toBeVisible();
  }

  async deleteFirstResult(): Promise<void> {
    await this.resultsTableRows.first().locator("//input[@type='checkbox']").click({ force: true });
    await this.confirmDeleteButton.click();
    await this.yesDeleteOption.click();

    // 3. Wait for the green success toast notification to disappear safely
    // This gives the application backend time to complete the database removal operation
    await this.page.waitForTimeout(5000); 

  
    //  Click search again to reload the table data
    // Without this step, OrangeHRM continues showing the old row cache, causing "element not found"
    await this.searchButton.click();
  }

  async verifyEmployeeDeleted(): Promise<void> {
    await expect(
      this.noRecordsFoundText,
      'A temporary toast message saying No Records Found should appear on screen'
    ).toBeVisible();
  }

}
