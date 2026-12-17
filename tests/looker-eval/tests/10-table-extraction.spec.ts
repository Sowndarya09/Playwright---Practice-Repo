import { test } from '@playwright/test';
import { LookerDashboardPage } from '../pages/LookerDashboardPage';

test.describe('10 - Table Data Extraction', () => {

  test('Extract data from Report Builder table', async ({ page }) => {

    const dashboard = new LookerDashboardPage(page);

    //Login
    await dashboard.login();
    console.log('[STEP] Logged in');

    //Navigate
    await dashboard.navigate();

    //Open Report Builder
    await dashboard.openReportBuilder();
    console.log('[STEP] Navigated to dashboard');

    //Extract table data
    await dashboard.extractTableData();

    console.log('[STEP] Table extraction completed');

  });

});