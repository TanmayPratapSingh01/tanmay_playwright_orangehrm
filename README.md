# OrangeHRM Employee Lifecycle Management — Playwright + TypeScript Automation Framework

Automates the end-to-end **Employee Lifecycle Management** scenario against the OrangeHRM demo site
(`https://opensource-demo.orangehrmlive.com/`): Login → Add Employee (data-driven) → Edit Employee →
Validate via API → Delete Employee → Logout.

## Tech Stack

- **Playwright Test** (test runner + assertions + built-in HTML report + video recording)
- **TypeScript**
- **Page Object Model (POM)** design pattern
- Data-driven input via JSON (`data/employee.json`)

## Framework Structure

```
orangehrm-playwright-framework/
├── data/
│   ├── employee.json          # Data-driven test input (names, employee ID, updated job info)
│   └── sample-profile.png     # Sample file used for profile picture upload
├── pages/
│   ├── LoginPage.ts           # Login screen locators & actions
│   ├── DashboardPage.ts       # Navigation (PIM menu) & logout
│   ├── AddEmployeePage.ts     # Add Employee form
│   ├── EmployeeListPage.ts    # Employee search, list, delete
│   └── PersonalDetailsPage.ts # Edit Job Title / Employment Status
├----.env
├── tests/
│   ├── employeeLifecycle.spec.ts  # UI tests (TC01-TC05): login, add, edit, delete, logout
│   └── api.spec.ts        # API-only tests (API-TC01-TC04): create, get, update, delete
├── playwright.config.ts       # Base URL, reporter, video/screenshot/trace config
├── tsconfig.json
├── package.json
└── README.md
```



## Setup Instructions

### 1. Install Node.js
Download and install the LTS version from [nodejs.org](https://nodejs.org/). Verify installation:
```bash
node -v
npm -v
```

### 2. Install project dependencies
From the project root:
```bash
npm install
```

### 3. Install Playwright browsers
```bash
npx playwright install
```

## How to Run the Tests

Run all tests (headless):
```bash
npm test
```

Run only the UI suite:
```bash
npm run test:ui
```


Run with a visible browser window:
```bash
npm run test:headed
```

## Viewing the Report

After a run, open the HTML report:
```bash
npm run report
```

This opens an interactive report showing each `test.step()`, pass/fail status, screenshots (on
failure), and a **recorded video** of the run (also available directly under `test-results/`).

## Dependencies Used

| Package | Purpose |
|---|---|
| `@playwright/test` | Test runner, assertions, browser automation, HTML reporting, video recording |
| `typescript` | Type-safe test/page-object code |
| `@types/node` | Node.js type definitions |

## Test Structure

Two independent spec files:

- **`tests/employeeLifecycle.spec.ts`** — UI-only tests, 5 separate `test()` blocks (TC01–TC05):
  Login → Add Employee → Edit Employee → Delete Employee → Logout. Wrapped in
  `test.describe.serial()` because each step depends on the one before it (e.g., you can't edit
  an employee that hasn't been added yet). Serial mode also means Playwright stops running the
  rest of the file if one test fails, instead of cascading confusing failures. All 5 tests share
  **one browser page**, created once in `beforeAll()`, so the login session persists across them.
- **`tests/api.spec.ts`** — API-only tests, 4 separate `test()` blocks (API-TC01 through API-TC04):
  Create → Get → Update → Delete. Uses Playwright's `request` fixture directly — **no browser is
  opened at all** for this file, since it's pure backend/API validation, independent of the UI.

Run only one file at a time if you want:
```bash
npx playwright test tests/employeeLifecycle.spec.ts
npx playwright test tests/api.spec.ts
```

## Design Notes

- **Page Object Model**: each page/module of the app has its own class exposing actions and
  state-retrieval methods; assertions live in the test spec, not the page objects, to keep page
  objects reusable across different test scenarios.
- **Data-driven input**: employee details are read from `data/employee.json` rather than
  hardcoded in the test, so the same test can be re-run with different data by editing one file.
- **Descriptive assertions**: every `expect()` call includes a message describing what is being
  verified and why, to make failures self-explanatory in the HTML report.
- **Individual `test()` blocks per action**: rather than one large test, each functional step
  (login, add, edit, delete, logout — and separately, each API call) is its own named test, so
  the HTML report shows granular pass/fail per action rather than one big pass/fail for
  everything.
