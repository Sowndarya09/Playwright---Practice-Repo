
import { test, expect } from '@playwright/test';
import { LookerDashboardPage } from '../pages/LookerDashboardPage';

test.describe('16 - Comprehensive Logging', () => {
  test('Full dashboard flow with detailed logging', async ({ page }) => {

    console.log('\n[LOG] ─── TEST START ─────────────────────────────');
    console.log(`[LOG] Timestamp: ${new Date().toISOString()}`);

    const dashboard = new LookerDashboardPage(page);

    //Step 1: Login
    console.log('[LOG] Step 1: Login started');
    await dashboard.login();
    console.log('[LOG] Step 1: Login completed');

    //Step 2: Navigate
    console.log('[LOG] Step 2: Navigating to dashboard');
    await dashboard.navigate();

    await expect(dashboard.professionalStandardsTab).toBeVisible();
    await expect(page.locator('iframe.dashboard-embed')).toBeVisible();

    console.log(`[LOG] Step 2: Navigation successful → URL: ${page.url()}`);

    //Step 3: Discover presets
    console.log('[LOG] Step 3: Discovering preset filters');
    await dashboard.openDateFilter();
    const presets = await dashboard.discoverPresetOptions();

    console.log(`[LOG] Step 3: Found ${presets.length} presets`);
    console.log(`[LOG] Step 3 Data: ${presets.join(', ')}`);

    expect(presets.length).toBeGreaterThan(0);

    //Step 4: Apply preset
    console.log('[LOG] Step 4: Applying first preset');

    if (presets.length > 0) {
      await dashboard.applyPresetFilter(presets[0]);

      const selectedValue = dashboard.frame.locator('text=' + presets[0]);
      await expect(selectedValue).toBeVisible();

      console.log(`[LOG] Step 4: Applied preset → ${presets[0]}`);
    }

    //Step 5: Screenshot
    console.log('[LOG] Step 5: Capturing screenshot');

    await dashboard.takeScreenshot('comprehensive-log-test');

    console.log('[LOG] Step 5: Screenshot saved');

    //Step 6: Final validation
    console.log('[LOG] Step 6: Verifying dashboard stability');

    await expect(dashboard.professionalStandardsTab).toBeVisible();

    console.log('[LOG] Step 6: Dashboard validated successfully');

    console.log('[LOG] ─── TEST COMPLETE ───────────────────────');
    console.log(`[LOG] End Timestamp: ${new Date().toISOString()}\n`);


  });
});