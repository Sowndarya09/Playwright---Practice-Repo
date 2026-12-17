import { test, expect } from '@playwright/test';
import { LookerDashboardPage } from '../pages/LookerDashboardPage';

// Trace is auto-recorded via playwright.config.ts (trace: 'on')
test.describe('14 - Trace Recording', () => {
  test('Trace full dashboard session', async ({ page }) => {
    const dashboard = new LookerDashboardPage(page);

    console.log('[TRACE] Recording started automatically');

    //Login + Navigate
    await dashboard.login();
    await dashboard.navigate();

    //Ensure UI ready
    await expect(dashboard.professionalStandardsTab).toBeVisible();
    await expect(page.locator('iframe.dashboard-embed')).toBeVisible();

    //Interaction 1: Open preset list
    await dashboard.openDateFilter();
    const presets = await dashboard.discoverPresetOptions();
    expect(presets.length).toBeGreaterThan(0);

    console.log(`[TRACE] Discovered ${presets.length} presets`);

    //Interaction 2: Apply preset
    const selectedPreset = presets[0];
    await dashboard.applyPresetFilter(selectedPreset);

    const selectedValue = dashboard.frame.locator('text=' + selectedPreset);
    await expect(selectedValue).toBeVisible();

    console.log(`[TRACE] Applied preset: ${selectedPreset}`);

    //Interaction 3: Open and close actions menu
    await dashboard.openDashboardActions();

    const downloadOption = dashboard.frame.getByText('Download', { exact: true });
    await expect(downloadOption).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(downloadOption).toBeHidden();

    console.log('[TRACE] Actions menu interaction completed');

    console.log('[TRACE] Trace saved — view using: npx playwright show-trace');

  });
});
