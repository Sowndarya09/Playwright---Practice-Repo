import { test, expect } from '@playwright/test';
import { LookerDashboardPage } from '../pages/LookerDashboardPage';
import * as fs from 'fs';


test.describe('04 - Screenshot Capture', () => {
  test('Capture full page screenshot of dashboard', async ({ page }) => {
    const dashboard = new LookerDashboardPage(page);

    //Login + Navigate
    await dashboard.login();
    await dashboard.navigate();

    //Wait for real UI readiness
    await expect(page.locator('iframe.dashboard-embed')).toBeVisible();
    await expect(dashboard.professionalStandardsTab).toBeVisible();
    await dashboard.loadingSpinner.waitFor({ state: 'hidden' }).catch(() => { });

    console.log('[SCREENSHOT] Page fully loaded');

    //Full page screenshot
    await dashboard.takeScreenshot('professional-standards-full');
    console.log('[SCREENSHOT] Full page captured');

    //Element (iframe) screenshot
    const iframe = page.locator('iframe.dashboard-embed');
    await iframe.screenshot({ path: 'screenshots/dashboard-iframe.png' });
    console.log('[SCREENSHOT] iframe captured');

    //File existence validation
    expect(fs.existsSync('screenshots/professional-standards-full.png')).toBeTruthy();
    expect(fs.existsSync('screenshots/dashboard-iframe.png')).toBeTruthy();

    console.log('[SCREENSHOT] Files verified successfully');

  });
});