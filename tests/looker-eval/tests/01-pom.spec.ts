import { test, expect } from '@playwright/test';
import { LookerDashboardPage } from '../pages/LookerDashboardPage';
import { TEST_CONFIG } from '../config/test.config';

test.describe('POM - Professional Standards Dashboard', () => {

  test('Load dashboard using Page Object Model', async ({ page }) => {
    const dashboard = new LookerDashboardPage(page);

    // Login
    await dashboard.login();
    console.log('[POM] Logged in successfully');

    // Navigate
    await dashboard.navigate();
    console.log('[POM] Navigated to Professional Standards dashboard');

    // Check page is loaded
    await expect(page).toHaveURL(/analytics|dashboard/i);

    // Check tab is visible
    await expect(dashboard.professionalStandardsTab).toBeVisible();

    // Check iframe is attached 
    await expect(page.locator('iframe.dashboard-embed')).toBeVisible();

    console.log('[POM] Dashboard loaded successfully');
  });
});