import { test } from '@playwright/test';
import { LookerDashboardPage } from '../pages/LookerDashboardPage';
import { TEST_CONFIG } from '../config/test.config';

test.describe('09 - Checkbox Operations', () => {

  test('Validate Advanced tab checkboxes via Schedule Delivery', async ({ page }) => {

    const dashboard = new LookerDashboardPage(page);

    await dashboard.login();
    console.log('[STEP] Logged in');

    await dashboard.navigate();
    console.log('[STEP] Navigated to dashboard');

    await dashboard.scheduleDelivery(
      TEST_CONFIG.scheduleDelivery.emailAddresses
    );

    console.log('[STEP] Schedule delivery with checkbox validation completed');

  });

});