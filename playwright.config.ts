import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 40_000,
  expect: { timeout: 15_000 },
  fullyParallel: false,
  retries: 0,
   workers: 1,
  reporter: [
    ['html', { open: 'never', outputFolder: 'playwright-report' }],
    ['list'],
  ],
  use: {
    baseURL: 'https://opensource-demo.orangehrmlive.com',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
     launchOptions: {
      headless: false, 
    },
    video: 'on', // records a video for every test run, per assessment requirement
    actionTimeout: 15_000,
  },
  projects: [
  /*  {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    
    {
    name: 'firefox',
    use: { ...devices['Desktop Firefox'] },
  },
  {
    name: 'Microsoft Edge',
    use: { ...devices['Desktop Edge'], channel: 'msedge' },
  },*/
  {
    name: 'Google Chrome',
    use: { ...devices['Desktop Chrome'], channel: 'chrome' },
  },
  ],
});
