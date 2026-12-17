import { Page, FrameLocator, Locator, expect } from '@playwright/test';
import { TEST_CONFIG } from '../config/test.config';

export class LookerDashboardPage {
  readonly page: Page;
  readonly frame: FrameLocator;
  readonly loadingSpinner: Locator;
  readonly professionalStandardsTab: Locator;

  constructor(page: Page) {
    this.page = page;
    this.frame = page.frameLocator('iframe.dashboard-embed');

    this.loadingSpinner = page.locator('img[alt="Loading spinner"]')
      .or(page.locator('.loading-spinner'))
      .or(page.locator('[class*="loading"]'));

    this.professionalStandardsTab = page.getByRole('button', { name: 'Professional Standards' });
  }

  // ─── Navigation ───────────────────────────────────────────

  async navigate() {
    //await this.page.pause();
    //Ensure app loads with stored session
    //await this.page.goto(TEST_CONFIG.url);
    await this.page.bringToFront();
    const dashboardHeader = this.page.locator('span.product-name');
    const appSwitcher = this.page.locator('[aut-id="neo-top-navbar-app-switcher-toggle"]');
    const topnavbarAnalyticsLink = this.page.locator('[aut-id="neo-top-navbar-app-switcher-Analytics & Reporting-btn"]');

    await dashboardHeader.click();
    await expect(appSwitcher).toBeVisible({ timeout: 15000 });

    const isVisible = await topnavbarAnalyticsLink.isVisible().catch(() => false);

    if (!isVisible) {
      console.log('[NAV] Opening app switcher menu');

      await appSwitcher.click();
    }

    await expect(topnavbarAnalyticsLink).toBeVisible({ timeout: 15000 });
    await topnavbarAnalyticsLink.click();
    // First wait for any "Loading Analytics Module..." loading screen to disappear
    const loadingModule = this.page.locator('text=Loading Analytics Module')
      .or(this.page.locator('text=Loading'))
      .or(this.page.getByText('Loading Analytics Module...'));
    // Wait for loading indicator to disappear (if it exists)
    await loadingModule.waitFor({ state: 'hidden', timeout: 120000 }).catch(() => {
    });
    // Also wait for any loading spinner to disappear
    await this.loadingSpinner.waitFor({ state: 'hidden', timeout: 60000 }).catch(() => { });
    // Wait for the Report Builder tab to be visible
    await this.professionalStandardsTab.waitFor({ state: 'visible', timeout: 60000 });
    // Click the tab and wait for navigation
    this.professionalStandardsTab.click()
    await this.page.locator('text=Loading').first().waitFor({ state: 'hidden', timeout: 30000 }).catch(() => { });
  }

