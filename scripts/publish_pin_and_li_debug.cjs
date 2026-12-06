const { chromium } = require('../social-media-automation-engine/node_modules/playwright');
const path = require('path');
const fs = require('fs');

(async () => {
  const profileDir = path.resolve('social-media-automation-engine', 'profiles', 'chrome_session');
  const proofDir = path.resolve('social-media-automation-engine', 'proofs');
  const artifactDir = 'C:\\Users\\rabbi\\.gemini\\antigravity\\brain\\016cc8b1-9141-4d0c-abcd-a4da2fd98e31';
  const videoPath = path.resolve('social-media-automation-engine', 'assets', 'Overwhelmed_Mom_5_Tips_Reel_16s.mp4');

  const pinTitle = '5 Tips to Manage Your Emotions Before Reacting to Toddler Chaos';
  const pinDesc = `Toys everywhere, toddler running wild, and you feel exhausted? Before reacting, try these 5 clinical emotion-regulation tips: 1) Pause & drop your shoulders (90-second rule), 2) Separate the mess from disrespect, 3) Lower your sensory load, 4) Narrate calmly instead of lecturing, 5) Regulate yourself first, then clean together. Feeling overwhelmed daily? Book a 1-on-1 Parent Coaching Session at rabbiapsychologist.com.`;
  const pinLink = 'https://www.rabbiapsychologist.com';

  const linkedinCopy = `Toys scattered across the living room. Your toddler running at 100 mph. And your nervous system is completely drained.

In pediatric clinical practice, I remind exhausted parents of one foundational truth: you cannot co-regulate a dysregulated child while your own nervous system is in fight-or-flight.

Before reacting to toddler chaos or messy behavior, practice these 5 clinical emotion-regulation steps:

1️⃣ Pause & Drop Your Shoulders (The 90-Second Rule):
Take one slow double-inhale breath before speaking—letting the initial adrenaline wave pass.

2️⃣ Separate the Mess from Disrespect:
Your toddler isn’t giving you a hard time; their developing brain is overstimulated and struggling to regulate.

3️⃣ Lower Your Sensory Load:
Step back for 10 seconds, dim harsh noise, or drink a sip of cold water to reset.

4️⃣ Narrate Calmly, Don’t Lecture:
Use a low, steady voice instead of matching your child’s frantic energy.

5️⃣ Regulate Yourself First, Then Clean Together:
Anchor your own nervous system first—then guide playful cleanup together.

💛 Feeling burned out by daily tantrums, toddler chaos, or emotional exhaustion? You don’t have to carry this alone.

📅 Book a 1-on-1 Parent Coaching & Child Behavior Session:
🌐 https://www.rabbiapsychologist.com
📩 psychologistrabbia@gmail.com

#ParentingSupport #ChildPsychology #EmotionalRegulation #MomBurnout #ToddlerBehavior #CoRegulation #PositiveParenting #TheBehaviorArchitect #RabbiaPsychologist`;

  const context = await chromium.launchPersistentContext(profileDir, {
    channel: 'chrome',
    headless: true,
    viewport: { width: 1440, height: 960 },
    args: ['--disable-blink-features=AutomationControlled']
  });

  const page = context.pages()[0] || await context.newPage();

  // ========================================================
  // 1. PINTEREST VIDEO PIN (Use existing finished draft or upload + wait 25s)
  // ========================================================
  try {
    console.log('\n--- STEP 1: PINTEREST ---');
    await page.goto('https://www.pinterest.com/pin-creation-tool/', { waitUntil: 'domcontentloaded', timeout: 45000 });
    await page.waitForTimeout(5000);

    // Click first draft in right panel if any exist
    const firstDraft = page.locator('[data-test-id*="draft" i]').first();
    if (await firstDraft.count() > 0) {
      console.log('[Pinterest] Selecting existing video draft...');
      await firstDraft.click({ force: true });
      await page.waitForTimeout(5000);
    } else {
      const fileInput = await page.waitForSelector('input[type="file"]', { timeout: 15000 });
      await fileInput.setInputFiles([videoPath]);
      console.log('[Pinterest] Uploaded video; waiting 25s...');
      await page.waitForTimeout(25000);
    }

    // If Design your Pin is open, close it by clicking Done after Saving... finishes
    for (let i = 0; i < 5; i++) {
      const doneBtn = page.locator('button:has-text("Done")').first();
      if (await doneBtn.isVisible().catch(() => false)) {
        await page.waitForFunction(() => !document.body.innerText.includes('Saving...'), { timeout: 20000 }).catch(() => {});
        await doneBtn.click({ force: true });
        await page.waitForTimeout(3000);
      } else {
        break;
      }
    }

    // Fill Title, Description, Link using force/JS
    const titleIn = await page.waitForSelector('input#storyboard-selector-title, input[placeholder*="title" i]', { timeout: 15000 });
    await titleIn.fill(pinTitle);
    await page.waitForTimeout(600);

    const descIn = await page.waitForSelector('div[aria-label="Describe your Pin"], div[role="textbox"]', { timeout: 15000 });
    await descIn.click({ force: true });
    await page.keyboard.insertText(pinDesc);
    await page.waitForTimeout(800);

    const linkIn = await page.$('input#WebsiteField, input[placeholder*="link" i]');
    if (linkIn) {
      await linkIn.fill(pinLink);
      await page.waitForTimeout(600);
    }

    // Ensure Publish is visible and click it!
    const pubBtn = page.locator('button:has-text("Publish")').first();
    await pubBtn.waitFor({ state: 'visible', timeout: 20000 });
    await pubBtn.click({ force: true });
    console.log('[Pinterest] Clicked Publish! Waiting 15s...');
    await page.waitForTimeout(15000);

    await page.goto('https://www.pinterest.com/psychologistrabbia/_pins/', { waitUntil: 'domcontentloaded', timeout: 45000 });
    await page.waitForTimeout(6000);
    const pinUrls = await page.evaluate(() => Array.from(document.querySelectorAll('a[href*="/pin/"]')).map(a => a.href));
    console.log('[Pinterest] Live pins on profile:', pinUrls);

    const pinProof = path.join(proofDir, 'pinterest_mom_video_live.png');
    await page.screenshot({ path: pinProof });
    fs.copyFileSync(pinProof, path.join(artifactDir, 'pinterest_mom_video_live.png'));
  } catch (e) {
    console.error('[Pinterest Error]:', e);
    await page.screenshot({ path: path.join(artifactDir, 'pin_err_final4.png') }).catch(() => {});
  }

  // ========================================================
  // 2. LINKEDIN VIDEO POST WITH DEBUG CAPTURE
  // ========================================================
  try {
    console.log('\n--- STEP 2: LINKEDIN ---');
    await page.goto('https://www.linkedin.com/feed/', { waitUntil: 'domcontentloaded', timeout: 45000 });
    await page.waitForTimeout(5000);

    const dismiss = await page.$('button[aria-label="Dismiss"]');
    if (dismiss) {
      await dismiss.click().catch(() => {});
      await page.waitForTimeout(1000);
      const disc = await page.$('button:has-text("Discard")');
      if (disc) await disc.click().catch(() => {});
      await page.waitForTimeout(1500);
    }

    await page.locator('button:has-text("Start a post"), [aria-label*="Start a post"]').first().click();
    await page.waitForTimeout(2500);

    const mediaBtn = await page.waitForSelector('button[aria-label="Media"], button[aria-label="Add media"], button[aria-label="Add a video"], button[aria-label="Video"]', { timeout: 15000 });
    const [fc] = await Promise.all([
      page.waitForEvent('filechooser', { timeout: 15000 }),
      mediaBtn.click()
    ]);
    await fc.setFiles(videoPath);
    console.log('[LinkedIn] Video attached. Waiting for Next...');
    const nextBtn = await page.waitForSelector('button:has-text("Next"):not([disabled])', { timeout: 35000 });
    await nextBtn.click();
    await page.waitForTimeout(3000);

    const editor = await page.waitForSelector('div[role="textbox"]', { timeout: 15000 });
    await editor.click();
    await page.waitForTimeout(500);
    await page.keyboard.insertText(linkedinCopy);
    await page.waitForTimeout(5000);

    // Screenshot BEFORE clicking Post
    await page.screenshot({ path: path.join(artifactDir, 'li_debug_before_post.png') });

    const postBtn = page.locator('button.share-actions__primary-action').first();
    if (await postBtn.count() > 0) {
      await postBtn.click();
    } else {
      await page.locator('button').filter({ hasText: /^Post$/ }).first().click();
    }
    console.log('[LinkedIn] Clicked Post! Waiting 3s for debug screenshot...');
    await page.waitForTimeout(3000);
    await page.screenshot({ path: path.join(artifactDir, 'li_debug_after_post.png') });

    await page.waitForTimeout(25000);
    await page.goto('https://www.linkedin.com/in/rabbiapsychologist/recent-activity/all/', { waitUntil: 'commit', timeout: 45000 });
    await page.waitForTimeout(6000);

    const liProof = path.join(proofDir, 'linkedin_mom_video_live.png');
    await page.screenshot({ path: liProof });
    fs.copyFileSync(liProof, path.join(artifactDir, 'linkedin_mom_video_live.png'));
    console.log('[LinkedIn] Saved live activity screenshot.');
  } catch (e) {
    console.error('[LinkedIn Error]:', e);
    await page.screenshot({ path: path.join(artifactDir, 'li_err_final4.png') }).catch(() => {});
  }

  await context.close();
})();
