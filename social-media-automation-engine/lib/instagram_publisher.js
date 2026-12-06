const path = require('path');
const fs = require('fs');
const { execSync } = require('child_process');

function quoteWinArg(arg) {
  const s = String(arg);
  return /[\s"&|<>^()]/.test(s) ? `"${s.replace(/"/g, '\\"')}"` : s;
}

function runGdrive(args) {
  const cmd = `gdrive ${args.map(quoteWinArg).join(' ')}`;
  return execSync(cmd, {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
    timeout: 120000
  }).trim();
}

function parseGdriveId(output) {
  if (!output) return null;
  try {
    const parsed = JSON.parse(output);
    if (Array.isArray(parsed) && parsed[0]?.id) return parsed[0].id;
    if (parsed?.id) return parsed.id;
  } catch (_) {}
  const match = output.match(/\(ID:\s*([A-Za-z0-9_-]+)\)/i);
  return match ? match[1] : null;
}

function uploadHandoffToGoogleDrive(filesToUpload, igConf, campaignId) {
  const folderName = igConf.driveFolderName || 'Instagram Reels Ready';
  let rootFolderId = igConf.driveFolderId || null;

  try {
    if (!rootFolderId) {
      const searchOut = runGdrive(['readonly', 'search', '--name-exact', folderName, '--type', 'folder', '--json']);
      rootFolderId = parseGdriveId(searchOut);
      if (!rootFolderId) {
        const mkdirOut = runGdrive(['mutate', 'mkdir', folderName, '--json']);
        rootFolderId = parseGdriveId(mkdirOut);
      }
    }

    if (!rootFolderId) {
      throw new Error(`Could not resolve or create Google Drive folder "${folderName}".`);
    }

    // Check if campaign subfolder already exists inside rootFolderId
    const lsRootOut = runGdrive(['readonly', 'ls', rootFolderId, '--json']);
    let existingItems = [];
    try {
      existingItems = JSON.parse(lsRootOut) || [];
    } catch (_) {}

    let campaignFolder = existingItems.find(
      item => item.name === campaignId && item.mimeType === 'application/vnd.google-apps.folder'
    );
    let campaignFolderId = campaignFolder?.id;

    if (!campaignFolderId) {
      const mkSubOut = runGdrive(['mutate', 'mkdir', campaignId, '--parent', rootFolderId, '--json']);
      campaignFolderId = parseGdriveId(mkSubOut);
    }

    if (!campaignFolderId) {
      throw new Error(`Could not create campaign subfolder "${campaignId}" in Google Drive.`);
    }

    // List existing files in campaign subfolder so re-runs update in place instead of duplicating
    const lsSubOut = runGdrive(['readonly', 'ls', campaignFolderId, '--json']);
    let subItems = [];
    try {
      subItems = JSON.parse(lsSubOut) || [];
    } catch (_) {}

    const uploadedFiles = [];
    for (const filePath of filesToUpload) {
      const fileName = path.basename(filePath);
      const existing = subItems.find(item => item.name === fileName);
      if (existing?.id) {
        console.log(`[Google Drive] Updating existing file: ${fileName}`);
        runGdrive(['mutate', 'update', existing.id, filePath]);
        uploadedFiles.push({ name: fileName, id: existing.id, action: 'updated' });
      } else {
        console.log(`[Google Drive] Uploading new file: ${fileName}`);
        const upOut = runGdrive(['mutate', 'upload', filePath, '--parent', campaignFolderId, '--json']);
        const newId = parseGdriveId(upOut);
        uploadedFiles.push({ name: fileName, id: newId, action: 'uploaded' });
      }
    }

    const driveUrl = `https://drive.google.com/drive/folders/${campaignFolderId}`;
    console.log(`[Google Drive] Package synced! Folder URL: ${driveUrl}`);
    return {
      status: 'UPLOADED',
      rootFolderId,
      campaignFolderId,
      driveUrl,
      uploadedFiles
    };
  } catch (err) {
    console.warn(`[Google Drive] Auto-upload skipped/failed (${err.message}). Local handoff files remain saved on disk.`);
    return {
      status: 'LOCAL_ONLY',
      error: err.message
    };
  }
}

function extractHashtagsAndBody(caption) {
  const matches = caption.match(/#[A-Za-z0-9_]+/g) || [];
  const hashtags = [...new Set(matches)].join(' ');
  const body = caption
    .split('\n')
    .filter(line => !/^\s*(#[A-Za-z0-9_]+\s*)+$/.test(line))
    .join('\n')
    .trim();
  return { body, hashtags };
}

function detectMediaType(files) {
  const hasVideo = files.some(f => /\.(mp4|mov|m4v|webm)$/i.test(f));
  if (hasVideo) return 'Reel';
  if (files.length > 1) return 'Carousel';
  return 'Feed Post';
}

function buildSettingsSection(mediaType, postData) {
  const custom = postData.settings || {};
  const shareToFeed = custom.shareToFeed ?? 'ON (Also share to Feed so it appears on your main profile grid)';
  const aspectRatio = custom.aspectRatio || (mediaType === 'Reel' ? '9:16 Vertical (1080x1920)' : '4:5 Portrait / 1:1 Square');
  const topics = Array.isArray(custom.topics) && custom.topics.length > 0
    ? custom.topics.join(', ')
    : 'Parenting, Mental Health, Child Development / Education (pick up to 3)';
  const location = custom.location || 'Optional (Leave blank for global reach, or set Lahore, Pakistan)';
  const altText = custom.altText || 'Clinical child psychology educational graphic/video by Rabbia Ashraf, The Behavior Architect.';
  const audioNote = custom.audio || (mediaType === 'Reel'
    ? 'Tap Audio -> Search & pick a Trending Song (keep song volume ~15-30% if video already has voice/music, or 100% if silent Reel)'
    : 'Optional: Add background music via Instagram "Add Music"');

  const lines = [
    `- **Format:** ${mediaType} (${aspectRatio})`,
    `- **Audio / Music:** ${audioNote}`,
    `- **Cover Image / Frame:** ${custom.cover || 'Select the clearest title/hook frame, then tap "Profile Grid" to center the text inside the square preview'}`,
    `- **Share to Feed:** ${shareToFeed}`,
    `- **Add Topics (Reels):** ${topics}`,
    `- **Location:** ${location}`,
    `- **Audience:** ${custom.audience || 'Everyone (Public)'}`,
    `- **Alt Text (Advanced Settings -> Accessibility):** ${altText}`,
    `- **Captions / Closed Captions:** ${custom.captions || 'Auto-generated captions ON if spoken audio; OFF if music-only'}`,
    `- **Paid Partnership / AI Info Labels:** ${custom.labels || 'OFF (Organic educational content)'}`,
    `- **High-Quality Uploads (Settings -> Data usage):** Keep "Upload at highest quality" ON`
  ];
  return lines.join('\n');
}

function prepareInstagramHandoff(postData, config, campaignId = 'active', campaign = null) {
  console.log('\n========================================');
  console.log('📦 [Instagram Handoff] Preparing Google Drive package...');
  console.log('========================================');

  const igConf = config.platforms?.instagram || {};
  const caption = postData.caption || postData.copy || '';
  const mediaPath = postData.resolvedMedia || postData.media;

  if (!mediaPath) {
    throw new Error('Instagram handoff requires media (Reel MP4 or image slides). Media field is empty.');
  }

  const filesToExport = Array.isArray(mediaPath) ? mediaPath : [mediaPath];
  for (const f of filesToExport) {
    if (!fs.existsSync(f)) {
      throw new Error(`Instagram media file not found on disk: ${f}`);
    }
  }

  const engineRoot = path.resolve(__dirname, '..');
  const handoffRoot = path.resolve(engineRoot, igConf.handoffDir || './instagram_handoff');
  const campaignDir = path.join(handoffRoot, campaignId);
  fs.mkdirSync(campaignDir, { recursive: true });

  const exportedFiles = [];
  for (const src of filesToExport) {
    const dest = path.join(campaignDir, path.basename(src));
    fs.copyFileSync(src, dest);
    exportedFiles.push(dest);
  }

  const mediaType = detectMediaType(filesToExport);
  const { body, hashtags } = extractHashtagsAndBody(caption);
  const campaignName = campaign?.name || campaignId;
  const driveFolderName = igConf.driveFolderName || 'Instagram Reels Ready';

  const guideContent = [
    `# Instagram ${mediaType} Posting Guide`,
    ``,
    `- **Campaign:** ${campaignName}`,
    `- **Campaign ID:** ${campaignId}`,
    `- **Target Account:** @${igConf.username || 'child_psychologist_rabbia'}`,
    `- **Target Google Drive Folder:** ${driveFolderName}/${campaignId}`,
    `- **Media Files Included:** ${exportedFiles.map(f => path.basename(f)).join(', ')}`,
    ``,
    `---`,
    ``,
    `## 1. Full Caption (Ready to Copy & Paste)`,
    `\`\`\``,
    caption,
    `\`\`\``,
    ``,
    `## 2. Caption Text Only (Without Hashtag Block)`,
    `\`\`\``,
    body,
    `\`\`\``,
    ``,
    `## 3. Hashtags Only`,
    `\`\`\``,
    hashtags || '(No hashtags specified in campaign)',
    `\`\`\``,
    ``,
    `## 4. Recommended Instagram Settings & Checklist`,
    buildSettingsSection(mediaType, postData),
    ``
  ].join('\n');

  const guidePath = path.join(campaignDir, 'INSTAGRAM_POST_GUIDE.txt');
  const captionPath = path.join(campaignDir, 'caption_full.txt');
  const hashtagsPath = path.join(campaignDir, 'hashtags.txt');

  fs.writeFileSync(guidePath, guideContent, 'utf8');
  fs.writeFileSync(captionPath, caption, 'utf8');
  fs.writeFileSync(hashtagsPath, hashtags, 'utf8');

  // Remove legacy .md guide if present from earlier version
  const legacyMd = path.join(campaignDir, 'INSTAGRAM_POST_GUIDE.md');
  if (fs.existsSync(legacyMd)) fs.unlinkSync(legacyMd);

  const allLocalFiles = [...exportedFiles, guidePath, captionPath, hashtagsPath];
  console.log(`[Instagram Handoff] Media & posting guide saved to: ${campaignDir}`);
  console.log(`[Instagram Handoff] Files: ${allLocalFiles.map(f => path.basename(f)).join(', ')}`);

  let driveResult = { status: 'DISABLED' };
  if (igConf.autoUploadToDrive !== false) {
    driveResult = uploadHandoffToGoogleDrive(allLocalFiles, igConf, campaignId);
  }

  return {
    platform: 'instagram',
    status: driveResult.status === 'UPLOADED' ? 'HANDOFF_UPLOADED_TO_DRIVE' : 'HANDOFF_READY',
    mode: 'handoff',
    mediaType,
    handoffDir: campaignDir,
    driveFolderName,
    driveUrl: driveResult.driveUrl || null,
    driveUpload: driveResult,
    files: allLocalFiles,
    guideFile: guidePath,
    captionFile: captionPath,
    hashtagsFile: hashtagsPath,
    timestamp: new Date().toISOString()
  };
}

async function publishInstagram(page, postData, config, campaignId = 'active', campaign = null) {
  const igConf = config.platforms?.instagram || {};
  const mode = (postData.mode || igConf.mode || 'publish').toLowerCase();
  if (mode === 'handoff' || postData.handoff === true) {
    return prepareInstagramHandoff(postData, config, campaignId, campaign);
  }

  console.log('\n========================================');
  console.log('📸 [Instagram Publisher] Starting dispatch...');
  console.log('========================================');

  const homeUrl = igConf.homeUrl || 'https://www.instagram.com/';
  const profileUrl = igConf.profileUrl || `https://www.instagram.com/${igConf.username || 'home'}/`;
  const timestamp = Date.now();
  const proofDir = path.resolve(__dirname, '..', 'proofs');
  fs.mkdirSync(proofDir, { recursive: true });

  const caption = postData.caption || postData.copy || '';
  const mediaPath = postData.resolvedMedia || postData.media;

  if (!mediaPath) {
    throw new Error('Instagram requires media (single image or multiple slides for carousel). Media field is empty.');
  }

  // Support either single string or array of strings for multi-slide carousel
  const filesToUpload = Array.isArray(mediaPath) ? mediaPath : [mediaPath];
  for (const f of filesToUpload) {
    if (!fs.existsSync(f)) {
      throw new Error(`Instagram media file not found on disk: ${f}`);
    }
  }

  try {
    console.log(`[Instagram] Navigating to: ${homeUrl}`);
    await page.goto(homeUrl, { waitUntil: 'domcontentloaded', timeout: config.timeouts?.navigationMs || 60000 });
    await page.waitForSelector('svg[aria-label="New post"], svg[aria-label="Create"], svg[aria-label="Home"]', { timeout: 30000 });
    await page.waitForTimeout(4500);

    // Dismiss "Not Now" or login dialog prompts
    const notNowBtn = await page.$('button:has-text("Not Now"), button:has-text("Cancel")');
    if (notNowBtn) {
      console.log('[Instagram] Dismissing prompt modal...');
      await notNowBtn.click().catch(() => {});
      await page.waitForTimeout(1500);
    }

    // Locate and click New post / Create button (works in both expanded and icon-only sidebar)
    console.log('[Instagram] Locating Create button...');
    const createItem = page.locator('a:has(svg[aria-label="New post"]), div[role="button"]:has(svg[aria-label="New post"]), a:has(svg[aria-label="Create"]), div[role="button"]:has(svg[aria-label="Create"]), svg[aria-label="New post"], svg[aria-label="Create"]').first();
    await createItem.click();
    await page.waitForTimeout(2500);

    // If a submenu appeared (Post / Live video / Ad), click Post; if modal still isn't open, retry click once
    let existingInput = await page.$('input[type="file"]');
    if (!existingInput) {
      console.log('[Instagram] Selecting Post from submenu...');
      await page.evaluate(() => {
        const span = [...document.querySelectorAll('span')].find(s => s.textContent.trim() === 'Post');
        if (span) {
          const a = span.closest('a') || span.closest('[role="button"]') || span;
          a.click();
        }
      });
      await page.waitForTimeout(2500);
    }
    existingInput = await page.$('input[type="file"]');
    if (!existingInput) {
      await createItem.click({ force: true }).catch(() => {});
      await page.waitForTimeout(2500);
      await page.evaluate(() => {
        const span = [...document.querySelectorAll('span')].find(s => s.textContent.trim() === 'Post');
        if (span) {
          const a = span.closest('a') || span.closest('[role="button"]') || span;
          a.click();
        }
      });
      await page.waitForTimeout(2500);
    }

    // Attach file(s)
    console.log(`[Instagram] Uploading ${filesToUpload.length} file(s)...`);
    const fileInput = await page.waitForSelector('input[type="file"]', { 
      state: 'attached', 
      timeout: config.timeouts?.elementWaitMs || 25000 
    });
    await fileInput.setInputFiles(filesToUpload);
    console.log('[Instagram] Files attached. Waiting for media processing...');
    await page.waitForTimeout(config.timeouts?.uploadProcessingMs || 6000);

    // Dismiss "Video posts are now shared as reels" modal if present
    const reelsOkBtn = await page.$('div[role="dialog"] button:has-text("OK"), button:has-text("OK")');
    if (reelsOkBtn) {
      console.log('[Instagram] Dismissing "Video posts are now shared as reels" modal...');
      await reelsOkBtn.click({ force: true }).catch(() => {});
      await page.waitForTimeout(2000);
    }

    // Set crop ratio: 9:16 for video Reels (Original is often disabled for video!), or Original/4:5 for images
    try {
      const isVideoUpload = filesToUpload.some(f => /\.(mp4|mov|m4v|webm)$/i.test(f));
      const cropBtn = await page.$('div[role="dialog"] button:has(svg[aria-label*="crop" i]), div[role="dialog"] [role="button"]:has(svg[aria-label*="crop" i])');
      if (cropBtn) {
        console.log(`[Instagram] Selecting ${isVideoUpload ? '9:16' : 'Original/4:5'} crop ratio...`);
        await cropBtn.click();
        await page.waitForTimeout(1200);
        const ratioSelectors = isVideoUpload
          ? ['div[role="dialog"] [role="button"]:has-text("9:16")', 'div[role="dialog"] button:has-text("9:16")', 'div[role="dialog"] span:text-is("9:16")', 'div[role="dialog"] [role="button"]:has-text("Original")']
          : ['div[role="dialog"] [role="button"]:has-text("Original")', 'div[role="dialog"] [role="button"]:has-text("4:5")', 'div[role="dialog"] span:text-is("Original")'];
        let picked = false;
        for (const sel of ratioSelectors) {
          const opt = await page.$(sel);
          if (opt) {
            await opt.click({ force: true }).catch(() => {});
            console.log(`[Instagram] Clicked crop option via selector: ${sel}`);
            picked = true;
            await page.waitForTimeout(1200);
            break;
          }
        }
        if (!picked) console.warn('[Instagram] Could not locate desired crop option inside popover.');
        await page.screenshot({ path: path.join(proofDir, `instagram_debug_after_crop_${timestamp}.png`) }).catch(() => {});
      }
    } catch(e) {
      console.log('[Instagram] Crop ratio adjustment skipped:', e.message);
    }

    // Click Next button 1 (Crop)
    console.log('[Instagram] Step 1: Clicking Next...');
    const next1 = await page.waitForSelector('div[role="dialog"] div[role="button"]:has-text("Next"), div[role="dialog"] button:has-text("Next")', { 
      timeout: config.timeouts?.elementWaitMs || 15000 
    });
    await next1.click({ force: true });
    await page.waitForTimeout(3500);

    // Click Next button 2 (Filters)
    console.log('[Instagram] Step 2: Clicking Next...');
    const next2 = await page.waitForSelector('div[role="dialog"] div[role="button"]:has-text("Next"), div[role="dialog"] button:has-text("Next")', { 
      timeout: config.timeouts?.elementWaitMs || 15000 
    });
    await next2.click({ force: true });
    await page.waitForTimeout(3500);

    // Fill Caption
    console.log('[Instagram] Setting post caption...');
    const captionEl = await page.waitForSelector('div[role="dialog"] div[aria-label*="caption" i][contenteditable="true"]', { 
      timeout: config.timeouts?.elementWaitMs || 15000 
    });
    await captionEl.click({ force: true });
    await page.waitForTimeout(500);
    await page.keyboard.insertText(caption);
    await page.waitForTimeout(2000);

    // Click Share submit button (match exact "Share" label in dialog header, not "Share to...")
    await page.screenshot({ path: path.join(proofDir, `instagram_debug_before_share_${timestamp}.png`) }).catch(() => {});
    console.log('[Instagram] Clicking Share button...');
    const shareBtn = await page.waitForSelector('div[role="dialog"] div[role="button"]:text-is("Share"), div[role="dialog"] button:text-is("Share")', { 
      timeout: config.timeouts?.elementWaitMs || 15000 
    });
    await shareBtn.click();

    // Poll for completion (videos/reels can take 60-150s to upload & process)
    console.log('[Instagram] Waiting for post sharing confirmation...');
    let sharedConfirmed = false;
    for (let s = 1; s <= 150; s++) {
      await page.waitForTimeout(1000);
      if (s === 15 || s === 45) {
        await page.screenshot({ path: path.join(proofDir, `instagram_debug_wait_${s}s_${timestamp}.png`) }).catch(() => {});
      }
      const dialogText = await page.evaluate(() => {
        const d = document.querySelector('div[role="dialog"]');
        return d ? d.innerText.replace(/\n/g, ' ') : 'NO_DIALOG';
      });
      if (dialogText.toLowerCase().includes('shared') || dialogText === 'NO_DIALOG') {
        console.log(`[Instagram] Post confirmed at ${s}s! (${dialogText.slice(0, 60)})`);
        sharedConfirmed = true;
        break;
      }
    }

    if (!sharedConfirmed) {
      await page.screenshot({ path: path.join(proofDir, `instagram_debug_timeout_${timestamp}.png`) }).catch(() => {});
      throw new Error('Instagram upload/share did not finish within 150s.');
    }

    // Verify on live profile
    await page.waitForTimeout(4000);
    console.log(`[Instagram] Verifying live post at profile: ${profileUrl}`);
    await page.goto(profileUrl, { waitUntil: 'domcontentloaded', timeout: 35000 });
    await page.waitForTimeout(6000);

    const latestPostUrl = await page.evaluate(() => {
      const a = document.querySelector('main a[href*="/p/"], main a[href*="/reel/"]');
      return a ? a.href : null;
    });

    const proofFilename = `instagram_${campaignId}_${timestamp}.png`;
    const proofPath = path.join(proofDir, proofFilename);
    await page.screenshot({ path: proofPath });
    console.log(`[Instagram] Live screenshot proof saved: ${proofFilename}`);

    return {
      platform: 'instagram',
      status: 'PUBLISHED',
      liveUrl: latestPostUrl,
      proofFile: proofFilename,
      proofPath: proofPath,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    console.error(`❌ [Instagram Error]: ${error.message}`);
    const errorFilename = `instagram_error_${timestamp}.png`;
    const errorPath = path.join(proofDir, errorFilename);
    await page.screenshot({ path: errorPath }).catch(() => {});

    return {
      platform: 'instagram',
      status: 'ERROR',
      error: error.message,
      proofFile: errorFilename,
      proofPath: errorPath,
      timestamp: new Date().toISOString()
    };
  }
}

module.exports = { publishInstagram };
