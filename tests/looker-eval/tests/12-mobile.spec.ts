
import { test, expect } from '@playwright/test';
import { LookerDashboardPage } from '../pages/LookerDashboardPage';
import { TEST_CONFIG } from '../config/test.config';

test.describe('12 - Mobile Device Testing', () => {
  test('Dashboard loads on mobile viewport', async ({ page, browserName }) => {
    const dashboard = new LookerDashboardPage(page);


    //Set mobile viewport
    await page.setViewportSize({ width: 390, height: 844 });

    const viewportSize = page.viewportSize();
    console.log(`[MOBILE] Running on ${browserName} at ${viewportSize?.width}x${viewportSize?.height}`);

    //Login + Navigate
    await dashboard.login();
    await dashboard.navigate();

    //UI validation
    await expect(page.locator('iframe.dashboard-embed')).toBeVisible();
    await expect(dashboard.professionalStandardsTab).toBeVisible();

    //Ensure loading complete
    await dashboard.loadingSpinner.waitFor({ state: 'hidden' }).catch(() => { });

    console.log('[MOBILE] Dashboard loaded successfully on mobile viewport');

    //Screenshot
    await dashboard.takeScreenshot(`dashboard-mobile-${browserName}`);

    console.log('[MOBILE] Mobile screenshot captured successfully');

  });
});