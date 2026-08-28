import { Page, Locator, expect } from '@playwright/test';
import path from 'path';

export class AddEmployeePage {
  private readonly page: Page;
  private readonly addEmployeeTab: Locator;
  private readonly firstNameInput: Locator;
  private readonly lastNameInput: Locator;
  private readonly employeeIdInput: Locator;
  private readonly saveButton: Locator;
  private readonly fileInput: Locator;
  private readonly successToast: Locator;

  constructor(page: Page) {
    this.page = page;
    this.addEmployeeTab = page.locator("//a[text()='Add Employee']");
    this.firstNameInput = page.getByPlaceholder('First Name');
    this.lastNameInput = page.getByPlaceholder('Last Name');
    // The Employee Id field is the numeric input near the top-right of the Add Employee form
    this.employeeIdInput = page.locator('.oxd-input-group').filter({ hasText: 'Employee Id' }).locator('input');
    this.saveButton = page.locator("//button[text()=' Save ']");
    this.fileInput = page.locator('input[type="file"]');
    this.successToast = page.locator('.oxd-toast-content--success');
  }

  async openAddEmployeeTab(): Promise<void> {
    await this.addEmployeeTab.click();
  }


  async addNewEmployee(firstName: string, lastName: string, employeeId: string, profilePicturePath: string): Promise<void> {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);

    // Employee ID field is auto-populated; clear it before entering our own custom ID.
    await this.employeeIdInput.click();
    await this.employeeIdInput.fill('');
    await this.employeeIdInput.fill(employeeId);

    // Upload profile picture
      //const absoluteFilePath = path.resolve(__dirname, '../data',sample-profile.png);
    await this.fileInput.setInputFiles(path.resolve(profilePicturePath));

    await this.saveButton.click();
  }

   async verifyEmployeeAddedSuccessfully(firstName: string): Promise<void> {
    const nameElement = this.page.locator('//h6[@class="oxd-text oxd-text--h6 --strong"]');
    // Asserting the profile header text by firstname 
    await expect(nameElement).toContainText(firstName);

  }
}
