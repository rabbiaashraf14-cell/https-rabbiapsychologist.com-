const { chromium } = require('../social-media-automation-engine/node_modules/playwright');
const path = require('path');
const fs = require('fs');

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });

  const logoPath = path.resolve('social-media-automation-engine', 'assets', 'official_logo.png');
  let logoBase64 = '';
  if (fs.existsSync(logoPath)) {
    logoBase64 = 'data:image/png;base64,' + fs.readFileSync(logoPath).toString('base64');
  }

  const page = await browser.newPage({
    viewport: { width: 1080, height: 1350 },
    deviceScaleFactor: 2
  });

  const html = `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="utf-8">
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap');
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body {
        width: 1080px;
        height: 1350px;
        background: radial-gradient(circle at 50% 10%, #0F2D4A 0%, #081B2E 50%, #040D17 100%);
        font-family: 'Plus Jakarta Sans', -apple-system, sans-serif;
        color: #F8FAFC;
        padding: 55px 50px 45px 50px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        position: relative;
        overflow: hidden;
      }

      /* Subtle decorative tech-glow lines */
      .bg-glow {
        position: absolute;
        width: 600px;
        height: 600px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(16, 185, 129, 0.12) 0%, transparent 70%);
        top: -150px;
        right: -150px;
        pointer-events: none;
      }
      .bg-glow-2 {
        position: absolute;
        width: 500px;
        height: 500px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(56, 189, 248, 0.08) 0%, transparent 70%);
        bottom: -100px;
        left: -100px;
        pointer-events: none;
      }

      /* Header */
      .header {
        text-align: center;
        position: relative;
        z-index: 2;
      }
      .pill-badge {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        background: rgba(16, 185, 129, 0.18);
        border: 1px solid rgba(16, 185, 129, 0.45);
        color: #34D399;
        font-size: 14px;
        font-weight: 700;
        letter-spacing: 2px;
        text-transform: uppercase;
        padding: 7px 18px;
        border-radius: 999px;
        margin-bottom: 16px;
      }
      .title {
        font-size: 40px;
        font-weight: 900;
        letter-spacing: -0.5px;
        line-height: 1.15;
        color: #FFFFFF;
        margin-bottom: 10px;
      }
      .title span {
        color: #38BDF8;
      }
      .subtitle {
        font-size: 19px;
        font-weight: 500;
        color: #94A3B8;
        max-width: 820px;
        margin: 0 auto;
        line-height: 1.4;
      }

      /* Comparison Grid */
      .grid-comparison {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 24px;
        margin-top: 25px;
        position: relative;
        z-index: 2;
      }

      .card {
        border-radius: 24px;
        padding: 24px 22px;
        position: relative;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
      }

      .card-school {
        background: linear-gradient(180deg, rgba(30, 41, 59, 0.7) 0%, rgba(15, 23, 42, 0.85) 100%);
        border: 1px solid rgba(239, 68, 68, 0.3);
      }
      .card-home {
        background: linear-gradient(180deg, rgba(16, 185, 129, 0.12) 0%, rgba(6, 78, 59, 0.35) 100%);
        border: 1px solid rgba(52, 211, 153, 0.45);
      }

      .card-header {
        display: flex;
        align-items: center;
        gap: 12px;
        padding-bottom: 14px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        margin-bottom: 16px;
      }
      .icon-circle {
        width: 44px;
        height: 44px;
        border-radius: 14px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 22px;
      }
      .card-school .icon-circle {
        background: rgba(239, 68, 68, 0.2);
        border: 1px solid rgba(239, 68, 68, 0.4);
      }
      .card-home .icon-circle {
        background: rgba(16, 185, 129, 0.25);
        border: 1px solid rgba(52, 211, 153, 0.45);
      }

      .card-title-box h3 {
        font-size: 19px;
        font-weight: 800;
        color: #F8FAFC;
        letter-spacing: -0.2px;
      }
      .card-title-box p {
        font-size: 12px;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 1px;
      }
      .card-school .card-title-box p { color: #F87171; }
      .card-home .card-title-box p { color: #34D399; }

      .bullet-list {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .bullet-item {
        display: flex;
        align-items: flex-start;
        gap: 10px;
      }
      .bullet-item .b-icon {
        font-size: 16px;
        line-height: 1.3;
      }
      .bullet-text strong {
        display: block;
        font-size: 14px;
        font-weight: 700;
        color: #FFFFFF;
        line-height: 1.25;
      }
      .bullet-text span {
        font-size: 12px;
        font-weight: 500;
        color: #94A3B8;
        line-height: 1.3;
      }

      .card-footer-badge {
        margin-top: 18px;
        padding: 9px 12px;
        border-radius: 12px;
        text-align: center;
        font-size: 12px;
        font-weight: 800;
        letter-spacing: 0.5px;
      }
      .card-school .card-footer-badge {
        background: rgba(239, 68, 68, 0.2);
        color: #FCA5A5;
        border: 1px solid rgba(239, 68, 68, 0.35);
      }
      .card-home .card-footer-badge {
        background: rgba(16, 185, 129, 0.25);
        color: #6EE7B7;
        border: 1px solid rgba(52, 211, 153, 0.4);
      }

      /* Protocol Section */
      .protocol-box {
        background: linear-gradient(135deg, rgba(15, 23, 42, 0.95) 0%, rgba(30, 41, 59, 0.85) 100%);
        border: 1px solid rgba(56, 189, 248, 0.35);
        border-radius: 26px;
        padding: 22px 24px;
        position: relative;
        z-index: 2;
        margin-top: 22px;
      }
      .protocol-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 16px;
      }
      .protocol-title {
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: 17px;
        font-weight: 800;
        color: #38BDF8;
        letter-spacing: 0.5px;
        text-transform: uppercase;
      }
      .protocol-badge {
        background: rgba(56, 189, 248, 0.15);
        border: 1px solid rgba(56, 189, 248, 0.35);
        color: #BAE6FD;
        font-size: 11px;
        font-weight: 700;
        padding: 4px 10px;
        border-radius: 999px;
      }

      .steps-row {
        display: grid;
        grid-template-columns: 1fr 1fr 1fr;
        gap: 16px;
      }
      .step-item {
        background: rgba(255, 255, 255, 0.04);
        border: 1px solid rgba(255, 255, 255, 0.07);
        border-radius: 18px;
        padding: 14px 12px;
        text-align: center;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
      }
      .step-icon {
        font-size: 26px;
        margin-bottom: 6px;
      }
      .step-num {
        font-size: 11px;
        font-weight: 800;
        color: #F59E0B;
        text-transform: uppercase;
        letter-spacing: 1px;
        margin-bottom: 2px;
      }
      .step-name {
        font-size: 14px;
        font-weight: 800;
        color: #FFFFFF;
        margin-bottom: 4px;
      }
      .step-desc {
        font-size: 11px;
        color: #94A3B8;
        line-height: 1.3;
        font-weight: 500;
      }

      /* Footer */
      .footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding-top: 18px;
        border-top: 1px solid rgba(255, 255, 255, 0.1);
        position: relative;
        z-index: 2;
      }
      .brand-author {
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .brand-logo-img {
        width: 44px;
        height: 44px;
        border-radius: 12px;
        background: #FFFFFF;
        padding: 4px;
        object-fit: contain;
      }
      .author-info h4 {
        font-size: 15px;
        font-weight: 800;
        color: #FFFFFF;
      }
      .author-info p {
        font-size: 12px;
        color: #94A3B8;
        font-weight: 600;
      }
      .web-cta {
        text-align: right;
      }
      .web-cta .tag {
        font-size: 11px;
        color: #38BDF8;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 1px;
      }
      .web-cta .domain {
        font-size: 15px;
        font-weight: 800;
        color: #FFFFFF;
      }
    </style>
  </head>
  <body>
    <div class="bg-glow"></div>
    <div class="bg-glow-2"></div>

    <!-- Header -->
    <div class="header">
      <div class="pill-badge">
        <span>🧠</span> Clinical Pediatric Insight
      </div>
      <h1 class="title">AFTER-SCHOOL <span>RESTRAINT COLLAPSE</span></h1>
      <p class="subtitle">Why neurodivergent kids hold it together all day at school, only to melt down the second they get home.</p>
    </div>

    <!-- Comparison Grid -->
    <div class="grid-comparison">
      <!-- School Side -->
      <div class="card card-school">
        <div>
          <div class="card-header">
            <div class="icon-circle">🏫</div>
            <div class="card-title-box">
              <h3>At School</h3>
              <p>7 Hours of Masking</p>
            </div>
          </div>
          <div class="bullet-list">
            <div class="bullet-item">
              <span class="b-icon">🤐</span>
              <div class="bullet-text">
                <strong>Impulse Suppression</strong>
                <span>Holding back fidgets, movement & stims.</span>
              </div>
            </div>
            <div class="bullet-item">
              <span class="b-icon">📢</span>
              <div class="bullet-text">
                <strong>Sensory Overload</strong>
                <span>Filtering lights, scraping chairs & noise.</span>
              </div>
            </div>
            <div class="bullet-item">
              <span class="b-icon">⏳</span>
              <div class="bullet-text">
                <strong>Working Memory Drain</strong>
                <span>Straining cognitive buffer on multi-steps.</span>
              </div>
            </div>
          </div>
        </div>
        <div class="card-footer-badge">
          🪫 Battery at 3:30 PM: 0% Left
        </div>
      </div>

      <!-- Home Side -->
      <div class="card card-home">
        <div>
          <div class="card-header">
            <div class="icon-circle">🏡</div>
            <div class="card-title-box">
              <h3>At Home</h3>
              <p>The Safe Container</p>
            </div>
          </div>
          <div class="bullet-list">
            <div class="bullet-item">
              <span class="b-icon">🎭</span>
              <div class="bullet-text">
                <strong>The Mask Falls Off</strong>
                <span>They only break down where they feel safe.</span>
              </div>
            </div>
            <div class="bullet-item">
              <span class="b-icon">⚡</span>
              <div class="bullet-text">
                <strong>Stress Hormone Release</strong>
                <span>Nervous system unloads 7 hrs of pressure.</span>
              </div>
            </div>
            <div class="bullet-item">
              <span class="b-icon">🛑</span>
              <div class="bullet-text">
                <strong>Zero Demand Capacity</strong>
                <span>Simple questions feel like heavy demands.</span>
              </div>
            </div>
          </div>
        </div>
        <div class="card-footer-badge">
          ❤️ Home is the only safe place to break
        </div>
      </div>
    </div>

    <!-- Protocol Box -->
    <div class="protocol-box">
      <div class="protocol-header">
        <div class="protocol-title">
          <span>🌿</span> 3-Step Evening Decompression Protocol
        </div>
        <div class="protocol-badge">Actionable Routine</div>
      </div>
      <div class="steps-row">
        <div class="step-item">
          <div class="step-icon">🚗</div>
          <div class="step-num">Step 1</div>
          <div class="step-name">Silent Commute</div>
          <div class="step-desc">Zero quiz questions in the car. Low-stim quiet audio.</div>
        </div>
        <div class="step-item">
          <div class="step-icon">🍎</div>
          <div class="step-num">Step 2</div>
          <div class="step-name">Glucose Reset</div>
          <div class="step-desc">Protein + carb snack immediately upon arrival.</div>
        </div>
        <div class="step-item">
          <div class="step-icon">🧸</div>
          <div class="step-num">Step 3</div>
          <div class="step-name">45-Min Buffer</div>
          <div class="step-desc">Zero homework or chores. Free sensory decompression.</div>
        </div>
      </div>
    </div>

    <!-- Footer -->
    <div class="footer">
      <div class="brand-author">
        ${logoBase64 ? `<img src="${logoBase64}" class="brand-logo-img" alt="Logo" />` : ''}
        <div class="author-info">
          <h4>Rabbia Ashraf</h4>
          <p>Consultant Clinical Psychologist | The Behavior Architect</p>
        </div>
      </div>
      <div class="web-cta">
        <div class="tag">Clinical Guides & Consultations</div>
        <div class="domain">rabbiapsychologist.com</div>
      </div>
    </div>
  </body>
  </html>
  `;

  await page.setContent(html, { waitUntil: 'load' });
  await page.waitForTimeout(1000);

  const outputPath = path.resolve('social-media-automation-engine', 'assets', 'infographic_restraint_collapse_v2.png');
  await page.screenshot({ path: outputPath, type: 'png' });
  console.log('Generated fresh infographic at:', outputPath);

  await browser.close();
})();
