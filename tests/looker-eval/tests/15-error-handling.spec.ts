import { test, expect } from '@playwright/test';
import { LookerDashboardPage } from '../pages/LookerDashboardPage';
import { TEST_CONFIG } from '../config/test.config';

test.describe('15 - Error Handling and Recovery', () => {
  test('Handle invalid navigation gracefully', async ({ page }) => {
    const dashboard = new LookerDashboardPage(page);

    await dashboard.login();

    //Navigate safely to invalid path
    try {
      await page.goto('/invalid-path', {
        waitUntil: 'domcontentloaded',
        timeout: 10000,
      });
      console.log('[ERROR] Navigated to invalid path');
    } catch (e) {
      console.log('[ERROR] Navigation failure handled');
    }

    //Validate it's NOT your dashboard
    await expect(dashboard.professionalStandardsTab).not.toBeVisible();

    console.log('[ERROR] Invalid page confirmed');

    //Recover
    await dashboard.login();
    await dashboard.navigate();

    //Validate recovery
    await expect(dashboard.professionalStandardsTab).toBeVisible();
    await expect(page.locator('iframe.dashboard-embed')).toBeVisible();

    console.log('[ERROR] Successfully recovered to dashboard');
  });
});