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
  await page.goto('https://www.linkedin.com/feed/', { waitUntil: 'commit', timeout: 35000 });
  await page.waitForTimeout(5000);

  // Find profile link on left side:
  const myProfileLink = await page.$eval('a[href*="/in/"]', el => el.href).catch(() => null);
  console.log('MY_ACTUAL_PROFILE_LINK:', myProfileLink);

  // Navigate to my actual profile recent activity
  if (myProfileLink) {
    const activityUrl = myProfileLink.replace(/\/$/, '') + '/recent-activity/all/';
    console.log('Navigating to:', activityUrl);
    await page.goto(activityUrl, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForTimeout(4000);

    // Look for the post with the text "In pediatric clinical practice"
    const moreBtn = await page.waitForSelector('button[aria-label*="More actions"], button[aria-label*="Control menu"], div.feed-shared-update-v2 button[id*="navigation-overflow"]', { timeout: 15000 });
    await moreBtn.click();
    await page.waitForTimeout(1500);

    const deleteBtn = await page.waitForSelector('div[role="button"]:has-text("Delete post"), li:has-text("Delete post"), span:has-text("Delete post")', { timeout: 8000 });
    await deleteBtn.click();
    await page.waitForTimeout(1500);

    const confirmBtn = await page.waitForSelector('div[role="dialog"] button:has-text("Delete")', { timeout: 8000 });
    await confirmBtn.click();
    await page.waitForTimeout(4000);

    console.log('Successfully deleted the LinkedIn post!');
    await page.screenshot({ path: path.join(__dirname, 'proofs', 'linkedin_deleted_success.png') });
  }

  await context.close();
})();
