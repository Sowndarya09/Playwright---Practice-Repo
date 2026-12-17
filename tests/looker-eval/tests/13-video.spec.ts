import { test, expect } from '@playwright/test';
import { LookerDashboardPage } from '../pages/LookerDashboardPage';

// Video is auto-recorded via playwright.config.ts (video: 'on')
test.describe('13 - Video Recording', () => {
  test('Record dashboard interaction session', async ({ page }) => {
    const dashboard = new LookerDashboardPage(page);

    console.log('[VIDEO] Recording started automatically');

    //Login + Navigate
    await dashboard.login();
    await dashboard.navigate();

    //Ensure UI ready
    await expect(dashboard.professionalStandardsTab).toBeVisible();
    await expect(page.locator('iframe.dashboard-embed')).toBeVisible();

    //Interaction 1: Open/Close Filter
    await dashboard.openDateFilter();

    const filterPanel = dashboard.frame.getByRole('tab', { name: 'Presets' });
    await expect(filterPanel).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(filterPanel).toBeHidden();

    console.log('[VIDEO] Filter interaction recorded');

    //Interaction 2: Open/Close Actions menu
    await dashboard.openDashboardActions();

    const downloadOption = dashboard.frame.getByText('Download', { exact: true });
    await expect(downloadOption).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(downloadOption).toBeHidden();

    console.log('[VIDEO] Actions interaction recorded');

    console.log('[VIDEO] Test completed — video will be saved in test-results folder');

  });
});