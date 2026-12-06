const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });

  const logoPath = path.resolve('public', 'official_logo.png');
  const logoBase64 = 'data:image/png;base64,' + fs.readFileSync(logoPath).toString('base64');

  // 1. PERSONAL PROFILE BANNER - WHITE / LIGHT THEME (1584 x 396)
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
      @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&family=Playfair+Display:ital,wght@0,600;0,700;1,600;1,700&display=swap');
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body {
        width: 1584px;
        height: 396px;
        /* Warm Sanctuary Ivory / Cream palette */
        background: linear-gradient(135deg, #FAF7F2 0%, #FFFFFF 45%, #F4EFEB 100%);
        font-family: 'Plus Jakarta Sans', sans-serif;
        color: #0A233F;
        position: relative;
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 75px 0 355px; /* Clearance on left for profile avatar */
      }
      /* Subtle luxury gold grid and ambient warmth */
      .bg-decor {
        position: absolute;
        inset: 0;
        background-image: 
          radial-gradient(circle at 85% 35%, rgba(197, 160, 89, 0.12) 0%, transparent 45%),
          radial-gradient(circle at 20% 75%, rgba(60, 110, 90, 0.08) 0%, transparent 40%),
          linear-gradient(rgba(197, 160, 89, 0.06) 1px, transparent 1px),
          linear-gradient(90deg, rgba(197, 160, 89, 0.06) 1px, transparent 1px);
        background-size: 100% 100%, 100% 100%, 40px 40px, 40px 40px;
        pointer-events: none;
      }
      .gold-ring-1 {
        position: absolute;
        width: 580px;
        height: 580px;
        border-radius: 50%;
        border: 1.5px solid rgba(197, 160, 89, 0.25);
        right: -100px;
        top: -90px;
        pointer-events: none;
      }
      .gold-ring-2 {
        position: absolute;
        width: 700px;
        height: 700px;
        border-radius: 50%;
        border: 1px dashed rgba(197, 160, 89, 0.18);
        right: -160px;
        top: -150px;
        pointer-events: none;
      }
      .left-content {
        position: relative;
        z-index: 10;
        max-width: 790px;
      }
      .badge-container {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        background: #FFFFFF;
        border: 1.5px solid #C5A059;
        padding: 5px 16px;
        border-radius: 9999px;
        margin-bottom: 12px;
        box-shadow: 0 4px 12px rgba(10, 35, 63, 0.06);
      }
      .badge-leaf {
        font-size: 13px;
        color: #3C6E5A;
      }
      .badge-text {
        font-size: 12.5px;
        font-weight: 800;
        letter-spacing: 2px;
        text-transform: uppercase;
        color: #9B783E;
      }
      .headline {
        font-size: 41px;
        font-weight: 900;
        line-height: 1.15;
        letter-spacing: -0.6px;
        margin-bottom: 10px;
        color: #0A233F;
      }
      .headline span.architect {
        color: #B38E46;
        font-family: 'Playfair Display', serif;
        font-style: italic;
        font-weight: 700;
        letter-spacing: 0.2px;
      }
      .subheadline {
        font-size: 17.5px;
        font-weight: 500;
        color: #334E68;
        line-height: 1.45;
        margin-bottom: 20px;
      }
      .pills {
        display: flex;
        gap: 9px;
        flex-wrap: wrap;
      }
      .pill {
        background: #FFFFFF;
        border: 1px solid #D8CFC4;
        padding: 6px 14px;
        border-radius: 8px;
        font-size: 12.5px;
        font-weight: 700;
        color: #0A233F;
        display: flex;
        align-items: center;
        gap: 6px;
        box-shadow: 0 2px 6px rgba(10, 35, 63, 0.04);
      }
      .pill.sage {
        background: #EBF3EE;
        border-color: #A3C2B0;
        color: #2F6352;
      }
      .pill.gold {
        background: #FDF9F0;
        border-color: #E2CCA2;
        color: #8C6A2E;
      }
      .right-card {
        position: relative;
        z-index: 10;
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        background: #FFFFFF;
        border: 2px solid #E6DFD3;
        border-top: 3px solid #C5A059;
        border-radius: 22px;
        padding: 22px 28px;
        box-shadow: 0 18px 40px -12px rgba(10, 35, 63, 0.12), 0 0 25px rgba(197, 160, 89, 0.1);
        flex-shrink: 0;
        min-width: 295px;
      }
      .logo-img {
        width: 108px;
        height: 108px;
        border-radius: 50%;
        background: #FFFFFF;
        padding: 2px;
        box-shadow: 0 6px 20px rgba(10, 35, 63, 0.1), 0 0 0 2px #C5A059;
        margin-bottom: 12px;
      }
      .card-url {
        font-size: 18px;
        font-weight: 900;
        color: #0A233F;
        letter-spacing: -0.3px;
        margin-bottom: 4px;
      }
      .card-tag {
        font-size: 11px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 1.5px;
        color: #9B783E;
        margin-bottom: 12px;
      }
      .cta-button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        background: #0A233F;
        color: #FAF7F2;
        font-size: 13px;
        font-weight: 800;
        padding: 9px 20px;
        border-radius: 10px;
        box-shadow: 0 4px 14px rgba(10, 35, 63, 0.25);
        border: 1px solid #C5A059;
        letter-spacing: 0.3px;
      }
    </style>
  </head>
  <body>
    <div class="bg-decor"></div>
    <div class="gold-ring-1"></div>
    <div class="gold-ring-2"></div>

    <div class="left-content">
      <div class="badge-container">
        <span class="badge-leaf">🌿</span>
        <span class="badge-text">THE BEHAVIOR ARCHITECT</span>
      </div>
      <h1 class="headline">Rabbia Ashraf | <span class="architect">The Behavior Architect</span></h1>
      <p class="subheadline">Architecting emotional regulation, sensory resilience, and parent-led clarity for children with Autism & ADHD worldwide.</p>
      <div class="pills">
        <div class="pill gold">🎓 MS Clinical Psychology</div>
        <div class="pill">🧬 Certified ADOS-2 Administrator</div>
        <div class="pill">⚡ International Behaviour Therapist® (IBT)</div>
        <div class="pill sage">🌎 Zero-Child-Stress Telehealth</div>
      </div>
    </div>

    <div class="right-card">
      <img src="${logoBase64}" class="logo-img" alt="Rabbia Psychologist Official Logo" />
      <div class="card-url">rabbiapsychologist.com</div>
      <div class="card-tag">Child Development Services</div>
      <div class="cta-button">Book Parent Consultation →</div>
    </div>
  </body>
  </html>
  `;

  await pagePersonal.setContent(htmlPersonal);
  await pagePersonal.waitForTimeout(1000);
  const personalOut = path.resolve('public', 'linkedin_banner_white_theme.png');
  await pagePersonal.screenshot({ path: personalOut });
  console.log('Saved white theme personal banner to:', personalOut);

  // Also update default banner to this white theme so both are accessible
  const defaultPersonalOut = path.resolve('public', 'linkedin_banner_the_behavior_architect.png');
  fs.copyFileSync(personalOut, defaultPersonalOut);

  // 2. COMPANY PAGE BANNER - WHITE / LIGHT THEME (1128 x 191)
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
        background: linear-gradient(135deg, #FAF7F2 0%, #FFFFFF 50%, #F5F0EA 100%);
        font-family: 'Plus Jakarta Sans', sans-serif;
        color: #0A233F;
        position: relative;
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 45px 0 165px; /* Clearance on left for company square logo */
      }
      .bg-decor {
        position: absolute;
        inset: 0;
        background-image: 
          radial-gradient(circle at 15% 40%, rgba(197, 160, 89, 0.1) 0%, transparent 40%),
          radial-gradient(circle at 85% 70%, rgba(60, 110, 90, 0.08) 0%, transparent 50%),
          linear-gradient(rgba(197, 160, 89, 0.05) 1px, transparent 1px),
          linear-gradient(90deg, rgba(197, 160, 89, 0.05) 1px, transparent 1px);
        background-size: 100% 100%, 100% 100%, 30px 30px, 30px 30px;
        pointer-events: none;
      }
      .title {
        font-size: 23px;
        font-weight: 900;
        margin-bottom: 4px;
        color: #0A233F;
      }
      .title span.gold {
        color: #9B783E;
      }
      .desc {
        font-size: 13px;
        color: #334E68;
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
        background: #FFFFFF;
        border: 1px solid #D8CFC4;
        color: #0A233F;
        padding: 3px 9px;
        border-radius: 6px;
        box-shadow: 0 1px 4px rgba(10, 35, 63, 0.04);
      }
      .badge.gold {
        border-color: #C5A059;
        color: #9B783E;
        background: #FDF9F0;
      }
      .right-box {
        display: flex;
        align-items: center;
        gap: 16px;
      }
      .logo-sm {
        width: 74px;
        height: 74px;
        border-radius: 50%;
        background: #FFFFFF;
        padding: 2px;
        box-shadow: 0 4px 14px rgba(10, 35, 63, 0.12), 0 0 0 1.5px #C5A059;
      }
      .site-info {
        text-align: right;
      }
      .url {
        font-size: 16px;
        font-weight: 900;
        color: #0A233F;
        letter-spacing: -0.2px;
      }
      .suburl {
        font-size: 11px;
        font-weight: 800;
        color: #9B783E;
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
  const companyOut = path.resolve('public', 'linkedin_company_banner_white_theme.png');
  await pageCompany.screenshot({ path: companyOut });
  console.log('Saved white theme company banner to:', companyOut);

  const defaultCompanyOut = path.resolve('public', 'linkedin_company_banner.png');
  fs.copyFileSync(companyOut, defaultCompanyOut);

  await browser.close();
})();
