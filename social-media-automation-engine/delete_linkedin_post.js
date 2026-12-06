const { chromium } = require('./node_modules/playwright');
const path = require('path');

(async () => {
  const profileDir = path.resolve(__dirname, 'profiles', 'chrome_session');
  console.log('[LinkedIn Delete] Launching browser...');
  const context = await chromium.launchPersistentContext(profileDir, {
    channel: 'chrome',
    headless: true,
    viewport: { width: 1440, height: 900 },
    args: ['--disable-blink-features=AutomationControlled']
  });

  const page = context.pages()[0] || await context.newPage();

  try {
    console.log('[LinkedIn Delete] Navigating to recent activity...');
    await page.goto('https://www.linkedin.com/in/rabbia-ashraf/recent-activity/all/', { waitUntil: 'commit', timeout: 35000 });
    await page.waitForTimeout(6000);

    // Look for the first post's more options button
    console.log('[LinkedIn Delete] Finding first post options button...');
    const moreBtn = await page.waitForSelector('button[aria-label*="More actions"], button[aria-label*="Control menu"]', { timeout: 15000 });
    await moreBtn.click();
    await page.waitForTimeout(2000);

    // In dropdown, click Delete post
    console.log('[LinkedIn Delete] Clicking Delete post...');
    const deleteBtn = await page.waitForSelector('div[role="button"]:has-text("Delete post"), li:has-text("Delete post"), span:has-text("Delete post")', { timeout: 10000 });
    await deleteBtn.click();
    await page.waitForTimeout(2000);

    // Confirm in modal
    console.log('[LinkedIn Delete] Confirming in modal...');
    const confirmBtn = await page.waitForSelector('div[role="dialog"] button:has-text("Delete")', { timeout: 10000 });
    await confirmBtn.click();
    await page.waitForTimeout(5000);

    console.log('[LinkedIn Delete] Successfully deleted LinkedIn post!');
    await page.screenshot({ path: path.join(__dirname, 'proofs', 'linkedin_post_deleted_proof.png') });
  } catch (err) {
    console.error('[LinkedIn Delete Error]:', err.message);
    await page.screenshot({ path: path.join(__dirname, 'proofs', 'linkedin_delete_error.png') });
  } finally {
    await context.close();
  }
})();
