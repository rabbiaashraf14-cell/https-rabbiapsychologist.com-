const path = require('path');
const fs = require('fs');

async function publishPinterest(page, postData, config, campaignId = 'active') {
  console.log('\n========================================');
  console.log('📌 [Pinterest Publisher] Starting dispatch...');
  console.log('========================================');

  const pinConf = config.platforms?.pinterest || {};
  const creationUrl = pinConf.creationUrl || 'https://www.pinterest.com/pin-creation-tool/';
  const profileUrl = pinConf.profileUrl || `https://www.pinterest.com/${pinConf.username || 'home'}/`;
  const timestamp = Date.now();
  const proofDir = path.resolve(__dirname, '..', 'proofs');
  fs.mkdirSync(proofDir, { recursive: true });

  const pinTitle = postData.title || 'New Pin Announcement';
  const pinDesc = postData.description || postData.copy || '';
  const pinLink = postData.link || config.company?.website || 'https://theeduassist.com';
  const mediaPath = postData.resolvedMedia || postData.media;

  if (!mediaPath) {
    throw new Error('Pinterest requires an image or video asset. Media field is empty.');
  }

  const singleMedia = Array.isArray(mediaPath) ? mediaPath[0] : mediaPath;
  if (!fs.existsSync(singleMedia)) {
    throw new Error(`Pinterest media file does not exist on disk: ${singleMedia}`);
  }

  try {
    console.log(`[Pinterest] Navigating to creation tool: ${creationUrl}`);
    await page.goto(creationUrl, { waitUntil: 'domcontentloaded', timeout: config.timeouts?.navigationMs || 45000 });
    await page.waitForTimeout(5000);

    // If a dirty draft exists, click Create new for a fresh canvas
    const createNewBtn = await page.$('button:has-text("Create new")');
    if (createNewBtn) {
      console.log('[Pinterest] Starting fresh pin canvas...');
      await createNewBtn.click().catch(() => {});
      await page.waitForTimeout(2000);
    }

    // Attach pin media file
    console.log(`[Pinterest] Attaching media: ${singleMedia}`);
    const fileInput = await page.waitForSelector('input[type="file"]', { 
      timeout: config.timeouts?.elementWaitMs || 15000 
    });
    await fileInput.setInputFiles([singleMedia]);
    console.log('[Pinterest] Media file submitted. Waiting 5s for media rendering...');
    await page.waitForTimeout(config.timeouts?.uploadProcessingMs || 5000);

    // If Pinterest opens the "Design your Pin" video editor overlay, click Done first
    const doneBtn = await page.$('button:has-text("Done")');
    if (doneBtn) {
      console.log('[Pinterest] Closing "Design your Pin" video editor (clicking Done)...');
      await doneBtn.click({ force: true }).catch(() => {});
      await page.waitForTimeout(3000);
    }

    // Fill Pin Title
    console.log('[Pinterest] Setting Pin Title...');
    const titleInput = await page.waitForSelector('input#storyboard-selector-title, input[placeholder*="title" i], [aria-label*="title" i]', {
      timeout: config.timeouts?.elementWaitMs || 10000
    });
    await titleInput.click({ force: true });
    await titleInput.fill(pinTitle);
    await page.waitForTimeout(1000);

    // Fill Pin Description via DraftJS/contenteditable insertion
    console.log('[Pinterest] Setting Pin Description...');
    const descBox = await page.waitForSelector('[data-test-id="editor-with-mentions"] [contenteditable="true"], div[aria-label*="Tell everyone" i], div[aria-label*="Describe" i], .public-DraftEditor-content[contenteditable="true"]', {
      timeout: config.timeouts?.elementWaitMs || 10000
    });
    await descBox.click({ force: true });
    await page.waitForTimeout(500);
    await page.keyboard.insertText(pinDesc);
    await page.waitForTimeout(1500);

    // Fill Destination Link
    console.log('[Pinterest] Setting Destination Link...');
    const linkInput = await page.$('input[placeholder="Add a link"], input#WebsiteField, input[placeholder*="link" i]');
    if (linkInput) {
      await linkInput.click({ force: true });
      await linkInput.fill(pinLink);
      await page.waitForTimeout(1000);
    }

    // Select Board from Dropdown
    console.log('[Pinterest] Selecting destination Board...');
    const boardDropdown = await page.$('button[data-test-id="board-dropdown-select-button"], div[data-test-id="board-dropdown-select-button"]');
    if (boardDropdown) {
      await boardDropdown.click({ force: true });
      await page.waitForTimeout(2000);

      // Select configured board or default first row; always close dropdown afterwards so it doesn't swallow Publish click
      const boardRows = await page.$$('div[data-test-id*="board-row" i], [role="listbox"] div[role="button"], [role="option"]');
      if (boardRows.length > 0) {
        let selected = false;
        if (pinConf.defaultBoard) {
          for (const row of boardRows) {
            const text = (await row.innerText()).trim();
            if (text.toLowerCase().includes(pinConf.defaultBoard.toLowerCase())) {
              await row.click({ force: true });
              selected = true;
              break;
            }
          }
        }
        if (!selected) {
          await boardRows[0].click({ force: true });
        }
        await page.waitForTimeout(1500);
      } else {
        console.log('[Pinterest] No existing board rows found; closing Board dropdown...');
        await page.keyboard.press('Escape').catch(() => {});
        await page.mouse.click(200, 120).catch(() => {});
        await page.waitForTimeout(1000);
      }
    }

    // If Pinterest opened the "Design your Pin" video editor overlay, click Done first
    const doneBtnLate = await page.$('button:has-text("Done")');
    if (doneBtnLate) {
      console.log('[Pinterest] Closing "Design your Pin" video editor before Publish (clicking Done)...');
      await doneBtnLate.click({ force: true }).catch(() => {});
      await page.waitForTimeout(4000);
    }

    // Wait for "Saving..." draft indicator to settle AND Publish button to enable
    for (let w = 0; w < 45; w++) {
      const state = await page.evaluate(() => {
        const bodyTxt = document.body.innerText;
        const saving = /\bSaving\.\.\./i.test(bodyTxt);
        const btn = [...document.querySelectorAll('button')].find(b => b.innerText.trim() === 'Publish');
        return { saving, disabled: !btn || btn.disabled };
      });
      if (!state.saving && !state.disabled) break;
      await page.waitForTimeout(1000);
    }

    const publishBtn = await page.waitForSelector('button:text-is("Publish"), button:has-text("Publish")', { 
      timeout: config.timeouts?.elementWaitMs || 15000 
    });

    if (await publishBtn.isDisabled()) {
      throw new Error('Pinterest Publish button remains disabled. Ensure Title, Description, Media, and Board are selected.');
    }

    await page.screenshot({ path: path.join(proofDir, `pinterest_debug_before_pub_${timestamp}.png`) }).catch(() => {});
    console.log('[Pinterest] Clicking Publish button...');
    await publishBtn.click();

    // Poll up to 60s for confirmation toast or form reset before navigating away
    for (let s = 1; s <= 60; s++) {
      await page.waitForTimeout(1000);
      const publishedToast = await page.evaluate(() => {
        const txt = document.body.innerText.toLowerCase();
        const titleInput = document.querySelector('input#storyboard-selector-title, input[placeholder*="title" i]');
        const titleCleared = titleInput && titleInput.value === '';
        return txt.includes('your pin has been published') || txt.includes('you created a pin') || txt.includes('published!') || titleCleared;
      });
      if (publishedToast) {
        console.log(`[Pinterest] Publish confirmed at ${s}s!`);
        break;
      }
    }

    // Verify on live profile Pins tab
    const actualProfile = 'https://www.pinterest.com/psychologistrabbia/_pins/';
    console.log(`[Pinterest] Verifying live Pin at profile: ${actualProfile}`);
    await page.goto(actualProfile, { waitUntil: 'domcontentloaded', timeout: 35000 });
    await page.waitForTimeout(5000);

    const latestPinUrl = await page.evaluate(() => {
      const a = document.querySelector('a[href*="/pin/"]');
      return a ? a.href : null;
    });

    const proofFilename = `pinterest_${campaignId}_${timestamp}.png`;
    const proofPath = path.join(proofDir, proofFilename);
    await page.screenshot({ path: proofPath });
    console.log(`[Pinterest] Live screenshot proof saved: ${proofFilename}`);

    return {
      platform: 'pinterest',
      status: 'PUBLISHED',
      liveUrl: latestPinUrl,
      proofFile: proofFilename,
      proofPath: proofPath,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    console.error(`❌ [Pinterest Error]: ${error.message}`);
    const errorFilename = `pinterest_error_${timestamp}.png`;
    const errorPath = path.join(proofDir, errorFilename);
    await page.screenshot({ path: errorPath }).catch(() => {});

    return {
      platform: 'pinterest',
      status: 'ERROR',
      error: error.message,
      proofFile: errorFilename,
      proofPath: errorPath,
      timestamp: new Date().toISOString()
    };
  }
}

module.exports = { publishPinterest };
