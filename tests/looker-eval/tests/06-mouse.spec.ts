import { test, expect } from '@playwright/test';
import { LookerDashboardPage } from '../pages/LookerDashboardPage';

test.describe('06 - Mouse Operations', () => {

    test('Click, hover and double-click on dashboard elements', async ({ page }) => {

        const dashboard = new LookerDashboardPage(page);

        //Login + Navigate
        await dashboard.login();
        await dashboard.navigate();

        await expect(dashboard.professionalStandardsTab).toBeVisible();
        await expect(page.locator('iframe.dashboard-embed')).toBeVisible();

        //Click (Dashboard actions)
        const actionsBtn = dashboard.frame.getByRole('button', { name: 'Dashboard actions' });

        await expect(actionsBtn).toBeVisible();
        await actionsBtn.click();

        console.log('[MOUSE] Single click performed');

        //Validate menu
        const downloadOption = dashboard.frame.getByText('Download', { exact: true });
        await expect(downloadOption).toBeVisible();

        await page.keyboard.press('Escape');

        //Hover
        await actionsBtn.hover();
        console.log('[MOUSE] Hover performed');

        //Double-click (using POM)
        await dashboard.openDateFilterWithMouse();

        console.log('[MOUSE] Mouse operations verified successfully');

    });

});