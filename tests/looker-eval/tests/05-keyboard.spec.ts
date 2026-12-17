import { test, expect } from '@playwright/test';
import { LookerDashboardPage } from '../pages/LookerDashboardPage';

test.describe('05 - Keyboard Interactions', () => {
  test('Navigate dashboard using keyboard', async ({ page }) => {
    const dashboard = new LookerDashboardPage(page);

    //Login + Navigate
    await dashboard.login();
    await dashboard.navigate();

    //Ensure UI ready
    await expect(dashboard.professionalStandardsTab).toBeVisible();
    await expect(page.locator('iframe.dashboard-embed')).toBeVisible();

    //Tab navigation (focus change)
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    console.log('[KEYBOARD] Tab navigation performed');

    //Open filter and close using Escape
    await dashboard.openDateFilter();
    const filterPanel = dashboard.frame.getByRole('tab', { name: 'Presets' });

    await expect(filterPanel).toBeVisible();

    await page.keyboard.press('Escape');

    await expect(filterPanel).toBeHidden();
    console.log('[KEYBOARD] Escape closed filter');

    //Type into date field using keyboard
    await dashboard.openDateFilter();
    await dashboard.frame.getByRole('tab', { name: 'Custom' }).click();

    const startDate = dashboard.frame.getByPlaceholder('Start date');

    await startDate.click();
    await startDate.click();

    //Select all existing text
    await page.keyboard.press('Control+A');

    //Delete existing value
    await page.keyboard.press('Backspace');

    //Type new value
    await page.keyboard.type('2026-01-01');
    console.log('[KEYBOARD] Date typed');

    //Validate input value
    await expect(startDate).toHaveValue('2026-01-01');

    //Move to next field with Tab
    await page.keyboard.press('Tab');

    const endDate = dashboard.frame.getByPlaceholder('End date');
    await expect(endDate).toBeFocused();

    console.log('[KEYBOARD] Focus moved to next field');

  });
});