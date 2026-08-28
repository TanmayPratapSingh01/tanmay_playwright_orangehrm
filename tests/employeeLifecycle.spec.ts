import 'dotenv/config';
import { test, Page,BrowserContext } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { AddEmployeePage } from '../pages/AddEmployeePage';
import { EmployeeListPage } from '../pages/EmployeeListPage';
import { PersonalDetailsPage } from '../pages/PersonalDetailsPage';
import employeeData from '../data/employee.json';


test.describe.serial('Employee Lifecycle Testcases', () => {
  let page: Page;
  let context: BrowserContext;
  let loginPage: LoginPage;
  let dashboardPage: DashboardPage;
  let addEmployeePage: AddEmployeePage;
  let employeeListPage: EmployeeListPage;
  let personalDetailsPage: PersonalDetailsPage;

 test.beforeAll(async ({ browser }) => {
  context = await browser.newContext({
    recordVideo: { dir: 'test-results/videos' },
    baseURL: process.env.BASE_URL,
  });
  page = await context.newPage();
  loginPage = new LoginPage(page);
  dashboardPage = new DashboardPage(page);
  addEmployeePage = new AddEmployeePage(page);
  employeeListPage = new EmployeeListPage(page);
  personalDetailsPage = new PersonalDetailsPage(page);
});

test.afterAll(async () => {
  await page.close();
  await context.close(); 
});

  test('1. login with valid credentials and validating dashboard', async () => {
    await loginPage.navigateToWebsite();
    await loginPage.login(process.env.ORANGEHRM_USERNAME!, process.env.ORANGEHRM_PASSWORD!);
    await loginPage.verifyLoginSuccessful();
  });

  test('2.  adding a new employee using data-driven input', async () => {
    await dashboardPage.goToPIM();
    await addEmployeePage.openAddEmployeeTab();
    await addEmployeePage.addNewEmployee(
      employeeData.firstName,
      employeeData.lastName,
      employeeData.employeeId,
      employeeData.profilePicturePath
    );
    await addEmployeePage.verifyEmployeeAddedSuccessfully(employeeData.firstName);
  });

  test('3.edit the employee Job Title and Employment Status', async () => {
    await personalDetailsPage.openJobTab();
    await personalDetailsPage.updateJobTitle(employeeData.updatedJobTitle);
    await personalDetailsPage.updateEmploymentStatus(employeeData.updatedEmploymentStatus);
    await personalDetailsPage.savePage();
    await personalDetailsPage.verifyChangesSaved();
    await personalDetailsPage.verifyJobTitleReflected(employeeData.updatedJobTitle);
    await personalDetailsPage.verifyEmploymentStatusReflected(employeeData.updatedEmploymentStatus);
  });

  test('4.find and delete the employee than verifying', async () => {
    await employeeListPage.open();
    await employeeListPage.searchByEmployeeId(employeeData.employeeId);
    await employeeListPage.verifyEmployeeExistsInList(employeeData.employeeId);
    await employeeListPage.deleteFirstResult();
    await employeeListPage.searchByEmployeeId(employeeData.employeeId);
    await employeeListPage.verifyEmployeeDeleted();
  });

  test('5. logout and invalidate the session', async () => {
    await dashboardPage.logout();
    await dashboardPage.verifyLoggedOut();
  });
});
