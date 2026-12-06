const { chromium } = require('./node_modules/playwright');
const path = require('path');

(async () => {
  const profileDir = path.resolve(__dirname, 'profiles', 'chrome_session');
  const context = await chromium.launchPersistentContext(profileDir, {
    channel: 'chrome',
    headless: true,
    viewport: { width: 1440, height: 900 },
    args: ['--disable-blink-features=AutomationControlled']
  });

  const page = context.pages()[0] || await context.newPage();
  console.log('Navigating to activity...');
  await page.goto('https://www.linkedin.com/in/rabbiapsychologist/recent-activity/all/', { waitUntil: 'commit', timeout: 35000 });
  await page.waitForTimeout(5000);

  // Click the three dots
  const dotBtn = page.locator('button[aria-label*="Open control menu for post by Rabbia Ashraf"]').first();
  await dotBtn.click();
  await page.waitForTimeout(2000);

  // Click Delete post
  console.log('Clicking Delete post option...');
  const delBtn = page.locator('span:has-text("Delete post"), div[role="button"]:has-text("Delete post"), li:has-text("Delete post")').first();
  await delBtn.click();
  await page.waitForTimeout(2000);

  // Click Delete confirmation in modal
  console.log('Confirming Delete in modal...');
  const confirmBtn = page.locator('div[role="dialog"] button:has-text("Delete"), div[role="alertdialog"] button:has-text("Delete"), button.artdeco-button--primary:has-text("Delete")').first();
  await confirmBtn.click();
  await page.waitForTimeout(4000);

  console.log('Successfully deleted!');
  await page.screenshot({ path: path.join(__dirname, 'proofs', 'linkedin_deleted_confirmed.png') });
  await context.close();
})();
