const path = require('path');
const fs = require('fs');

async function publishTwitter(page, postData, config, campaignId = 'active') {
  console.log('\n========================================');
  console.log('🐦 [Twitter/X Publisher] Starting dispatch...');
  console.log('========================================');

  const twitterConf = config.platforms?.twitter || {};
  const composeUrl = twitterConf.composeUrl || 'https://x.com/compose/post';
  const profileUrl = twitterConf.profileUrl || `https://x.com/${twitterConf.username || 'home'}`;
  const timestamp = Date.now();
  const proofDir = path.resolve(__dirname, '..', 'proofs');
  fs.mkdirSync(proofDir, { recursive: true });

  const rawCopy = postData.copy || '';
  // Ensure trailing space so Twitter typeahead hashtag autocomplete dropdown does not block Post button
  const copy = rawCopy.endsWith(' ') ? rawCopy : `${rawCopy} `;
  const mediaPath = postData.resolvedMedia || postData.media;

  try {
    console.log(`[Twitter/X] Navigating to compose: ${composeUrl}`);
    await page.goto(composeUrl, { waitUntil: 'domcontentloaded', timeout: config.timeouts?.navigationMs || 45000 });
    await page.waitForTimeout(4000);

    // Dismiss ad preference modals if present
    const adModal = await page.$('button:has-text("Keep less relevant ads"), button:has-text("Turn on personalized ads")');
    if (adModal) {
      console.log('[Twitter/X] Dismissing ad preference modal...');
      await adModal.click().catch(() => {});
      await page.waitForTimeout(1500);
    }

    // Locate tweet textbox
    console.log('[Twitter/X] Locating tweet compose area...');
    const tweetBox = await page.waitForSelector('div[data-testid="tweetTextarea_0"]', { 
      timeout: config.timeouts?.elementWaitMs || 15000 
    });
    await tweetBox.click({ force: true });
    await page.waitForTimeout(500);

    // Insert tweet copy
    console.log('[Twitter/X] Typing post copy...');
    await page.keyboard.insertText(copy);
    await page.waitForTimeout(1500);

    // Attach media if provided
    if (mediaPath) {
      const singlePath = Array.isArray(mediaPath) ? mediaPath[0] : mediaPath;
      if (fs.existsSync(singlePath)) {
        console.log(`[Twitter/X] Attaching media asset: ${singlePath}`);
        const fileInput = await page.waitForSelector('input[data-testid="fileInput"]', { 
          timeout: config.timeouts?.elementWaitMs || 10000 
        });
        await fileInput.setInputFiles([singlePath]);
        console.log('[Twitter/X] Media attached. Waiting for preview processing...');
        await page.waitForTimeout(config.timeouts?.uploadProcessingMs || 6000);
      } else {
        console.warn(`[Twitter/X] Media path not found on disk: ${singlePath}`);
      }
    }

    // Dismiss typeahead dropdown if open
    const typeahead = await page.$('div[data-testid="typeaheadDropdown"]');
    if (typeahead) {
      console.log('[Twitter/X] Defusing typeahead popover...');
      await page.click('div[aria-label="Everyone can reply"], span:has-text("Everyone can reply")').catch(() => {});
      await page.waitForTimeout(500);
    }

    // Locate and wait up to 90s for Post button to enable (video uploads can take 30-75s)
    const postBtn = await page.waitForSelector('button[data-testid="tweetButton"]', { 
      timeout: config.timeouts?.elementWaitMs || 10000 
    });

    let isDisabled = true;
    for (let s = 0; s < 90; s++) {
      isDisabled = (await postBtn.getAttribute('aria-disabled')) === 'true';
      if (!isDisabled) break;
      await page.waitForTimeout(1000);
    }
    if (isDisabled) {
      throw new Error('Twitter Post button is disabled. Post text may exceed 280 characters or media failed to process.');
    }

    console.log('[Twitter/X] Clicking Post button...');
    await postBtn.click({ force: true });
    await page.waitForTimeout(config.timeouts?.postSubmissionMs || 8000);

    // Verify submission on live profile
    console.log(`[Twitter/X] Verifying live tweet at: ${profileUrl}`);
    await page.goto(profileUrl, { waitUntil: 'domcontentloaded', timeout: 35000 });
    await page.waitForTimeout(5000);

    // Extract latest tweet URL from profile timeline
    const matchUrl = await page.evaluate(() => {
      const link = document.querySelector('article a[href*="/status/"]');
      return link ? link.href : null;
    });

    const proofFilename = `twitter_${campaignId}_${timestamp}.png`;
    const proofPath = path.join(proofDir, proofFilename);
    await page.screenshot({ path: proofPath });
    console.log(`[Twitter/X] Live screenshot proof saved: ${proofFilename}`);

    return {
      platform: 'twitter',
      status: 'PUBLISHED',
      liveUrl: matchUrl,
      proofFile: proofFilename,
      proofPath: proofPath,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    console.error(`❌ [Twitter/X Error]: ${error.message}`);
    const errorFilename = `twitter_error_${timestamp}.png`;
    const errorPath = path.join(proofDir, errorFilename);
    await page.screenshot({ path: errorPath }).catch(() => {});

    return {
      platform: 'twitter',
      status: 'ERROR',
      error: error.message,
      proofFile: errorFilename,
      proofPath: errorPath,
      timestamp: new Date().toISOString()
    };
  }
}

module.exports = { publishTwitter };
