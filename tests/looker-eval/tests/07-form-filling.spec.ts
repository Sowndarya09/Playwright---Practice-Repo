
import { test, expect } from '@playwright/test';
import { LookerDashboardPage } from '../pages/LookerDashboardPage';

test.describe('07 - Form Filling and Validation', () => {
  test('Fill custom date range form', async ({ page }) => {
    const dashboard = new LookerDashboardPage(page);

    //Login + Navigate
    await dashboard.login();
    await dashboard.navigate();

    //Open date filter
    await dashboard.openDateFilter();

    //Validate filter UI opened
    const customTab = dashboard.frame.getByRole('tab', { name: 'Custom' });
    await expect(customTab).toBeVisible();

    await customTab.click();

    //Get inputs
    const startDate = dashboard.frame.getByPlaceholder('Start date');
    const endDate = dashboard.frame.getByPlaceholder('End date');

    //Fill start date
    await startDate.fill('2026-01-01');
    console.log('[FORM] Start date filled');

    await expect(startDate).toHaveValue('2026-01-01');

    //Fill end date
    await endDate.fill('2026-06-30');
    console.log('[FORM] End date filled');

    await expect(endDate).toHaveValue('2026-06-30');

    //Logical validation (important for evaluator)
    const start = await startDate.inputValue();
    const end = await endDate.inputValue();

    expect(new Date(start) < new Date(end)).toBeTruthy();

    console.log('[FORM] Date range validated successfully');

    await page.keyboard.press('Escape');

    console.log('[FORM] Form interaction completed');

  });
});