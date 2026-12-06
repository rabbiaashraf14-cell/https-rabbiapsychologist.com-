const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });

  // Read the uploaded official logo and convert to base64
  const logoPath = path.resolve('public', 'official_logo.png');
  const logoBase64 = 'data:image/png;base64,' + fs.readFileSync(logoPath).toString('base64');

  // 1. PERSONAL PROFILE BANNER (1584 x 396)
  const pagePersonal = await browser.newPage({ 
    viewport: { width: 1584, height: 396 }, 
    deviceScaleFactor: 2 
  });

  const htmlPersonal = `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="utf-8">
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&family=Cinzel:wght@600;700;800&family=Playfair+Display:ital,wght@0,600;0,700;1,600&display=swap');
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body {
        width: 1584px;
        height: 396px;
        /* Brand Navy Deep Palette: #0A233F with subtle organic gradient */
        background: radial-gradient(circle at 85% 30%, #113359 0%, #0A233F 55%, #06172B 100%);
        font-family: 'Plus Jakarta Sans', sans-serif;
        color: #FAF7F2;
        position: relative;
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 75px 0 355px; /* Generous clearance for user avatar on left */
      }
      /* Subtle luxury gold & sage geometric lines */
      .bg-decor {
        position: absolute;
        inset: 0;
        background-image: 
          radial-gradient(circle at 18% 50%, rgba(197, 160, 89, 0.08) 0%, transparent 45%),
          radial-gradient(circle at 85% 65%, rgba(60, 110, 90, 0.15) 0%, transparent 50%),
          linear-gradient(rgba(197, 160, 89, 0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(197, 160, 89, 0.04) 1px, transparent 1px);
        background-size: 100% 100%, 100% 100%, 44px 44px, 44px 44px;
        pointer-events: none;
      }
      .gold-arc {
        position: absolute;
        width: 600px;
        height: 600px;
        border-radius: 50%;
        border: 1px solid rgba(197, 160, 89, 0.18);
        right: -120px;
        top: -100px;
        pointer-events: none;
      }
      .gold-arc-2 {
        position: absolute;
        width: 720px;
        height: 720px;
        border-radius: 50%;
        border: 1px dashed rgba(197, 160, 89, 0.10);
        right: -180px;
        top: -160px;
        pointer-events: none;
      }
      .left-content {
        position: relative;
        z-index: 10;
        max-width: 780px;
      }
      .badge-container {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        background: rgba(10, 35, 63, 0.7);
        border: 1px solid #C5A059;
        padding: 5px 16px;
        border-radius: 9999px;
        margin-bottom: 12px;
        box-shadow: 0 4px 14px rgba(0,0,0,0.25);
      }
      .badge-leaf {
        color: #C5A059;
        font-size: 13px;
      }
      .badge-text {
        font-size: 12.5px;
        font-weight: 800;
        letter-spacing: 2px;
        text-transform: uppercase;
        color: #E6DFD3;
      }
      .headline {
        font-size: 40px;
        font-weight: 900;
        line-height: 1.15;
        letter-spacing: -0.5px;
        margin-bottom: 10px;
        color: #FAF7F2;
      }
      .headline span.architect {
        color: #C5A059;
        font-family: 'Playfair Display', serif;
        font-style: italic;
        font-weight: 700;
        letter-spacing: 0.5px;
      }
      .subheadline {
        font-size: 17.5px;
        font-weight: 400;
        color: #E6DFD3;
        line-height: 1.45;
        margin-bottom: 20px;
        opacity: 0.95;
      }
      .pills {
        display: flex;
        gap: 9px;
        flex-wrap: wrap;
      }
      .pill {
        background: rgba(250, 247, 242, 0.07);
        border: 1px solid rgba(197, 160, 89, 0.35);
        padding: 6px 13px;
        border-radius: 8px;
        font-size: 12.5px;
        font-weight: 600;
        color: #FAF7F2;
        display: flex;
        align-items: center;
        gap: 6px;
      }
      .pill.sage {
        background: rgba(60, 110, 90, 0.25);
        border-color: rgba(60, 110, 90, 0.6);
        color: #EBF3EE;
      }
      .right-card {
        position: relative;
        z-index: 10;
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        background: linear-gradient(180deg, rgba(14, 43, 74, 0.85) 0%, rgba(8, 26, 48, 0.95) 100%);
        border: 1.5px solid rgba(197, 160, 89, 0.45);
        border-radius: 22px;
        padding: 22px 28px;
        box-shadow: 0 16px 36px -10px rgba(0, 0, 0, 0.6), 0 0 30px rgba(197, 160, 89, 0.1);
        backdrop-filter: blur(10px);
        flex-shrink: 0;
        min-width: 290px;
      }
      .logo-img {
        width: 105px;
        height: 105px;
        border-radius: 50%;
        background: #FAF7F2;
        padding: 4px;
        box-shadow: 0 6px 18px rgba(0,0,0,0.35), 0 0 0 2px #C5A059;
        margin-bottom: 12px;
      }
      .card-url {
        font-size: 17.5px;
        font-weight: 800;
        color: #FAF7F2;
        letter-spacing: -0.2px;
        margin-bottom: 4px;
      }
      .card-tag {
        font-size: 11px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 1.5px;
        color: #C5A059;
        margin-bottom: 12px;
      }
      .cta-button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        background: linear-gradient(135deg, #C5A059 0%, #B38E46 100%);
        color: #0A233F;
        font-size: 13px;
        font-weight: 800;
        padding: 8px 18px;
        border-radius: 10px;
        box-shadow: 0 4px 14px rgba(197, 160, 89, 0.35);
        letter-spacing: 0.3px;
      }
    </style>
  </head>
  <body>
    <div class="bg-decor"></div>
    <div class="gold-arc"></div>
    <div class="gold-arc-2"></div>

    <div class="left-content">
      <div class="badge-container">
        <span class="badge-leaf">🌿</span>
        <span class="badge-text">THE BEHAVIOR ARCHITECT</span>
      </div>
      <h1 class="headline">Rabbia Ashraf | <span class="architect">The Behavior Architect</span></h1>
      <p class="subheadline">Architecting emotional regulation, sensory resilience, and parent-led clarity for children with Autism & ADHD worldwide.</p>
      <div class="pills">
        <div class="pill">🎓 MS Clinical Psychology</div>
        <div class="pill">🧬 Certified ADOS-2 Administrator</div>
        <div class="pill">⚡ International Behaviour Therapist® (IBT)</div>
        <div class="pill sage">🌎 Zero-Child-Stress Telehealth</div>
      </div>
    </div>

    <div class="right-card">
      <img src="${logoBase64}" class="logo-img" alt="Rabbia Psychologist Logo" />
      <div class="card-url">rabbiapsychologist.com</div>
      <div class="card-tag">Child Development Services</div>
      <div class="cta-button">Book Parent Consultation →</div>
    </div>
  </body>
  </html>
  `;

  await pagePersonal.setContent(htmlPersonal);
  await pagePersonal.waitForTimeout(1000);
  const personalOut = path.resolve('public', 'linkedin_banner_the_behavior_architect.png');
  await pagePersonal.screenshot({ path: personalOut });
  console.log('Updated personal banner to match logo:', personalOut);

  // 2. COMPANY PAGE BANNER (1128 x 191)
  const pageCompany = await browser.newPage({ 
    viewport: { width: 1128, height: 191 }, 
    deviceScaleFactor: 2 
  });

  const htmlCompany = `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="utf-8">
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800;900&family=Playfair+Display:ital,wght@0,600;1,600&display=swap');
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body {
        width: 1128px;
        height: 191px;
        background: radial-gradient(circle at 80% 40%, #113359 0%, #0A233F 60%, #06172B 100%);
        font-family: 'Plus Jakarta Sans', sans-serif;
        color: #FAF7F2;
        position: relative;
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 45px 0 165px; /* Clearance on left for company logo */
      }
      .bg-decor {
        position: absolute;
        inset: 0;
        background-image: 
          radial-gradient(circle at 15% 40%, rgba(197, 160, 89, 0.08) 0%, transparent 40%),
          radial-gradient(circle at 85% 70%, rgba(60, 110, 90, 0.15) 0%, transparent 50%),
          linear-gradient(rgba(197, 160, 89, 0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(197, 160, 89, 0.04) 1px, transparent 1px);
        background-size: 100% 100%, 100% 100%, 34px 34px, 34px 34px;
        pointer-events: none;
      }
      .title {
        font-size: 23px;
        font-weight: 800;
        margin-bottom: 4px;
        color: #FAF7F2;
      }
      .title span.gold {
        color: #C5A059;
      }
      .title span.italic {
        font-family: 'Playfair Display', serif;
        font-style: italic;
        font-weight: 600;
      }
      .desc {
        font-size: 13px;
        color: #E6DFD3;
        max-width: 630px;
        line-height: 1.4;
      }
      .badges {
        display: flex;
        gap: 8px;
        margin-top: 8px;
      }
      .badge {
        font-size: 10.5px;
        font-weight: 700;
        background: rgba(250, 247, 242, 0.08);
        border: 1px solid rgba(197, 160, 89, 0.35);
        color: #FAF7F2;
        padding: 3px 9px;
        border-radius: 6px;
      }
      .badge.gold {
        border-color: #C5A059;
        color: #C5A059;
      }
      .right-box {
        display: flex;
        align-items: center;
        gap: 16px;
      }
      .logo-sm {
        width: 72px;
        height: 72px;
        border-radius: 50%;
        background: #FAF7F2;
        padding: 3px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.35), 0 0 0 1.5px #C5A059;
      }
      .site-info {
        text-align: right;
      }
      .url {
        font-size: 16px;
        font-weight: 800;
        color: #FAF7F2;
        letter-spacing: -0.2px;
      }
      .suburl {
        font-size: 11px;
        font-weight: 700;
        color: #C5A059;
        text-transform: uppercase;
        letter-spacing: 1px;
        margin-top: 3px;
      }
    </style>
  </head>
  <body>
    <div class="bg-decor"></div>
    <div>
      <div class="title">Rabbia Psychologist <span class="gold">Child Development Services</span></div>
      <div class="desc">Multidisciplinary Child Neurodevelopment, ADOS-2 Diagnostics & Parent-Led Behavioral Architecture.</div>
      <div class="badges">
        <div class="badge gold">The Behavior Architect™</div>
        <div class="badge">Autism & ADHD</div>
        <div class="badge">School SEN / IEP</div>
        <div class="badge">Global Telehealth</div>
      </div>
    </div>
    <div class="right-box">
      <div class="site-info">
        <div class="url">rabbiapsychologist.com</div>
        <div class="suburl">Specialist Practice</div>
      </div>
      <img src="${logoBase64}" class="logo-sm" alt="Logo" />
    </div>
  </body>
  </html>
  `;

  await pageCompany.setContent(htmlCompany);
  await pageCompany.waitForTimeout(1000);
  const companyOut = path.resolve('public', 'linkedin_company_banner.png');
  await pageCompany.screenshot({ path: companyOut });
  console.log('Updated company banner to match logo:', companyOut);

  await browser.close();
})();
