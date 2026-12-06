const { chromium } = require('../social-media-automation-engine/node_modules/playwright');
const path = require('path');
const fs = require('fs');

(async () => {
  const profileDir = path.resolve('social-media-automation-engine', 'profiles', 'chrome_session');
  const context = await chromium.launchPersistentContext(profileDir, {
    channel: 'chrome',
    headless: true,
    viewport: { width: 1440, height: 1100 },
    args: ['--disable-blink-features=AutomationControlled']
  });

  const page = context.pages()[0] || await context.newPage();
  console.log('Navigating to activity feed...');
  await page.goto('https://www.linkedin.com/in/rabbiapsychologist/recent-activity/all/', { waitUntil: 'commit', timeout: 35000 });
  await page.waitForTimeout(6000);

  // Take full desktop activity screenshot
  const proofDir = path.resolve('social-media-automation-engine', 'proofs');
  const artifactDir = 'C:\\Users\\rabbi\\.gemini\\antigravity\\brain\\016cc8b1-9141-4d0c-abcd-a4da2fd98e31';

  // 1. Full feed view
  const feedScreenshotPath = path.join(proofDir, 'linkedin_live_refined_post_feed.png');
  await page.screenshot({ path: feedScreenshotPath, fullPage: false });
  console.log('Feed screenshot saved:', feedScreenshotPath);

  // 2. Specific post card close-up
  const postElement = await page.$('div.feed-shared-update-v2, li.profile-creator-shared-feed-update__container');
  if (postElement) {
    const cardScreenshotPath = path.join(proofDir, 'linkedin_live_refined_post_card.png');
    await postElement.screenshot({ path: cardScreenshotPath });
    console.log('Post card close-up saved:', cardScreenshotPath);
    if (fs.existsSync(artifactDir)) {
      fs.copyFileSync(cardScreenshotPath, path.join(artifactDir, 'linkedin_live_refined_post_card.png'));
    }
  }

  if (fs.existsSync(artifactDir)) {
    fs.copyFileSync(feedScreenshotPath, path.join(artifactDir, 'linkedin_live_refined_post_feed.png'));
  }

  await context.close();
})();
