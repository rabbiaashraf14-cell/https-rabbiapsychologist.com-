const { chromium } = require('../social-media-automation-engine/node_modules/playwright');
const path = require('path');
const fs = require('fs');

function toBase64(filePath) {
  if (!fs.existsSync(filePath)) throw new Error(`Missing asset: ${filePath}`);
  const ext = path.extname(filePath).toLowerCase() === '.png' ? 'png' : 'jpeg';
  return `data:image/${ext};base64,${fs.readFileSync(filePath).toString('base64')}`;
}

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });

  const artifactDir = 'C:\\Users\\rabbi\\.gemini\\antigravity\\brain\\016cc8b1-9141-4d0c-abcd-a4da2fd98e31';
  const assetsDir = path.resolve('social-media-automation-engine', 'assets');

  const artParentChild = toBase64(path.join(artifactDir, 'clipart_parent_child_guide_v2_1795577174965.jpg'));
  const artBrainBloom = toBase64(path.join(artifactDir, 'clipart_brain_bloom_1795577160197.jpg'));
  const artCoregulation = toBase64(path.join(artifactDir, 'coregulation_parent_child_1795577313520.jpg'));
  const artLighthouse = toBase64(path.join(artifactDir, 'clipart_lighthouse_guidance_1795577159877.jpg'));
  const logoImg = fs.existsSync(path.join(assetsDir, 'official_logo.png'))
    ? toBase64(path.join(assetsDir, 'official_logo.png'))
    : '';

  const html = `<!DOCTYPE html>
  <html>
  <head>
    <meta charset="utf-8">
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,600;1,700&display=swap');
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body {
        width: 1000px;
        height: 1500px;
        background: #FAF6F0;
        font-family: 'Plus Jakarta Sans', sans-serif;
        color: #231C18;
        padding: 46px 48px 40px 48px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        position: relative;
        overflow: hidden;
      }
      .dot-bg {
        position: absolute;
        inset: 0;
        background-image: radial-gradient(#E3D7C7 1.3px, transparent 1.3px);
        background-size: 26px 26px;
        opacity: 0.55;
        pointer-events: none;
      }
      .header-strip {
        position: relative;
        z-index: 2;
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .pin-kicker {
        background: #FFFFFF;
        border: 1.5px solid #DFD3C3;
        color: #3E6B5C;
        font-size: 13.5px;
        font-weight: 800;
        letter-spacing: 1.8px;
        text-transform: uppercase;
        padding: 8px 20px;
        border-radius: 999px;
      }
      .save-badge {
        background: #C2634E;
        color: #FFFFFF;
        font-size: 13.5px;
        font-weight: 800;
        letter-spacing: 1px;
        padding: 8px 20px;
        border-radius: 999px;
      }

      /* Hero Title + Illustration Banner */
      .hero-banner {
        position: relative;
        z-index: 2;
        background: #FFFFFF;
        border-radius: 28px;
        border: 1.5px solid #E6DDD0;
        padding: 26px 30px;
        display: grid;
        grid-template-columns: 1fr 245px;
        gap: 20px;
        align-items: center;
        box-shadow: 0 10px 28px rgba(45, 36, 30, 0.05);
        margin-top: 14px;
      }
      .hero-text h1 {
        font-family: 'Playfair Display', serif;
        font-size: 44px;
        font-weight: 800;
        line-height: 1.12;
        color: #1E1713;
      }
      .hero-text h1 em {
        color: #C2634E;
        font-style: italic;
      }
      .hero-text p {
        font-size: 17.5px;
        color: #5C4E44;
        margin-top: 10px;
        line-height: 1.45;
        font-weight: 500;
      }
      .hero-art {
        width: 245px;
        height: 220px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .hero-art img {
        max-width: 100%;
        max-height: 100%;
        object-fit: contain;
      }

      /* 4 Vertical Pillars Stack */
      .pillars-stack {
        position: relative;
        z-index: 2;
        display: flex;
        flex-direction: column;
        gap: 16px;
        margin: 16px 0;
        flex: 1;
      }
      .pillar-card {
        background: #FFFFFF;
        border-radius: 24px;
        border: 1.5px solid #E6DDD0;
        padding: 20px 26px;
        display: grid;
        grid-template-columns: 120px 1fr;
        gap: 22px;
        align-items: center;
        box-shadow: 0 6px 20px rgba(45, 36, 30, 0.04);
        flex: 1;
      }
      .pillar-card.sage { border-left: 7px solid #3E6B5C; }
      .pillar-card.terra { border-left: 7px solid #C2634E; }

      .pillar-thumb {
        width: 120px;
        height: 120px;
        border-radius: 20px;
        background: #FFFFFF;
        border: 1.5px solid #EFE7DC;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 6px;
        overflow: hidden;
      }
      .pillar-thumb img {
        max-width: 100%;
        max-height: 100%;
        object-fit: contain;
      }
      .pillar-thumb.icon-bg {
        background: #FAF6F0;
        font-size: 52px;
      }

      .pillar-num {
        font-size: 12px;
        font-weight: 800;
        letter-spacing: 1.4px;
        text-transform: uppercase;
        margin-bottom: 4px;
      }
      .sage .pillar-num { color: #3E6B5C; }
      .terra .pillar-num { color: #C2634E; }

      .pillar-body h3 {
        font-family: 'Playfair Display', serif;
        font-size: 26px;
        font-weight: 800;
        color: #1E1713;
        margin-bottom: 6px;
      }
      .pillar-body p {
        font-size: 16.5px;
        color: #4D4037;
        line-height: 1.45;
        font-weight: 500;
      }

      /* Developmental Growth Timeline */
      .timeline-strip {
        position: relative;
        z-index: 2;
        background: #FFFFFF;
        border: 1.5px solid #D1E3DC;
        border-radius: 22px;
        padding: 18px 26px;
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .tl-item { text-align: center; flex: 1; }
      .tl-age {
        font-size: 12.5px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 1px;
        color: #3E6B5C;
        margin-bottom: 3px;
      }
      .tl-stage {
        font-size: 16.5px;
        font-weight: 800;
        color: #1E1713;
      }
      .tl-arrow { font-size: 22px; color: #C2634E; font-weight: 800; padding: 0 8px; }

      /* Footer URL Banner */
      .pin-footer {
        position: relative;
        z-index: 2;
        margin-top: 14px;
        background: #231C18;
        color: #FAF6F0;
        border-radius: 22px;
        padding: 18px 28px;
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .pf-left { display: flex; align-items: center; gap: 14px; }
      .pf-logo {
        width: 44px;
        height: 44px;
        border-radius: 50%;
        border: 2px solid #FAF6F0;
        object-fit: cover;
      }
      .pf-name { font-size: 17px; font-weight: 800; color: #FFFFFF; }
      .pf-role { font-size: 13px; color: #D9CEC0; font-weight: 500; }
      .pf-url {
        background: #FAF6F0;
        color: #231C18;
        font-size: 15px;
        font-weight: 800;
        padding: 10px 22px;
        border-radius: 999px;
      }
    </style>
  </head>
  <body>
    <div class="dot-bg"></div>

    <div class="header-strip">
      <div class="pin-kicker">🧠 Parent Cheat Sheet</div>
      <div class="save-badge">📌 Save for Later</div>
    </div>

    <div class="hero-banner">
      <div class="hero-text">
        <h1>4 Ways <em>Parental Guidance</em> Builds Child Development</h1>
        <p>Guidance isn’t control—it is the neurobiological scaffold that wires focus, calmness, and lifelong confidence.</p>
      </div>
      <div class="hero-art">
        <img src="${artParentChild}" alt="Parent guiding child" />
      </div>
    </div>

    <div class="pillars-stack">
      <div class="pillar-card sage">
        <div class="pillar-thumb"><img src="${artBrainBloom}" alt="Brain wiring" /></div>
        <div class="pillar-body">
          <div class="pillar-num">Pillar 01 • Brain Architecture</div>
          <h3>Wires Executive Functioning</h3>
          <p>Young brains lack full impulse control. Gentle daily redirection strengthens prefrontal neural pathways for planning, focus, and working memory.</p>
        </div>
      </div>

      <div class="pillar-card terra">
        <div class="pillar-thumb"><img src="${artCoregulation}" alt="Co-regulation" /></div>
        <div class="pillar-body">
          <div class="pillar-num">Pillar 02 • Nervous System Safety</div>
          <h3>Co-Regulation Before Independence</h3>
          <p>Children regulate by borrowing their parent’s calm first. A steady, attuned adult lowers cortisol spikes and builds lifelong emotional resilience.</p>
        </div>
      </div>

      <div class="pillar-card sage">
        <div class="pillar-thumb"><img src="${artLighthouse}" alt="Safe lighthouse boundaries" /></div>
        <div class="pillar-body">
          <div class="pillar-num">Pillar 03 • Predictable Security</div>
          <h3>Clear Boundaries Reduce Anxiety</h3>
          <p>Especially for ADHD & Autistic children, consistent routines act like a lighthouse—removing guesswork and freeing brain energy for curiosity.</p>
        </div>
      </div>

      <div class="pillar-card terra">
        <div class="pillar-thumb icon-bg">🌱</div>
        <div class="pillar-body">
          <div class="pillar-num">Pillar 04 • Inner Voice</div>
          <h3>Builds Confident Decision-Making</h3>
          <p>Supportive mentorship today becomes your child’s internal compass tomorrow—fostering self-discipline without fear or shame.</p>
        </div>
      </div>
    </div>

    <div class="timeline-strip">
      <div class="tl-item">
        <div class="tl-age">Ages 0–5</div>
        <div class="tl-stage">Safety & Attachment</div>
      </div>
      <div class="tl-arrow">➔</div>
      <div class="tl-item">
        <div class="tl-age">Ages 6–10</div>
        <div class="tl-stage">Co-Regulation & Habits</div>
      </div>
      <div class="tl-arrow">➔</div>
      <div class="tl-item">
        <div class="tl-age">Ages 11+</div>
        <div class="tl-stage">Guided Autonomy</div>
      </div>
    </div>

    <div class="pin-footer">
      <div class="pf-left">
        ${logoImg ? `<img class="pf-logo" src="${logoImg}" />` : ''}
        <div>
          <div class="pf-name">Rabbia Ashraf • The Behavior Architect</div>
          <div class="pf-role">Consultant Clinical Child Psychologist (MS, ADOS-2)</div>
        </div>
      </div>
      <div class="pf-url">rabbiapsychologist.com</div>
    </div>
  </body>
  </html>`;

  const outDir = path.resolve(assetsDir);
  const targetPath = path.join(outDir, 'pinterest_parental_guidance_pin.png');

  const page = await browser.newPage();
  await page.setViewportSize({ width: 1000, height: 1500 });
  await page.setContent(html, { waitUntil: 'networkidle' });
  await page.screenshot({ path: targetPath, type: 'png' });
  fs.copyFileSync(targetPath, path.join(artifactDir, 'pinterest_parental_guidance_pin.png'));
  console.log(`Generated Pinterest 2:3 Pin: ${targetPath}`);

  await browser.close();
})();
