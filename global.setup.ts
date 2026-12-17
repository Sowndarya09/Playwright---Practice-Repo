import { chromium } from '@playwright/test';
import { TEST_CONFIG } from './tests/looker-eval/config/test.config';

async function globalSetup() {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();

  await page.goto(TEST_CONFIG.baseUrl);

  // ✅ Login flow
  await page.getByLabel('Email').fill(TEST_CONFIG.username);
  await page.getByRole('button', { name: /Continue/i }).click();

  const passwordField = page.locator('input[type="password"]');
  await passwordField.waitFor({ state: 'visible' });

  await passwordField.fill(TEST_CONFIG.password);
  await page.getByRole('button', { name: /Continue/i }).click();

  console.log('[SETUP] Login successful, saving storage state...');

  // ✅ Save session
  await page.context().storageState({ path: 'storageState.json' });

  await browser.close();
}

export default globalSetup;