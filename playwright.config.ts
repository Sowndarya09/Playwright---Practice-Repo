import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
   //globalSetup: './global.setup.ts',

  fullyParallel: false,
  workers: 1,
  retries: 1,
  timeout: 60000,

  use: {
    baseURL: 'https://example.com', 
    headless: false,
    screenshot: 'on',
    video: 'on',
    trace: 'on',
    //storageState: 'storageState.json',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    }/*,
    
 {
    name: 'mobile',
    use: { ...devices['iPhone 12'] },
  }
,
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },*/
  ],

  reporter: [
    ['list'],
    ['html', { open: 'never' }],
  ],
});