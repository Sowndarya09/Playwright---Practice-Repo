
import { test, expect } from '@playwright/test';
import { LookerDashboardPage } from '../pages/LookerDashboardPage';
import { TEST_CONFIG } from '../config/test.config';

test.describe('11 - Multi Browser Testing', () => {
  test('Dashboard loads correctly on current browser', async ({ page, browserName }) => {
    const dashboard = new LookerDashboardPage(page);

    console.log(`[BROWSER] Running on: ${browserName}`);

    //Login + Navigate
    await dashboard.login();
    await dashboard.navigate();

    //UI-based validation
    await expect(dashboard.professionalStandardsTab).toBeVisible();
    await expect(page.locator('iframe.dashboard-embed')).toBeVisible();

    await dashboard.loadingSpinner.waitFor({ state: 'hidden' }).catch(() => { });

    console.log(`[BROWSER] Dashboard loaded successfully on ${browserName}`);

    //Screenshot per browser
    await dashboard.takeScreenshot(`dashboard-${browserName}`);
    console.log(`[BROWSER] Screenshot saved for ${browserName}`)

  });
});