
import { test, expect } from '@playwright/test';
import { LookerDashboardPage } from '../pages/LookerDashboardPage';

test.describe('03 - Wait Strategies', () => {
    test('Wait for dashboard to fully load',
        async ({ page }) => {
            const dashboard = new LookerDashboardPage(page);

            // Login
            await dashboard.login();

            // Navigate
            await dashboard.navigate();

            //  waitForSelector
            const iframe = page.locator('iframe.dashboard-embed');
            await iframe.waitFor({ state: 'visible' });
            console.log('[WAIT] iframe is visible');

            // wait for spinner to disappear (best real-world example)
            await dashboard.loadingSpinner.waitFor({ state: 'hidden' }).catch(() => { });
            console.log('[WAIT] spinner disappeared');

            // assertion-based wait (BEST PRACTICE)
            await expect(dashboard.professionalStandardsTab).toBeVisible();
            console.log('[WAIT] tab is visible');

            //Final validation
            await expect(page).toHaveURL(/professional|dashboard/i);

            console.log('[WAIT] Dashboard fully loaded successfully');

        });
});