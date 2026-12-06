const { chromium } = require('../social-media-automation-engine/node_modules/playwright');
const path = require('path');
const fs = require('fs');

function toBase64(filePath) {
  if (!fs.existsSync(filePath)) throw new Error(`Missing file: ${filePath}`);
  const ext = path.extname(filePath).toLowerCase() === '.png' ? 'png' : 'jpeg';
  return `data:image/${ext};base64,${fs.readFileSync(filePath).toString('base64')}`;
}

(async () => {
  const artifactDir = 'C:\\Users\\rabbi\\.gemini\\antigravity\\brain\\0dd652e6-70e0-45a2-aeef-000ae5badc08';
  const assetsDir = path.resolve('social-media-automation-engine', 'assets');
  const logoBase64 = toBase64(path.join(assetsDir, 'official_logo.png'));

  const browser = await chromium.launch({ channel: 'chrome', headless: true });

  // 1. GENERATE SQUARE MASTER CARD (1200 x 1200)
  console.log('Rendering 1200x1200 Square Graphic Designer Master Card...');
  const pageSquare = await browser.newPage();
  await pageSquare.setViewportSize({ width: 1200, height: 1200 });

  const squareHtml = `<!DOCTYPE html>
  <html>
  <head>
    <meta charset="utf-8">
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@600;700&display=swap');
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body {
        width: 1200px;
        height: 1200px;
        background: #FFF9F2;
        font-family: 'Plus Jakarta Sans', sans-serif;
        color: #0A233F;
        padding: 56px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        position: relative;
        overflow: hidden;
      }
      .bg-grid {
        position: absolute;
        inset: 0;
        background-image: 
          radial-gradient(#2F8F8A 0.9px, transparent 0.9px),
          radial-gradient(#C27850 0.9px, #FFF9F2 0.9px);
        background-size: 36px 36px;
        background-position: 0 0, 18px 18px;
        opacity: 0.12;
        z-index: 1;
      }
      .content {
        position: relative;
        z-index: 10;
        height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
      }

      /* Header */
      .top-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .clinic-pill {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        padding: 8px 20px;
        background: #0A233F;
        color: #FFF9F2;
        border-radius: 999px;
        font-size: 13px;
        font-weight: 700;
        letter-spacing: 0.08em;
        text-transform: uppercase;
      }
      .pill-dot { width: 8px; height: 8px; border-radius: 50%; background: #2F8F8A; }
      .meta-tag {
        font-family: 'JetBrains Mono', monospace;
        font-size: 13px;
        font-weight: 700;
        color: #C27850;
        letter-spacing: 0.12em;
        text-transform: uppercase;
      }

      /* Headline */
      .headline-section {
        margin-top: 24px;
        text-align: center;
      }
      .main-title {
        font-family: 'Playfair Display', Georgia, serif;
        font-size: 54px;
        font-weight: 800;
        line-height: 1.15;
        color: #0A233F;
      }
      .main-title em { color: #2F8F8A; font-style: italic; }
      .sub-title {
        font-size: 20px;
        color: #4A5B6D;
        font-weight: 500;
        margin-top: 10px;
      }

      /* 3 Clip Art Step Columns */
      .cards-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 28px;
        margin: 36px 0;
      }
      .step-card {
        background: #FFFFFF;
        border-radius: 28px;
        padding: 32px 24px;
        border: 2px solid rgba(47, 143, 138, 0.14);
        box-shadow: 0 16px 36px rgba(10, 35, 63, 0.06);
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        position: relative;
      }
      .card-step-badge {
        position: absolute;
        top: -14px;
        background: #C27850;
        color: #FFF;
        font-family: 'JetBrains Mono', monospace;
        font-size: 12px;
        font-weight: 800;
        letter-spacing: 0.1em;
        padding: 4px 16px;
        border-radius: 999px;
      }
      .card-icon-wrap {
        width: 140px;
        height: 140px;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 12px 0 16px 0;
      }
      .card-title {
        font-family: 'Playfair Display', Georgia, serif;
        font-size: 24px;
        font-weight: 700;
        color: #0A233F;
        margin-bottom: 8px;
      }
      .card-desc {
        font-size: 14px;
        line-height: 1.45;
        color: #556677;
        font-weight: 500;
      }

      /* Bottom Brand Bar */
      .brand-footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        background: #FFFFFF;
        padding: 14px 28px 14px 18px;
        border-radius: 999px;
        border: 1.5px solid rgba(10, 35, 63, 0.1);
        box-shadow: 0 10px 28px rgba(10, 35, 63, 0.06);
      }
      .brand-left {
        display: flex;
        align-items: center;
        gap: 16px;
      }
      .brand-logo {
        width: 60px;
        height: 60px;
        border-radius: 50%;
        object-fit: contain;
      }
      .brand-details {
        display: flex;
        flex-direction: column;
      }
      .brand-name {
        font-size: 18px;
        font-weight: 800;
        color: #0A233F;
      }
      .brand-clinician {
        font-size: 13px;
        color: #2F8F8A;
        font-weight: 600;
      }
      .brand-right {
        display: flex;
        align-items: center;
        gap: 10px;
        font-family: 'JetBrains Mono', monospace;
        font-size: 14px;
        font-weight: 700;
        color: #0A233F;
        background: #FFF3E8;
        padding: 8px 18px;
        border-radius: 999px;
        border: 1px solid rgba(194, 120, 80, 0.25);
      }
    </style>
  </head>
  <body>
    <div class="bg-grid"></div>
    <div class="content">
      <!-- Top Row -->
      <div class="top-row">
        <div class="clinic-pill">
          <div class="pill-dot"></div>
          <span>Pediatric Neurodiversity Protocol</span>
        </div>
        <div class="meta-tag">Evidence-Based Guidance</div>
      </div>

      <!-- Headline -->
      <div class="headline-section">
        <h1 class="main-title">When Words Stop Working: <em>The 3-Step Reset</em></h1>
        <p class="sub-title">During a sensory meltdown, verbal logic fails. Shift directly to visual & nervous-system regulation.</p>
      </div>

      <!-- 3 Visual Step Cards -->
      <div class="cards-grid">
        <!-- Card 1 -->
        <div class="step-card">
          <div class="card-step-badge">STEP 01</div>
          <div class="card-icon-wrap">
            <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
              <circle cx="60" cy="60" r="50" fill="#E8F4F3"/>
              <!-- Speech bubble -->
              <path d="M30 50 C30 35 45 25 60 25 C75 25 90 35 90 50 C90 65 75 75 60 75 C52 75 46 72 40 68 L28 73 L32 62 C30 58 30 54 30 50 Z" fill="#FFF" stroke="#0A233F" stroke-width="4"/>
              <!-- Sleeping moon / zzz -->
              <text x="50" y="48" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="16" fill="#2F8F8A">Z</text>
              <text x="62" y="40" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="12" fill="#2F8F8A">z</text>
              <!-- Mute bar -->
              <line x1="42" y1="62" x2="78" y2="62" stroke="#C27850" stroke-width="4" stroke-linecap="round"/>
            </svg>
          </div>
          <h2 class="card-title">Pause Words</h2>
          <p class="card-desc">Zero interrogations, lectures, or rationalizing. Cognitive buffer is at 0%.</p>
        </div>

        <!-- Card 2 -->
        <div class="step-card">
          <div class="card-step-badge">STEP 02</div>
          <div class="card-icon-wrap">
            <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
              <circle cx="60" cy="60" r="50" fill="#FFF3E8"/>
              <!-- Headphones Arc -->
              <path d="M35 65 C32 35 48 22 60 22 C72 22 88 35 85 65" stroke="#0A233F" stroke-width="5" stroke-linecap="round" fill="none"/>
              <!-- Ear cups -->
              <rect x="28" y="55" width="14" height="24" rx="7" fill="#2F8F8A" stroke="#0A233F" stroke-width="3"/>
              <rect x="78" y="55" width="14" height="24" rx="7" fill="#2F8F8A" stroke="#0A233F" stroke-width="3"/>
              <!-- Sound wave dimming -->
              <path d="M22 60 Q18 67 22 74" stroke="#C27850" stroke-width="2.5" stroke-linecap="round"/>
              <path d="M98 60 Q102 67 98 74" stroke="#C27850" stroke-width="2.5" stroke-linecap="round"/>
              <!-- Cozy cloud base -->
              <path d="M42 85 C35 85 30 80 30 74 C30 68 36 64 42 66 C45 56 55 52 65 52 C73 52 80 57 82 64 C86 64 90 68 90 74 C90 80 85 85 78 85 Z" fill="#FFF" stroke="#0A233F" stroke-width="2.5"/>
            </svg>
          </div>
          <h2 class="card-title">Dim Sensory Noise</h2>
          <p class="card-desc">Lower room lighting, offer cozy weighted pressure, remove auditory noise.</p>
        </div>

        <!-- Card 3 -->
        <div class="step-card">
          <div class="card-step-badge">STEP 03</div>
          <div class="card-icon-wrap">
            <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
              <circle cx="60" cy="60" r="50" fill="#E8F4F3"/>
              <!-- Breath ripple -->
              <circle cx="60" cy="55" r="32" stroke="#2F8F8A" stroke-width="2" stroke-dasharray="3 4"/>
              <!-- Heart -->
              <path d="M60 48 C55 40 42 40 42 50 C42 60 55 68 60 74 C65 68 78 60 78 50 C78 40 65 40 60 48 Z" fill="#C27850" stroke="#0A233F" stroke-width="3"/>
              <!-- Caring hands -->
              <path d="M35 82 C45 76 54 78 60 72 C58 76 52 82 42 88 Z" fill="#FFF" stroke="#0A233F" stroke-width="3"/>
              <path d="M85 82 C75 76 66 78 60 72 C62 76 68 82 78 88 Z" fill="#FFF" stroke="#0A233F" stroke-width="3"/>
            </svg>
          </div>
          <h2 class="card-title">Lend Your Calm</h2>
          <p class="card-desc">Children borrow regulation from calm adults. Inhale slowly and anchor the space.</p>
        </div>
      </div>

      <!-- Bottom Brand Footer -->
      <div class="brand-footer">
        <div class="brand-left">
          <img class="brand-logo" src="${logoBase64}" alt="Rabbia Psychologist Official Circular Seal Logo" />
          <div class="brand-details">
            <div class="brand-name">Rabbia Psychologist Child Development Services</div>
            <div class="brand-clinician">Rabbia Ashraf | Consultant Clinical Child Psychologist (ADOS-2 Certified)</div>
          </div>
        </div>
        <div class="brand-right">
          <span>🌐 rabbiapsychologist.com</span>
        </div>
      </div>
    </div>
  </body>
  </html>`;

  await pageSquare.setContent(squareHtml, { waitUntil: 'load' });
  await pageSquare.waitForTimeout(600);
  const squarePath = path.join(assetsDir, 'sensory_reset_square_1200x1200.png');
  const artifactSquare = path.join(artifactDir, 'sensory_reset_square_1200x1200.png');
  await pageSquare.screenshot({ path: squarePath, type: 'png' });
  fs.copyFileSync(squarePath, artifactSquare);
  console.log(`Saved 1200x1200 Square Card: ${squarePath}`);
  await pageSquare.close();

  // 2. GENERATE PINTEREST PIN (1000 x 1500)
  console.log('Rendering 1000x1500 Pinterest Pin...');
  const pagePin = await browser.newPage();
  await pagePin.setViewportSize({ width: 1000, height: 1500 });

  const pinHtml = `<!DOCTYPE html>
  <html>
  <head>
    <meta charset="utf-8">
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@600;700&display=swap');
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body {
        width: 1000px;
        height: 1500px;
        background: #FFF9F2;
        font-family: 'Plus Jakarta Sans', sans-serif;
        color: #0A233F;
        padding: 56px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        position: relative;
        overflow: hidden;
      }
      .bg-grid {
        position: absolute;
        inset: 0;
        background-image: 
          radial-gradient(#2F8F8A 0.9px, transparent 0.9px),
          radial-gradient(#C27850 0.9px, #FFF9F2 0.9px);
        background-size: 36px 36px;
        opacity: 0.12;
        z-index: 1;
      }
      .content {
        position: relative;
        z-index: 10;
        height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
      }
      .pin-badge {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        padding: 8px 22px;
        background: #C27850;
        color: #FFF;
        border-radius: 999px;
        font-size: 14px;
        font-weight: 800;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        align-self: flex-start;
      }
      .pin-title {
        font-family: 'Playfair Display', Georgia, serif;
        font-size: 58px;
        font-weight: 800;
        line-height: 1.15;
        color: #0A233F;
        margin-top: 20px;
      }
      .pin-title em { color: #2F8F8A; font-style: italic; }
      .pin-sub {
        font-size: 20px;
        color: #4A5B6D;
        font-weight: 500;
        margin-top: 12px;
      }

      .vertical-steps {
        display: flex;
        flex-direction: column;
        gap: 24px;
        margin: 36px 0;
      }
      .vert-card {
        background: #FFFFFF;
        border-radius: 24px;
        padding: 24px;
        border: 2px solid rgba(47, 143, 138, 0.14);
        box-shadow: 0 12px 28px rgba(10, 35, 63, 0.05);
        display: flex;
        align-items: center;
        gap: 24px;
      }
      .vert-icon-box {
        width: 110px;
        height: 110px;
        border-radius: 20px;
        background: #FFF3E8;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      .vert-info {
        display: flex;
        flex-direction: column;
      }
      .vert-step-num {
        font-family: 'JetBrains Mono', monospace;
        font-size: 13px;
        font-weight: 800;
        color: #C27850;
        letter-spacing: 0.1em;
      }
      .vert-title {
        font-family: 'Playfair Display', Georgia, serif;
        font-size: 26px;
        font-weight: 700;
        color: #0A233F;
        margin: 4px 0 6px 0;
      }
      .vert-desc {
        font-size: 16px;
        color: #556677;
        line-height: 1.45;
      }

      .pin-footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        background: #FFFFFF;
        padding: 16px 28px;
        border-radius: 999px;
        border: 1.5px solid rgba(10, 35, 63, 0.1);
        box-shadow: 0 10px 30px rgba(10, 35, 63, 0.06);
      }
      .pin-logo-box {
        display: flex;
        align-items: center;
        gap: 16px;
      }
      .pin-logo {
        width: 60px;
        height: 60px;
        border-radius: 50%;
      }
    </style>
  </head>
  <body>
    <div class="bg-grid"></div>
    <div class="content">
      <div>
        <div class="pin-badge">Visual Parenting Guide</div>
        <h1 class="pin-title">Meltdown vs. Tantrum: <em>The 3-Step Sensory Protocol</em></h1>
        <p class="pin-sub">When your child's emotional tank drops to 0%, logic cannot reach them. Here is what to do instead:</p>
      </div>

      <div class="vertical-steps">
        <div class="vert-card">
          <div class="vert-icon-box">
            <svg width="70" height="70" viewBox="0 0 120 120" fill="none">
              <circle cx="60" cy="60" r="50" fill="#E8F4F3"/>
              <path d="M30 50 C30 35 45 25 60 25 C75 25 90 35 90 50 C90 65 75 75 60 75 C52 75 46 72 40 68 L28 73 L32 62 C30 58 30 54 30 50 Z" fill="#FFF" stroke="#0A233F" stroke-width="4"/>
              <line x1="42" y1="62" x2="78" y2="62" stroke="#C27850" stroke-width="4" stroke-linecap="round"/>
            </svg>
          </div>
          <div class="vert-info">
            <div class="vert-step-num">STEP 01 • DE-ESCALATION</div>
            <div class="vert-title">Stop Explaining & Asking Questions</div>
            <div class="vert-desc">Verbal questioning triggers fight-or-flight in an overloaded child. Hold silence or soft humming.</div>
          </div>
        </div>

        <div class="vert-card">
          <div class="vert-icon-box">
            <svg width="70" height="70" viewBox="0 0 120 120" fill="none">
              <circle cx="60" cy="60" r="50" fill="#FFF3E8"/>
              <path d="M35 65 C32 35 48 22 60 22 C72 22 88 35 85 65" stroke="#0A233F" stroke-width="5" stroke-linecap="round" fill="none"/>
              <rect x="28" y="55" width="14" height="24" rx="7" fill="#2F8F8A" stroke="#0A233F" stroke-width="3"/>
              <rect x="78" y="55" width="14" height="24" rx="7" fill="#2F8F8A" stroke="#0A233F" stroke-width="3"/>
            </svg>
          </div>
          <div class="vert-info">
            <div class="vert-step-num">STEP 02 • SENSORY DIET</div>
            <div class="vert-title">Dim Lights & Remove Auditory Triggers</div>
            <div class="vert-desc">Provide deep-pressure seating, weighted blankets, noise-reducing headphones, or a dark tent corner.</div>
          </div>
        </div>

        <div class="vert-card">
          <div class="vert-icon-box">
            <svg width="70" height="70" viewBox="0 0 120 120" fill="none">
              <circle cx="60" cy="60" r="50" fill="#E8F4F3"/>
              <path d="M60 48 C55 40 42 40 42 50 C42 60 55 68 60 74 C65 68 78 60 78 50 C78 40 65 40 60 48 Z" fill="#C27850" stroke="#0A233F" stroke-width="3"/>
            </svg>
          </div>
          <div class="vert-info">
            <div class="vert-step-num">STEP 03 • CO-REGULATION</div>
            <div class="vert-title">Lend Your Nervous System Calm</div>
            <div class="vert-desc">Slow your breathing down to 4s in / 6s out. Sit nearby without demands. Be their emotional anchor.</div>
          </div>
        </div>
      </div>

      <div class="pin-footer">
        <div class="pin-logo-box">
          <img class="pin-logo" src="${logoBase64}" alt="Rabbia Psychologist Official Circular Seal Logo" />
          <div>
            <div style="font-size: 17px; font-weight: 800; color: #0A233F;">Rabbia Psychologist</div>
            <div style="font-size: 13px; font-weight: 600; color: #2F8F8A;">Child Development Services</div>
          </div>
        </div>
        <div style="font-family: 'JetBrains Mono', monospace; font-size: 14px; font-weight: 700; color: #C27850;">
          rabbiapsychologist.com
        </div>
      </div>
    </div>
  </body>
  </html>`;

  await pagePin.setContent(pinHtml, { waitUntil: 'load' });
  await pagePin.waitForTimeout(600);
  const pinPath = path.join(assetsDir, 'sensory_reset_pinterest_pin_1000x1500.png');
  const artifactPin = path.join(artifactDir, 'sensory_reset_pinterest_pin_1000x1500.png');
  await pagePin.screenshot({ path: pinPath, type: 'png' });
  fs.copyFileSync(pinPath, artifactPin);
  console.log(`Saved 1000x1500 Pinterest Pin: ${pinPath}`);
  await pagePin.close();

  await browser.close();
  console.log('All static graphics generated successfully!');
})();