  async login() {
    await this.page.goto(TEST_CONFIG.baseUrl);
    await this.page.getByLabel('Email').fill(TEST_CONFIG.username);
    await this.page.getByRole('button', { name: /Continue/i }).click();
    const passwordField = this.page.locator('input[type="password"]')
      .or(this.page.locator('#Password'))
      .or(this.page.locator('[name="Password"]'));
    await passwordField.waitFor({ state: 'visible', timeout: 10000 });
    await passwordField.click();
    await passwordField.type(TEST_CONFIG.password, { delay: 50 });
    await this.page.getByRole('button', { name: /Continue/i }).click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  // ─── Date Filter ──────────────────────────────────────────

  async openDateFilter() {
    await this.frame
      .locator('.SortableFilterElement__StyledSortableFilterContainer-sc-1qlzzu6-0 > span > span')
      .click();
  }

  async discoverPresetOptions(): Promise<string[]> {
    await this.page.waitForTimeout(4000);
    await this.frame.getByRole('tab', { name: 'Presets' }).click();
    return await this.frame.getByRole('menuitem').allTextContents();
  }

  async applyPresetFilter(presetLabel: string) {
    await this.frame.getByRole('tab', { name: 'Presets' }).click();
    await this.frame
      .getByRole('menuitem', { name: presetLabel, exact: true })
      .click();
  }

  async applyCustomDateRange(start: string, end: string) {
    await this.frame.getByRole('tab', { name: 'Custom' }).click();
    await this.frame.getByPlaceholder('Start date').fill(start);
    await this.frame.getByPlaceholder('End date').fill(end);
  }

  // ─── Download ─────────────────────────────────────────────

  async openDashboardActions() {
    await this.frame
      .getByRole('button', { name: 'Dashboard actions' })
      .click();
  }

  async downloadReport() {
    await this.openDashboardActions();
    await this.frame.getByText('Download', { exact: true }).click();
    const [newPage] = await Promise.all([
      this.page.context().waitForEvent('page'),
      this.frame
        .getByRole('button', { name: 'Download', exact: true })
        .click(),
    ]);
    await newPage.waitForLoadState();
    const download = await newPage.waitForEvent('download');
    const fileName = download.suggestedFilename();
    console.log(`Downloaded: ${fileName}`);
    await newPage.close();
    await this.page.bringToFront();
    return download;
  }

  // ─── Schedule Delivery ────────────────────────────────────

  async scheduleDelivery(emailAddresses: string) {
    await this.openDashboardActions();

    //Open modal
    await this.frame.getByText('Schedule delivery', { exact: true }).click();

    //Wait for modal via element instead of timeout
    const advancedTab = this.frame.getByText('Advanced options', { exact: true });
    await expect(advancedTab).toBeVisible();

    console.log('[MODAL] Schedule Delivery opened');

    //Fill email addresses
    const emailField = this.frame
      .locator('label:text-is("Email addresses")')
      .locator('..')
      .locator('input[type="text"]');

    await emailField.fill(emailAddresses);
    await emailField.press('Tab');

    console.log('[FORM] Emails entered');

    //Navigate to Advanced tab
    await advancedTab.click();
    console.log('[ADVANCED] Opened Advanced options tab');

    //Checkbox locators
    const expandTablesCheckbox = this.frame.locator('input[name="expandTables"]');
    const singleColumnCheckbox = this.frame.locator('input[name="singleColumnTileLayout"]');

    await expect(expandTablesCheckbox).toBeVisible();
    await expect(singleColumnCheckbox).toBeVisible();

    //check helper logic
    if (!(await expandTablesCheckbox.isChecked())) {
      await expandTablesCheckbox.check();
      console.log('[CHECKBOX] expandTables checked');
    }

    if (!(await singleColumnCheckbox.isChecked())) {
      await singleColumnCheckbox.check();
      console.log('[CHECKBOX] singleColumnTileLayout checked');
    }

    //Assertions
    await expect(expandTablesCheckbox).toBeChecked();
    await expect(singleColumnCheckbox).toBeChecked();

    console.log('[CHECKBOX] All validations passed');

    //Save flow
    await this.frame.getByRole('button', { name: 'Save' }).click();

    const doneButton = this.frame.getByRole('button', { name: 'Done' });
    await expect(doneButton).toBeVisible();

    await doneButton.click();

    console.log('[SAVE] Schedule delivery saved successfully');
  }


  // ─── Screenshot ───────────────────────────────────────────

  async takeScreenshot(name: string) {
    await this.page.screenshot({
      path: `screenshots/${name}.png`,
      fullPage: true,
    });
    console.log(`Screenshot saved: ${name}.png`);
  }

  // ─── Navigate to Report Builder ─────────────────────────

  async openReportBuilder() {
    const reportBuilderTab = this.page.locator(
      '[aut-id="sub-Navbar-Report Builder"]'
    );

    await expect(reportBuilderTab).toBeVisible();
    await reportBuilderTab.click();

    console.log('[NAV] Navigated to Report Builder');

  }

  // ─── Extract Table Data ────────────────────────────────

  async extractTableData() {


    const rows = this.page.locator('tr.k-master-row');

    //Wait for rows to exist
    await rows.first().waitFor({ state: 'attached', timeout: 30000 });

    const rowCount = await rows.count();
    console.log(`[TABLE] Total data rows found: ${rowCount}`);

    if (rowCount === 0) {
      throw new Error('❌ No data rows found');
    }

    const validRows: string[][] = [];

    for (let i = 1; i < rowCount; i++) {
      const row = rows.nth(i);
      const text = (await row.innerText()).trim();

      if (!text || text.includes('No records available')) continue;

      const cells = row.locator('td');
      const values = await cells.allTextContents();

      validRows.push(values);
    }

    // Handle empty dataset
    if (validRows.length === 0) {
      console.log('[TABLE] No valid data rows found - empty state handled ✅');
      return;
    }

    const maxRows = Math.min(validRows.length, 5);

    for (let i = 0; i < maxRows; i++) {
      console.log(`[ROW ${i + 1}]`, validRows[i]);
    }

    console.log('[TABLE] Data extraction complete ✅');


  }

  // ─── Open Date Filter (Mouse Actions) ───────────────────────────

  async openDateFilterWithMouse() {

    //Stable locator using visible text
    const filter = this.frame.getByText('Year To Date', { exact: true });

    await expect(filter).toBeVisible();

    //Hover
    await filter.hover();
    console.log('[MOUSE] Hover on date filter');


    const box = await filter.boundingBox();

    if (box) {
      await this.page.mouse.move(
        box.x + box.width / 2,
        box.y + box.height / 2
      );
      console.log('[MOUSE] Mouse move performed');
    }


    //Double click
    await filter.click();
    console.log('click on date filter');

    //Validate filter panel opens
    const presetsTab = this.frame.getByRole('tab', { name: 'Presets' });
    await expect(presetsTab).toBeVisible();

    console.log('[MOUSE] Date filter panel opened successfully');

    //Close panel
    await this.page.keyboard.press('Escape');
  }

}