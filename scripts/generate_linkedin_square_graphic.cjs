const { chromium } = require('../social-media-automation-engine/node_modules/playwright');
const path = require('path');
const fs = require('fs');

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1200, height: 1200 });

  const html = `<!DOCTYPE html>
  <html>
  <head>
    <meta charset="utf-8">
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,600;1,700;1,800&display=swap');
      
      * { box-sizing: border-box; margin: 0; padding: 0; }
      
      body {
        width: 1200px;
        height: 1200px;
        background-color: #FAF6F0;
        font-family: 'Plus Jakarta Sans', sans-serif;
        color: #231C18;
        padding: 38px 46px 34px 46px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        position: relative;
        overflow: hidden;
      }

      /* Subtle dot grid pattern */
      .bg-pattern {
        position: absolute;
        inset: 0;
        background-image: radial-gradient(#E4D9CD 1.4px, transparent 1.4px);
        background-size: 26px 26px;
        opacity: 0.65;
        pointer-events: none;
      }
      .blob-top-right {
        position: absolute;
        width: 550px;
        height: 550px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(230, 218, 202, 0.55) 0%, rgba(250, 246, 240, 0) 70%);
        top: -120px;
        right: -100px;
        pointer-events: none;
      }
      .blob-bottom-left {
        position: absolute;
        width: 500px;
        height: 500px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(210, 228, 220, 0.5) 0%, rgba(250, 246, 240, 0) 70%);
        bottom: -120px;
        left: -100px;
        pointer-events: none;
      }

      /* Top Header */
      .header-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        position: relative;
        z-index: 2;
      }
      .tag-badge {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        background: #FFFFFF;
        border: 1.5px solid #E2D7C9;
        color: #2C5749;
        font-size: 13.5px;
        font-weight: 800;
        letter-spacing: 1.6px;
        text-transform: uppercase;
        padding: 8px 22px;
        border-radius: 999px;
        box-shadow: 0 4px 14px rgba(50, 40, 30, 0.04);
      }
      .brand-badge {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        font-size: 14.5px;
        font-weight: 700;
        color: #4A3C32;
        background: #FFFFFF;
        padding: 8px 22px;
        border-radius: 999px;
        border: 1.5px solid #E2D7C9;
        box-shadow: 0 4px 14px rgba(50, 40, 30, 0.04);
      }
      .brand-dot {
        width: 9px;
        height: 9px;
        border-radius: 50%;
        background: #C2634E;
      }

      /* Title Section */
      .title-section {
        margin: 6px 0 12px 0;
        text-align: center;
        position: relative;
        z-index: 2;
      }
      .main-title {
        font-family: 'Playfair Display', serif;
        font-size: 47px;
        font-weight: 800;
        line-height: 1.15;
        color: #1A130E;
        letter-spacing: -0.5px;
      }
      .highlight-tantrum { color: #C2634E; font-style: italic; }
      .vs-separator {
        font-family: 'Plus Jakarta Sans', sans-serif;
        font-size: 26px;
        font-weight: 600;
        color: #8E7F73;
        margin: 0 12px;
        font-style: normal;
      }
      .highlight-meltdown { color: #2C5749; font-style: italic; }
      
      .main-sub {
        font-size: 17.5px;
        color: #55473C;
        font-weight: 500;
        margin-top: 5px;
      }

      /* Comparison Columns Grid */
      .matrix-container {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 22px;
        position: relative;
        z-index: 2;
        flex: 1;
        margin-bottom: 12px;
      }

      .matrix-col {
        background: #FFFFFF;
        border-radius: 24px;
        padding: 22px 22px 20px 22px;
        border: 1.5px solid #E4DBD0;
        box-shadow: 0 10px 28px rgba(50, 40, 30, 0.05);
        display: flex;
        flex-direction: column;
        justify-content: flex-start;
        gap: 12px;
      }
      .matrix-col.col-tantrum { border-top: 6px solid #C2634E; }
      .matrix-col.col-meltdown { border-top: 6px solid #2C5749; }

      .col-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding-bottom: 12px;
        border-bottom: 1.5px solid #F0EAE1;
      }
      .col-title-wrap {
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .col-icon {
        width: 44px;
        height: 44px;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 22px;
      }
      .col-tantrum .col-icon { background: #FDF2EE; border: 1.5px solid #F6D6CD; }
      .col-meltdown .col-icon { background: #EEF6F3; border: 1.5px solid #CDE2DA; }

      .col-header-text {
        display: flex;
        flex-direction: column;
      }
      .col-name {
        font-family: 'Playfair Display', serif;
        font-size: 26px;
        font-weight: 800;
        color: #1A130E;
        line-height: 1.1;
      }
      .col-subtext {
        font-size: 12px;
        font-weight: 600;
        color: #8C7D72;
        margin-top: 2px;
      }

      .col-badge {
        font-size: 11.5px;
        font-weight: 800;
        letter-spacing: 0.9px;
        text-transform: uppercase;
        padding: 6px 14px;
        border-radius: 999px;
      }
      .col-tantrum .col-badge { background: #FDF2EE; color: #C2634E; border: 1.5px solid #F6D6CD; }
      .col-meltdown .col-badge { background: #EEF6F3; color: #2C5749; border: 1.5px solid #CDE2DA; }

      /* Attribute rows inside columns */
      .attributes-list {
        display: flex;
        flex-direction: column;
        gap: 9px;
        flex: 1;
      }
      .attr-row {
        display: flex;
        gap: 11px;
        align-items: flex-start;
        padding: 9.5px 12px;
        border-radius: 12px;
        background: #FAF7F2;
        border: 1px solid #F0E8DD;
      }
      .attr-bullet {
        font-size: 16px;
        line-height: 1.35;
        flex-shrink: 0;
        margin-top: 1px;
      }

      .attr-content {
        font-size: 14.5px;
        line-height: 1.4;
        color: #42362E;
      }
      .attr-content strong {
        color: #1A130E;
        font-weight: 700;
      }

      /* Response Box inside columns */
      .response-box {
        border-radius: 16px;
        padding: 13px 16px;
      }
      .col-tantrum .response-box {
        background: #FDF6F3;
        border: 1.5px solid #F5D9CE;
      }
      .col-meltdown .response-box {
        background: #F0F7F4;
        border: 1.5px solid #CCE4DA;
      }
      .response-title {
        font-size: 12px;
        font-weight: 800;
        letter-spacing: 1.2px;
        text-transform: uppercase;
        margin-bottom: 6px;
        display: flex;
        align-items: center;
        gap: 6px;
      }
      .col-tantrum .response-title { color: #C2634E; }
      .col-meltdown .response-title { color: #2C5749; }
      
      .protocol-list {
        display: flex;
        flex-direction: column;
        gap: 4px;
        font-size: 14px;
        line-height: 1.4;
        color: #261D17;
      }
      .protocol-item {
        display: flex;
        gap: 6px;
        align-items: flex-start;
      }
      .protocol-item strong {
        color: #1A130E;
      }

      /* Golden Clinical Rule Banner */
      .rule-banner {
        background: #FFFFFF;
        border: 1.5px solid #CFE2DA;
        border-left: 6px solid #2C5749;
        border-radius: 18px;
        padding: 14px 22px;
        display: flex;
        align-items: center;
        gap: 16px;
        box-shadow: 0 4px 18px rgba(44, 87, 73, 0.05);
        position: relative;
        z-index: 2;
      }
      .rule-icon {
        font-size: 28px;
        flex-shrink: 0;
      }
      .rule-text {
        font-size: 15.5px;
        line-height: 1.4;
        color: #214338;
      }
      .rule-text strong {
        color: #122B23;
        font-weight: 800;
      }

      /* Footer */
      .footer-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-top: 10px;
        padding-top: 12px;
        border-top: 1.5px solid #E6DED3;
        position: relative;
        z-index: 2;
      }
      .footer-credits {
        display: flex;
        flex-direction: column;
      }
      .author-name {
        font-size: 15px;
        font-weight: 800;
        color: #1A130E;
      }
      .author-title {
        font-size: 12.5px;
        color: #736458;
        font-weight: 500;
      }
      .footer-right {
        font-size: 13.5px;
        font-weight: 700;
        color: #2C5749;
        background: #EEF6F3;
        padding: 7px 20px;
        border-radius: 999px;
        border: 1.5px solid #CDE2DA;
      }
    </style>
  </head>
  <body>
    <div class="bg-pattern"></div>
    <div class="blob-top-right"></div>
    <div class="blob-bottom-left"></div>

    <!-- Header -->
    <div class="header-bar">
      <div class="tag-badge">
        <span>🧠</span> Pediatric Clinical Reference
      </div>
      <div class="brand-badge">
        <span class="brand-dot"></span> The Behavior Architect
      </div>
    </div>

    <!-- Title -->
    <div class="title-section">
      <h1 class="main-title">
        <span class="highlight-tantrum">Tantrum</span>
        <span class="vs-separator">vs.</span>
        <span class="highlight-meltdown">Sensory Meltdown</span>
      </h1>
      <p class="main-sub">Understanding the neurobiological difference between behavioral resistance and nervous system overload.</p>
    </div>

    <!-- Matrix Columns -->
    <div class="matrix-container">
      
      <!-- Column 1: Tantrum -->
      <div class="matrix-col col-tantrum">
        <div class="col-header">
          <div class="col-title-wrap">
            <div class="col-icon">🎯</div>
            <div class="col-header-text">
              <div class="col-name">Tantrum</div>
              <div class="col-subtext">Operant & Goal-Driven Behavior</div>
            </div>
          </div>
          <div class="col-badge">Behavioral</div>
        </div>

        <div class="attributes-list">
          <div class="attr-row">
            <div class="attr-bullet">🧠</div>
            <div class="attr-content">
              <strong>Brain State:</strong> Prefrontal cortex engaged. Child retains conscious control, strategic thinking, and negotiation.
            </div>
          </div>
          <div class="attr-row">
            <div class="attr-bullet">👀</div>
            <div class="attr-content">
              <strong>Audience Needed:</strong> Requires adult attention; checks for reactions and pauses or escalates based on response.
            </div>
          </div>
          <div class="attr-row">
            <div class="attr-bullet">🎯</div>
            <div class="attr-content">
              <strong>Primary Trigger:</strong> Denied want, held boundary, or frustration over blocked goal / loss of control.
            </div>
          </div>
          <div class="attr-row">
            <div class="attr-bullet">🛡️</div>
            <div class="attr-content">
              <strong>Safety Awareness:</strong> Self-preservation intact; child remains physically aware and actively avoids injury.
            </div>
          </div>
          <div class="attr-row">
            <div class="attr-bullet">⏱️</div>
            <div class="attr-content">
              <strong>Resolution:</strong> Resolves quickly once the goal is obtained or when boundaries are consistently held.
            </div>
          </div>
          <div class="attr-row">
            <div class="attr-bullet">⚡</div>
            <div class="attr-content">
              <strong>Post-Episode:</strong> Rapid emotional bounce-back; child returns to play without lasting fatigue.
            </div>
          </div>
        </div>

        <div class="response-box">
          <div class="response-title">
            <span>🛑</span> Clinical Protocol
          </div>
          <div class="protocol-list">
            <div class="protocol-item">
              <span>•</span>
              <div><strong>Hold Neutral Boundaries:</strong> Never negotiate, raise voice, or cave in.</div>
            </div>
            <div class="protocol-item">
              <span>•</span>
              <div><strong>Validate Emotion:</strong> "I know you're mad, but the shoes stay on."</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Column 2: Meltdown -->
      <div class="matrix-col col-meltdown">
        <div class="col-header">
          <div class="col-title-wrap">
            <div class="col-icon">⚡</div>
            <div class="col-header-text">
              <div class="col-name">Meltdown</div>
              <div class="col-subtext">Autonomic Nervous System Overload</div>
            </div>
          </div>
          <div class="col-badge">Neurological</div>
        </div>

        <div class="attributes-list">
          <div class="attr-row">
            <div class="attr-bullet">🚨</div>
            <div class="attr-content">
              <strong>Brain State:</strong> Full amygdala hijack. Prefrontal cortex is offline; child is trapped in physiological fight-or-flight.
            </div>
          </div>
          <div class="attr-row">
            <div class="attr-bullet">🚫</div>
            <div class="attr-content">
              <strong>No Audience Needed:</strong> Continues regardless of who is watching; happens even when completely alone.
            </div>
          </div>
          <div class="attr-row">
            <div class="attr-bullet">🔊</div>
            <div class="attr-content">
              <strong>Primary Trigger:</strong> Sensory or cognitive overload (sound, lights, fatigue, transitions, emotional buildup).
            </div>
          </div>
          <div class="attr-row">
            <div class="attr-bullet">⚠️</div>
            <div class="attr-content">
              <strong>Safety Risk:</strong> Zero safety awareness; child cannot process verbal logic, questions, or environmental hazards.
            </div>
          </div>
          <div class="attr-row">
            <div class="attr-bullet">🔋</div>
            <div class="attr-content">
              <strong>Resolution:</strong> Requires physiological co-regulation; child cannot simply "decide" to stop.
            </div>
          </div>
          <div class="attr-row">
            <div class="attr-bullet">😴</div>
            <div class="attr-content">
              <strong>Post-Episode:</strong> Deep neurological exhaustion, remorse, disorientation, or drowsiness.
            </div>
          </div>
        </div>

        <div class="response-box">
          <div class="response-title">
            <span>🌿</span> Clinical Protocol
          </div>
          <div class="protocol-list">
            <div class="protocol-item">
              <span>•</span>
              <div><strong>Cut Sensory Stimulation:</strong> Dim lights, cut noise, stop questions.</div>
            </div>
            <div class="protocol-item">
              <span>•</span>
              <div><strong>Provide Felt Safety:</strong> Quiet presence, soft space. Regulate first, talk later.</div>
            </div>
          </div>
        </div>
      </div>

    </div>

    <!-- Clinical Rule Banner -->
    <div class="rule-banner">
      <div class="rule-icon">🌿</div>
      <div class="rule-text">
        <strong>The Golden Clinical Rule:</strong> Disciplining a child during a sensory meltdown is perceived as an active physical threat by a dysregulated nervous system. You cannot reason with a brain in survival mode.
      </div>
    </div>

    <!-- Footer -->
    <div class="footer-bar">
      <div class="footer-left">
        <div class="footer-credits">
          <span class="author-name">Rabbia Ashraf • Consultant Clinical Psychologist</span>
          <span class="author-title">rabbiapsychologist.com • Evidence-Based Child & Family Psychology</span>
        </div>
      </div>
      <div class="footer-right">
        🔖 Save & Share for Parents & Educators
      </div>
    </div>

  </body>
  </html>`;

  await page.setContent(html, { waitUntil: 'networkidle' });

  // Ensure output directory exists
  const assetsDir = path.resolve('social-media-automation-engine', 'assets');
  if (!fs.existsSync(assetsDir)) fs.mkdirSync(assetsDir, { recursive: true });

  const targetPath = path.join(assetsDir, 'linkedin_tantrum_vs_meltdown_square.png');
  await page.screenshot({ path: targetPath, type: 'png' });
  console.log(`Saved refined LinkedIn 1:1 square graphic to: ${targetPath}`);

  // Copy to artifact directory
  const artifactDir = 'C:\\Users\\rabbi\\.gemini\\antigravity\\brain\\016cc8b1-9141-4d0c-abcd-a4da2fd98e31';
  if (fs.existsSync(artifactDir)) {
    const artifactPath = path.join(artifactDir, 'linkedin_tantrum_vs_meltdown_square.png');
    fs.copyFileSync(targetPath, artifactPath);
    console.log(`Copied to artifact directory: ${artifactPath}`);
  }

  await browser.close();
})();
