const path = require('path');
const fs = require('fs');

async function publishLinkedIn(page, postData, config, campaignId = 'active') {
  console.log('\n========================================');
  console.log('💼 [LinkedIn Publisher] Starting dispatch...');
  console.log('========================================');

  const timestamp = Date.now();
  const proofDir = path.resolve(__dirname, '..', 'proofs');
  fs.mkdirSync(proofDir, { recursive: true });

  const copy = postData.copy || '';
  const mediaPath = postData.resolvedMedia || postData.media;
  const isCompany = postData.author === 'company' || postData.target === 'company' || campaignId.includes('company');

  console.log(`[LinkedIn] Target Profile: ${isCompany ? 'Company Page (Rabbiapsychologist)' : 'Personal Profile (Rabbia Ashraf)'}`);

  try {
    const feedUrl = 'https://www.linkedin.com/feed/';
    console.log(`[LinkedIn] Navigating to: ${feedUrl}`);
    await page.goto(feedUrl, { waitUntil: 'domcontentloaded', timeout: config.timeouts?.navigationMs || 45000 });
    await page.waitForTimeout(4000);

    // Dismiss existing draft or modal if open
    const dismissBtn = await page.$('button[aria-label="Dismiss"], button[aria-label="Close"]');
    if (dismissBtn) {
      console.log('[LinkedIn] Dismissing open modal...');
      await dismissBtn.click().catch(() => {});
      await page.waitForTimeout(1000);
      const discardBtn = await page.$('button:has-text("Discard")');
      if (discardBtn) await discardBtn.click().catch(() => {});
      await page.waitForTimeout(2000);
    }

    // Click Start a post button
    console.log('[LinkedIn] Clicking Start a post...');
    const startPostBtn = await page.waitForSelector('p:has-text("Start a post"), button:has-text("Start a post"), [aria-label*="Start a post"], [role="button"]:has-text("Start a post")', { 
      timeout: config.timeouts?.elementWaitMs || 15000 
    });
    await startPostBtn.click({ force: true });
    await page.waitForTimeout(2500);

    // If company post, switch author
    if (isCompany) {
      console.log('[LinkedIn] Switching author to Company Page (Rabbiapsychologist)...');
      const authorBtn = await page.waitForSelector('div[role="button"][aria-label*="Rabbia Ashraf"], button:has-text("Rabbia Ashraf")', { timeout: 8000 });
      await authorBtn.click();
      await page.waitForTimeout(1500);

      // Locate Rabbiapsychologist text and mouse click center
      const companyTarget = await page.locator('p:text-is("Rabbiapsychologist"), span:text-is("Rabbiapsychologist"), div:text-is("Rabbiapsychologist")').first();
      const box = await companyTarget.boundingBox();
      if (box) {
        await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
        console.log('[LinkedIn] Selected Rabbiapsychologist from author menu.');
        await page.waitForTimeout(2000);
      } else {
        console.warn('[LinkedIn] Could not locate Rabbiapsychologist bounding box, trying DOM fallback...');
        await page.evaluate(() => {
          const els = Array.from(document.querySelectorAll('*')).filter(e => (e.innerText || '').trim() === 'Rabbiapsychologist');
          if (els.length > 0) els[0].click();
        });
        await page.waitForTimeout(2000);
      }
    }

    // Attach media if provided
    if (mediaPath) {
      const singlePath = Array.isArray(mediaPath) ? mediaPath[0] : mediaPath;
      if (fs.existsSync(singlePath)) {
        console.log(`[LinkedIn] Attaching media: ${singlePath}`);
        const [fileChooser] = await Promise.all([
          page.waitForEvent('filechooser', { timeout: 15000 }),
          page.click('button[aria-label="Media"], button[aria-label="Add media"], button[aria-label="Add photo"]')
        ]);
        await fileChooser.setFiles(singlePath);
        console.log('[LinkedIn] Media selected. Waiting for upload preview...');
        await page.waitForTimeout(config.timeouts?.uploadProcessingMs || 6000);

        // Wait up to 45s for video preview / Next button to become enabled (LinkedIn uses <dialog open> or div[role="dialog"])
        const nextBtn = await page.waitForSelector('dialog[open] button:has-text("Next"), div[role="dialog"] button:has-text("Next")', { timeout: 25000 }).catch(() => null);
        if (nextBtn) {
          for (let w = 0; w < 45; w++) {
            if (!(await nextBtn.isDisabled())) break;
            await page.waitForTimeout(1000);
          }
          console.log('[LinkedIn] Proceeding through media modal Next step...');
          await nextBtn.click();
          await page.waitForTimeout(3000);
        }
      } else {
        console.warn(`[LinkedIn] Media file not found: ${singlePath}`);
      }
    }

    // Locate rich text editor inside share modal
    console.log('[LinkedIn] Inserting post copy into editor...');
    const editor = await page.waitForSelector('div[role="dialog"] div[role="textbox"], dialog[open] div[role="textbox"], div[role="textbox"]', { 
      timeout: config.timeouts?.elementWaitMs || 15000 
    });
    await editor.click();
    await page.waitForTimeout(500);
    await page.keyboard.insertText(copy);
    await page.waitForTimeout(2500);

    // Locate exact Post submit button (exact text "Post", never "Post to Anyone")
    console.log('[LinkedIn] Waiting for Post submit button to enable...');
    const postBtnLoc = page.locator('button').filter({ hasText: /^Post$/ }).last();
    await postBtnLoc.waitFor({ state: 'visible', timeout: config.timeouts?.elementWaitMs || 15000 });
    for (let w = 0; w < 60; w++) {
      const disabled = await postBtnLoc.isDisabled().catch(() => false);
      if (!disabled) break;
      await page.waitForTimeout(1000);
    }
    await page.screenshot({ path: path.join(proofDir, `linkedin_debug_before_post_${timestamp}.png`) }).catch(() => {});
    console.log('[LinkedIn] Clicking Post submit...');
    await postBtnLoc.click();

    // Poll for modal close (give LinkedIn up to 45s to finalize video upload)
    console.log('[LinkedIn] Waiting for post completion dialog to close...');
    let closed = false;
    for (let s = 1; s <= 45; s++) {
      await page.waitForTimeout(1000);
      const editorVisible = await page.$('div[role="textbox"]');
      if (!editorVisible) {
        console.log(`[LinkedIn] Post submitted successfully! Dialog closed at ${s}s.`);
        closed = true;
        break;
      }
    }
    await page.waitForTimeout(6000);
    if (!closed) {
      console.warn('[LinkedIn] Warning: Dialog did not close automatically within 35s.');
    }

    // Capture live proof on recent activity
    await page.waitForTimeout(4000);
    await page.goto('https://www.linkedin.com/in/rabbiapsychologist/recent-activity/all/', { waitUntil: 'domcontentloaded', timeout: 35000 }).catch(() => {});
    await page.waitForTimeout(5000);

    const proofFilename = `linkedin_${campaignId}_${timestamp}.png`;
    const proofPath = path.join(proofDir, proofFilename);
    await page.screenshot({ path: proofPath, fullPage: false });
    console.log(`[LinkedIn] Live screenshot proof saved: ${proofFilename}`);

    // Copy to artifact directory for easy user inspection
    const artifactDir = 'C:\\Users\\rabbi\\.gemini\\antigravity\\brain\\0dd652e6-70e0-45a2-aeef-000ae5badc08';
    if (fs.existsSync(artifactDir)) {
      const artifactProof = path.join(artifactDir, proofFilename);
      fs.copyFileSync(proofPath, artifactProof);
      console.log(`[LinkedIn] Copied proof to artifact directory: ${artifactProof}`);
    }

    return {
      platform: 'linkedin',
      status: 'PUBLISHED',
      target: isCompany ? 'company' : 'personal',
      proofFile: proofFilename,
      proofPath: proofPath,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    console.error(`❌ [LinkedIn Error]: ${error.message}`);
    const errorFilename = `linkedin_error_${timestamp}.png`;
    const errorPath = path.join(proofDir, errorFilename);
    await page.screenshot({ path: errorPath }).catch(() => {});

    return {
      platform: 'linkedin',
      status: 'ERROR',
      error: error.message,
      proofFile: errorFilename,
      proofPath: errorPath,
      timestamp: new Date().toISOString()
    };
  }
}

module.exports = { publishLinkedIn };
