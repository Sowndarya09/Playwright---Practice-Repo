import { test, expect } from '@playwright/test';
import { LookerDashboardPage } from '../pages/LookerDashboardPage';

test.describe('08 - Dropdown Selection', () => {
  test('Discover and select preset filter options', async ({ page }) => {
    const dashboard = new LookerDashboardPage(page);

    //Login + Navigate
    await dashboard.login();
    await dashboard.navigate();

    //Open filter explicitly (stability)
    await dashboard.openDateFilter();

    const presetsTab = dashboard.frame.getByRole('tab', { name: 'Presets' });
    await expect(presetsTab).toBeVisible();

    //Discover dropdown options
    const presets = await dashboard.discoverPresetOptions();

    console.log('[DROPDOWN] Discovered presets:', presets);

    //Validate list
    expect(presets.length).toBeGreaterThan(0);

    //Apply first preset
    const selectedPreset = presets[0];

    await dashboard.applyPresetFilter(selectedPreset);
    console.log(`[DROPDOWN] Applied preset: ${selectedPreset}`);

    //Validate selection reflected in UI
    const selectedValue = dashboard.frame.locator('text=' + selectedPreset);
    await expect(selectedValue).toBeVisible();

    console.log('[DROPDOWN] Selection verified successfully');

  });
});