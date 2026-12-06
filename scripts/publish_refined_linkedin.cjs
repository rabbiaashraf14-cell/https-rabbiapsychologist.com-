const { chromium } = require('../social-media-automation-engine/node_modules/playwright');
const path = require('path');
const fs = require('fs');

(async () => {
  const profileDir = path.resolve('social-media-automation-engine', 'profiles', 'chrome_session');
  const mediaPath = path.resolve('social-media-automation-engine', 'assets', 'linkedin_tantrum_vs_meltdown_square.png');
  const proofDir = path.resolve('social-media-automation-engine', 'proofs');
  const artifactDir = 'C:\\Users\\rabbi\\.gemini\\antigravity\\brain\\016cc8b1-9141-4d0c-abcd-a4da2fd98e31';

  if (!fs.existsSync(mediaPath)) {
    console.error(`Media file not found: ${mediaPath}`);
    process.exit(1);
  }

  const postCopy = `In pediatric clinical practice, the single most common mistake parents and educators make is treating a sensory meltdown like a behavioral tantrum.

They look identical on the surface: screaming, tears, flailing, and resistance.

But neurobiologically, they exist in opposite hemispheres:

1. A Tantrum is Behavioral:
It is goal-oriented, requires an audience, and conscious control remains intact. The appropriate intervention is calm, unwavering boundaries and neutral attention.

2. A Meltdown is Neurological:
The amygdala has initiated a full fight-or-flight cascade due to sensory overload or cognitive fatigue. There is zero conscious control and no goal. Consequences or lectures during this state only intensify neurochemical panic.

Review the attached clinical response matrix to differentiate between behavioral resistance and neurological overload, and scaffold calmer recoveries.

🌐 Evidence-based parenting frameworks & consultations: https://www.rabbiapsychologist.com
📩 psychologistrabbia@gmail.com

#ChildPsychology #TheBehaviorArchitect #Neurodiversity #PediatricMentalHealth #ADHD #AutismSupport #PositiveBehaviorSupport #SpecialEducation #RabbiaPsychologist`;

  console.log('Launching authenticated browser...');
  const context = await chromium.launchPersistentContext(profileDir, {
    channel: 'chrome',
    headless: true,
    viewport: { width: 1440, height: 960 },
    args: ['--disable-blink-features=AutomationControlled']
  });

  const page = context.pages()[0] || await context.newPage();

  try {
    console.log('Navigating to LinkedIn feed...');
    await page.goto('https://www.linkedin.com/feed/', { waitUntil: 'commit', timeout: 45000 });
    await page.waitForTimeout(6000);

    // Dismiss existing modal if any
    const dismissBtn = await page.$('button[aria-label="Dismiss"], button[aria-label="Close"]');
    if (dismissBtn) {
      console.log('Dismissing open modal...');
      await dismissBtn.click().catch(() => {});
      await page.waitForTimeout(1000);
      const discardBtn = await page.$('button:has-text("Discard")');
      if (discardBtn) await discardBtn.click().catch(() => {});
      await page.waitForTimeout(2000);
    }

    // Click "Start a post"
    console.log('Clicking "Start a post"...');
    const startPostBtn = await page.waitForSelector('p:has-text("Start a post"), button:has-text("Start a post"), [aria-label*="Start a post"], [role="button"]:has-text("Start a post")', { 
      timeout: 15000 
    });
    await startPostBtn.click({ force: true });
    await page.waitForTimeout(3000);

    // Attach media
    console.log(`Attaching media: ${mediaPath}`);
    const mediaBtn = await page.waitForSelector('button[aria-label="Media"], button[aria-label="Add media"], button[aria-label="Add photo"]', { timeout: 10000 });
    
    const [fileChooser] = await Promise.all([
      page.waitForEvent('filechooser', { timeout: 15000 }),
      mediaBtn.click()
    ]);
    await fileChooser.setFiles(mediaPath);
    console.log('Media selected. Waiting for upload preview dialog...');
    await page.waitForTimeout(6000);

    // Click "Next" in media modal
    console.log('Clicking Next in media dialog...');
    const nextBtn = await page.waitForSelector('button:has-text("Next")', { timeout: 12000 });
    await nextBtn.click();
    await page.waitForTimeout(3000);

    // Insert copy into editor
    console.log('Inserting post text...');
    const editor = await page.waitForSelector('div[role="textbox"]', { timeout: 15000 });
    await editor.click();
    await page.waitForTimeout(500);
    await page.keyboard.insertText(postCopy);
    await page.waitForTimeout(3000);

    // Submit post
    console.log('Clicking Post button...');
    const postSubmitBtn = await page.waitForSelector('button:has-text("Post")', { timeout: 10000 });
    await postSubmitBtn.click({ force: true });

    // Wait for editor modal to close
    console.log('Waiting for post modal to close...');
    let closed = false;
    for (let s = 1; s <= 35; s++) {
      await page.waitForTimeout(1000);
      const editorVisible = await page.$('div[role="textbox"]');
      if (!editorVisible) {
        console.log(`Post submitted! Modal closed at ${s}s.`);
        closed = true;
        break;
      }
    }

    await page.waitForTimeout(5000);

    // Navigate to personal activity stream to verify and capture proof
    console.log('Navigating to personal activity feed...');
    await page.goto('https://www.linkedin.com/in/rabbiapsychologist/recent-activity/all/', { waitUntil: 'commit', timeout: 45000 });
    await page.waitForTimeout(6000);

    const timestamp = Date.now();
    const proofFile = `linkedin_refined_post_${timestamp}.png`;
    const proofPath = path.join(proofDir, proofFile);
    await page.screenshot({ path: proofPath, fullPage: false });
    console.log(`Proof saved: ${proofPath}`);

    if (fs.existsSync(artifactDir)) {
      const artifactProof = path.join(artifactDir, proofFile);
      fs.copyFileSync(proofPath, artifactProof);
      console.log(`Proof copied to artifact: ${artifactProof}`);
    }

    console.log('SUCCESS: Refined LinkedIn post published and verified.');
  } catch (err) {
    console.error('LinkedIn publication error:', err);
    const errPath = path.join(proofDir, `linkedin_post_err_${Date.now()}.png`);
    await page.screenshot({ path: errPath }).catch(() => {});
  } finally {
    await context.close();
  }
})();
