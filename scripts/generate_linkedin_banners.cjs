const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });

  // 1. Personal Profile Banner (1584 x 396)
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
      @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap');
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body {
        width: 1584px;
        height: 396px;
        background: linear-gradient(135deg, #050a14 0%, #0a172c 50%, #0f274a 100%);
        font-family: 'Plus Jakarta Sans', sans-serif;
        color: #ffffff;
        position: relative;
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 70px 0 350px; /* Space on left for circular profile avatar overlay */
      }
      .grid-pattern {
        position: absolute;
        inset: 0;
        background-image: 
          radial-gradient(circle at 25% 30%, rgba(56, 189, 248, 0.15) 0%, transparent 45%),
          radial-gradient(circle at 80% 65%, rgba(99, 102, 241, 0.18) 0%, transparent 50%),
          linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
        background-size: 100% 100%, 100% 100%, 36px 36px, 36px 36px;
        pointer-events: none;
      }
      .accent-glow {
        position: absolute;
        bottom: -80px;
        right: 150px;
        width: 320px;
        height: 320px;
        background: radial-gradient(circle, rgba(14, 165, 233, 0.25) 0%, transparent 70%);
        filter: blur(40px);
        pointer-events: none;
      }
      .moniker-badge {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        background: linear-gradient(90deg, rgba(56, 189, 248, 0.18) 0%, rgba(99, 102, 241, 0.15) 100%);
        border: 1px solid rgba(56, 189, 248, 0.4);
        padding: 6px 18px;
        border-radius: 9999px;
        margin-bottom: 12px;
      }
      .moniker-dot {
        width: 9px;
        height: 9px;
        border-radius: 50%;
        background-color: #38bdf8;
        box-shadow: 0 0 10px #38bdf8;
      }
      .moniker-text {
        font-size: 13px;
        font-weight: 800;
        letter-spacing: 2px;
        text-transform: uppercase;
        color: #7dd3fc;
      }
      .headline {
        font-size: 42px;
        font-weight: 900;
        line-height: 1.15;
        letter-spacing: -0.6px;
        margin-bottom: 10px;
        color: #ffffff;
      }
      .headline span.architect {
        background: linear-gradient(90deg, #38bdf8 0%, #818cf8 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
      }
      .subheadline {
        font-size: 18px;
        font-weight: 500;
        color: #94a3b8;
        max-width: 740px;
        line-height: 1.4;
        margin-bottom: 20px;
      }
      .pills {
        display: flex;
        gap: 10px;
        flex-wrap: wrap;
      }
      .pill {
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.12);
        padding: 6px 14px;
        border-radius: 8px;
        font-size: 13px;
        font-weight: 600;
        color: #e2e8f0;
      }
      .cta-box {
        background: rgba(10, 22, 44, 0.85);
        border: 1px solid rgba(56, 189, 248, 0.35);
        border-radius: 18px;
        padding: 24px 28px;
        text-align: right;
        backdrop-filter: blur(12px);
        box-shadow: 0 20px 40px -10px rgba(0, 0, 0, 0.6);
        flex-shrink: 0;
      }
      .cta-subtitle {
        font-size: 11px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 1.8px;
        color: #38bdf8;
        margin-bottom: 5px;
      }
      .cta-domain {
        font-size: 20px;
        font-weight: 800;
        color: #ffffff;
        margin-bottom: 12px;
        letter-spacing: -0.3px;
      }
      .cta-btn {
        display: inline-block;
        background: linear-gradient(135deg, #0284c7 0%, #2563eb 100%);
        color: white;
        font-size: 13.5px;
        font-weight: 700;
        padding: 9px 20px;
        border-radius: 10px;
        box-shadow: 0 4px 15px rgba(37, 99, 235, 0.4);
      }
    </style>
  </head>
  <body>
    <div class="grid-pattern"></div>
    <div class="accent-glow"></div>
    <div style="position: relative; z-index: 10;">
      <div class="moniker-badge">
        <div class="moniker-dot"></div>
        <div class="moniker-text">THE BEHAVIOR ARCHITECT</div>
      </div>
      <h1 class="headline">Rabbia Ashraf | <span class="architect">The Behavior Architect</span></h1>
      <p class="subheadline">Architecting emotional regulation, sensory resilience, and parent-led clarity for children with Autism & ADHD worldwide.</p>
      <div class="pills">
        <div class="pill">🎓 MS Clinical Psychology</div>
        <div class="pill">🧬 Certified ADOS-2 Administrator</div>
        <div class="pill">⚡ International Behaviour Therapist® (IBT)</div>
        <div class="pill">🌎 Zero-Child-Stress Telehealth</div>
      </div>
    </div>
    <div class="cta-box" style="position: relative; z-index: 10;">
      <div class="cta-subtitle">Clinical Telehealth & Guidance</div>
      <div class="cta-domain">rabbiapsychologist.com</div>
      <div class="cta-btn">Book Parent Consultation →</div>
    </div>
  </body>
  </html>
  `;

  await pagePersonal.setContent(htmlPersonal);
  await pagePersonal.waitForTimeout(1000);
  const personalOut = path.resolve('public', 'linkedin_banner_the_behavior_architect.png');
  await pagePersonal.screenshot({ path: personalOut });
  console.log('Saved personal banner:', personalOut);

  // 2. Company Page Banner (1128 x 191)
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
      @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;700;800;900&display=swap');
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body {
        width: 1128px;
        height: 191px;
        background: linear-gradient(135deg, #050a14 0%, #0c1a30 60%, #112646 100%);
        font-family: 'Plus Jakarta Sans', sans-serif;
        color: #ffffff;
        position: relative;
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 45px 0 170px; /* Space on left for company square logo */
      }
      .grid-pattern {
        position: absolute;
        inset: 0;
        background-image: 
          radial-gradient(circle at 20% 30%, rgba(56, 189, 248, 0.15) 0%, transparent 50%),
          radial-gradient(circle at 85% 70%, rgba(99, 102, 241, 0.18) 0%, transparent 50%),
          linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
        background-size: 100% 100%, 100% 100%, 30px 30px, 30px 30px;
        pointer-events: none;
      }
      .title {
        font-size: 24px;
        font-weight: 900;
        margin-bottom: 4px;
        color: #ffffff;
      }
      .title span.highlight {
        color: #38bdf8;
      }
      .desc {
        font-size: 13px;
        color: #94a3b8;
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
        background: rgba(56, 189, 248, 0.12);
        border: 1px solid rgba(56, 189, 248, 0.3);
        color: #7dd3fc;
        padding: 3px 9px;
        border-radius: 6px;
      }
      .right-box {
        text-align: right;
        flex-shrink: 0;
      }
      .url {
        font-size: 16px;
        font-weight: 800;
        color: #ffffff;
        letter-spacing: -0.2px;
      }
      .suburl {
        font-size: 11px;
        font-weight: 700;
        color: #38bdf8;
        text-transform: uppercase;
        letter-spacing: 1px;
        margin-top: 3px;
      }
    </style>
  </head>
  <body>
    <div class="grid-pattern"></div>
    <div style="position: relative; z-index: 10;">
      <div class="title">Rabbia Psychologist <span class="highlight">Child Development Services</span></div>
      <div class="desc">Multidisciplinary Child Neurodevelopment, ADOS-2 Diagnostic Interpretation & Telehealth Parent Guidance.</div>
      <div class="badges">
        <div class="badge">The Behavior Architect™</div>
        <div class="badge">Autism & ADHD</div>
        <div class="badge">School SEN / IEP</div>
        <div class="badge">Parent Coaching</div>
      </div>
    </div>
    <div class="right-box" style="position: relative; z-index: 10;">
      <div class="url">rabbiapsychologist.com</div>
      <div class="suburl">Global Clinical Telehealth</div>
    </div>
  </body>
  </html>
  `;

  await pageCompany.setContent(htmlCompany);
  await pageCompany.waitForTimeout(1000);
  const companyOut = path.resolve('public', 'linkedin_company_banner.png');
  await pageCompany.screenshot({ path: companyOut });
  console.log('Saved company banner:', companyOut);

  await browser.close();
})();
