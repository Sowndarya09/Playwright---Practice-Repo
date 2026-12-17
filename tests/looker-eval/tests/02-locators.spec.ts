import { test, expect } from '@playwright/test';
import { LookerDashboardPage } from '../pages/LookerDashboardPage';

test.describe('02 - Element Locators and Interactions', () => {
  test('Verify dashboard actions button is visible and clickable', async ({ page }) => {

    const dashboard = new LookerDashboardPage(page);

    // Login + Navigate
    await dashboard.login();
    await dashboard.navigate();

    const actionsButton = dashboard.frame.getByRole('button', {
      name: 'Dashboard actions'
    });

    const downloadOption = dashboard.frame.getByText('Download', { exact: true });

    await expect(actionsButton).toBeVisible();

    await expect(async () => {

      const visible = await downloadOption.isVisible().catch(() => false);

      if (!visible) {
        console.log('[LOCATORS] Trying to open actions menu');
        await actionsButton.click();
      }

      expect(await downloadOption.isVisible().catch(() => false)).toBeTruthy();

    }).toPass({ timeout: 15000 });

    console.log('[LOCATORS] Dropdown visible');

    await page.keyboard.press('Escape');

    await expect(downloadOption).toBeHidden();

    console.log('[LOCATORS] Menu opened and closed successfully');


  });
});