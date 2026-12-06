const { chromium } = require('../social-media-automation-engine/node_modules/playwright');
const path = require('path');
const fs = require('fs');

function toBase64(filePath) {
  if (!fs.existsSync(filePath)) {
    throw new Error(`Missing asset: ${filePath}`);
  }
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
  const profileImg = fs.existsSync(path.join(assetsDir, 'rabbia_ashraf_profile.png'))
    ? toBase64(path.join(assetsDir, 'rabbia_ashraf_profile.png'))
    : '';

  const sharedStyles = `
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,600;1,700&display=swap');
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      width: 1080px;
      height: 1350px;
      background: #FFFFFF;
      font-family: 'Plus Jakarta Sans', sans-serif;
      color: #231C18;
      padding: 68px 68px 56px 68px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      position: relative;
      overflow: hidden;
    }
    /* Soft Warm Linen Accent Frame */
    .linen-backdrop {
      position: absolute;
      inset: 22px;
      background: #FAF6F0;
      border-radius: 36px;
      border: 1.5px solid #EAE0D2;
      z-index: 0;
    }
    .dot-grid {
      position: absolute;
      inset: 22px;
      border-radius: 36px;
      background-image: radial-gradient(#E3D8C8 1.3px, transparent 1.3px);
      background-size: 28px 28px;
      opacity: 0.45;
      z-index: 0;
    }
    .content-layer {
      position: relative;
      z-index: 2;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      height: 100%;
    }
    .top-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .pill-tag {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: #FFFFFF;
      border: 1.5px solid #E2D7C7;
      color: #3E6B5C;
      font-size: 15px;
      font-weight: 800;
      letter-spacing: 1.8px;
      text-transform: uppercase;
      padding: 10px 24px;
      border-radius: 999px;
      box-shadow: 0 4px 12px rgba(45, 36, 30, 0.04);
    }
    .pill-tag.terracotta { color: #C2634E; border-color: #F2D0C6; }
    .slide-num {
      font-size: 17px;
      font-weight: 800;
      color: #8C7D72;
      background: #FFFFFF;
      padding: 8px 18px;
      border-radius: 999px;
      border: 1.5px solid #E2D7C7;
    }
    .footer-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-top: 22px;
      border-top: 1.5px solid #E5DBCD;
    }
    .brand-left {
      display: flex;
      align-items: center;
      gap: 14px;
    }
    .brand-logo {
      width: 44px;
      height: 44px;
      border-radius: 50%;
      object-fit: cover;
      border: 2px solid #FFFFFF;
      box-shadow: 0 2px 8px rgba(0,0,0,0.08);
    }
    .brand-text-wrap {
      display: flex;
      flex-direction: column;
    }
    .brand-name {
      font-size: 17px;
      font-weight: 800;
      color: #231C18;
    }
    .brand-sub {
      font-size: 14px;
      font-weight: 600;
      color: #7A6B60;
    }
    .swipe-cue {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 16px;
      font-weight: 800;
      color: #3E6B5C;
      background: #FFFFFF;
      padding: 10px 22px;
      border-radius: 999px;
      border: 1.5px solid #D1E3DC;
    }
  `;

  const slides = [
    // SLIDE 1: COVER — Warm, Human, Brief
    `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
      ${sharedStyles}
      .hero-wrap {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        gap: 20px;
        margin: auto 0;
      }
      .hero-title {
        font-family: 'Playfair Display', serif;
        font-size: 62px;
        font-weight: 800;
        line-height: 1.12;
        color: #1F1814;
        max-width: 880px;
      }
      .hero-title em {
        color: #C2634E;
        font-style: italic;
      }
      .hero-title span.sage {
        color: #3E6B5C;
      }
      .hero-sub {
        font-size: 24px;
        font-weight: 500;
        color: #5C4F45;
        line-height: 1.45;
        max-width: 760px;
      }
      .art-card {
        background: #FFFFFF;
        border-radius: 34px;
        border: 1.5px solid #EAE0D2;
        box-shadow: 0 16px 40px rgba(45, 36, 30, 0.06);
        padding: 24px 36px;
        width: 780px;
        height: 540px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .art-card img {
        max-width: 100%;
        max-height: 100%;
        object-fit: contain;
      }
      .cta-pill {
        background: #231C18;
        color: #FFFFFF;
        font-size: 20px;
        font-weight: 700;
        padding: 16px 38px;
        border-radius: 999px;
        display: inline-flex;
        align-items: center;
        gap: 12px;
        box-shadow: 0 8px 20px rgba(35, 28, 24, 0.16);
      }
    </style></head><body>
      <div class="linen-backdrop"></div><div class="dot-grid"></div>
      <div class="content-layer">
        <div class="top-bar">
          <div class="pill-tag">🌱 Child Development</div>
          <div class="slide-num">1 / 5</div>
        </div>
        <div class="hero-wrap">
          <h1 class="hero-title">Why <em>Parental Guidance</em> Shapes Your <span class="sage">Child’s Brain</span></h1>
          <p class="hero-sub">It’s not about strict rules—it’s the daily scaffolding that builds emotional safety and focus.</p>
          <div class="art-card">
            <img src="${artParentChild}" alt="Parent guiding child" />
          </div>
          <div class="cta-pill">Swipe to See How It Works 👉</div>
        </div>
        <div class="footer-bar">
          <div class="brand-left">
            ${logoImg ? `<img class="brand-logo" src="${logoImg}" />` : ''}
            <div class="brand-text-wrap">
              <div class="brand-name">Rabbia Ashraf • The Behavior Architect</div>
              <div class="brand-sub">Consultant Clinical Child Psychologist</div>
            </div>
          </div>
          <div class="swipe-cue">@child_psychologist_rabbia</div>
        </div>
      </div>
    </body></html>`,

    // SLIDE 2: PILLAR 1 — External Brain Infographic
    `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
      ${sharedStyles}
      .slide-body {
        display: flex;
        flex-direction: column;
        gap: 24px;
        margin: auto 0;
      }
      .heading-block h2 {
        font-family: 'Playfair Display', serif;
        font-size: 52px;
        font-weight: 800;
        line-height: 1.15;
        color: #1F1814;
      }
      .heading-block h2 em { color: #3E6B5C; font-style: italic; }
      .heading-block p {
        font-size: 22px;
        color: #6B5E54;
        margin-top: 8px;
        font-weight: 500;
      }
      .feature-card {
        background: #FFFFFF;
        border-radius: 30px;
        border: 1.5px solid #EAE0D2;
        padding: 32px;
        display: grid;
        grid-template-columns: 360px 1fr;
        gap: 28px;
        align-items: center;
        box-shadow: 0 12px 32px rgba(45, 36, 30, 0.05);
      }
      .art-spot {
        width: 360px;
        height: 360px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .art-spot img { width: 100%; height: 100%; object-fit: contain; }
      .points-col { display: flex; flex-direction: column; gap: 22px; }
      .point-box {
        background: #FAF6F0;
        border-left: 5px solid #3E6B5C;
        border-radius: 16px;
        padding: 20px 22px;
      }
      .point-box h4 { font-size: 21px; font-weight: 800; color: #1F1814; margin-bottom: 6px; }
      .point-box p { font-size: 18px; line-height: 1.45; color: #54473E; font-weight: 500; }
      .flow-bar {
        background: #FFFFFF;
        border: 1.5px solid #D3E4DD;
        border-radius: 22px;
        padding: 22px 28px;
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .flow-step {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        gap: 6px;
        width: 220px;
      }
      .flow-badge {
        font-size: 13px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 1px;
        padding: 6px 14px;
        border-radius: 999px;
      }
      .f1 { background: #FDF2EE; color: #C2634E; }
      .f2 { background: #FAF6F0; color: #8A6A3E; border: 1px solid #E5D3B3; }
      .f3 { background: #EEF5F2; color: #3E6B5C; }
      .flow-label { font-size: 17px; font-weight: 700; color: #231C18; }
      .flow-arrow { font-size: 28px; color: #8C7D72; font-weight: 700; }
    </style></head><body>
      <div class="linen-backdrop"></div><div class="dot-grid"></div>
      <div class="content-layer">
        <div class="top-bar">
          <div class="pill-tag">01 • Brain Wiring</div>
          <div class="slide-num">2 / 5</div>
        </div>
        <div class="slide-body">
          <div class="heading-block">
            <h2>You Are Their <em>External Brain</em></h2>
            <p>Children aren’t born with impulse control—your guidance builds it.</p>
          </div>
          <div class="feature-card">
            <div class="art-spot"><img src="${artBrainBloom}" alt="Developing Brain" /></div>
            <div class="points-col">
              <div class="point-box">
                <h4>🧠 Under Construction</h4>
                <p>The focus & self-control center (prefrontal cortex) grows slowly until age 25.</p>
              </div>
              <div class="point-box">
                <h4>✨ Repetition Wires Pathways</h4>
                <p>Calm, step-by-step parent coaching builds lifelong executive functioning skills.</p>
              </div>
            </div>
          </div>
          <div class="flow-bar">
            <div class="flow-step"><span class="flow-badge f1">Step 1</span><span class="flow-label">Impulsive Stress</span></div>
            <div class="flow-arrow">➔</div>
            <div class="flow-step"><span class="flow-badge f2">Step 2</span><span class="flow-label">Parental Guidance</span></div>
            <div class="flow-arrow">➔</div>
            <div class="flow-step"><span class="flow-badge f3">Step 3</span><span class="flow-label">Self-Regulation</span></div>
          </div>
        </div>
        <div class="footer-bar">
          <div class="brand-left">
            ${logoImg ? `<img class="brand-logo" src="${logoImg}" />` : ''}
            <div class="brand-text-wrap">
              <div class="brand-name">Rabbia Ashraf • The Behavior Architect</div>
              <div class="brand-sub">rabbiapsychologist.com</div>
            </div>
          </div>
          <div class="swipe-cue">Co-Regulation Next 👉</div>
        </div>
      </div>
    </body></html>`,

    // SLIDE 3: PILLAR 2 — Co-Regulation First
    `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
      ${sharedStyles}
      .slide-body {
        display: flex;
        flex-direction: column;
        gap: 24px;
        margin: auto 0;
      }
      .heading-block h2 {
        font-family: 'Playfair Display', serif;
        font-size: 50px;
        font-weight: 800;
        line-height: 1.15;
        color: #1F1814;
      }
      .heading-block h2 em { color: #C2634E; font-style: italic; }
      .heading-block p { font-size: 22px; color: #6B5E54; margin-top: 8px; font-weight: 500; }
      .split-visual-card {
        background: #FFFFFF;
        border-radius: 30px;
        border: 1.5px solid #EAE0D2;
        padding: 32px;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 24px;
        box-shadow: 0 12px 32px rgba(45, 36, 30, 0.05);
      }
      .art-center {
        width: 410px;
        height: 410px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .art-center img { width: 100%; height: 100%; object-fit: contain; }
      .two-mini-cards {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 20px;
        width: 100%;
      }
      .mini-card {
        background: #FAF6F0;
        border-radius: 20px;
        padding: 22px;
        border-top: 5px solid #C2634E;
      }
      .mini-card.sage { border-top-color: #3E6B5C; }
      .mini-card h4 { font-size: 20px; font-weight: 800; color: #1F1814; margin-bottom: 6px; }
      .mini-card p { font-size: 17.5px; line-height: 1.45; color: #54473E; font-weight: 500; }
    </style></head><body>
      <div class="linen-backdrop"></div><div class="dot-grid"></div>
      <div class="content-layer">
        <div class="top-bar">
          <div class="pill-tag terracotta">02 • Nervous System</div>
          <div class="slide-num">3 / 5</div>
        </div>
        <div class="slide-body">
          <div class="heading-block">
            <h2>Calm Is <em>Borrowed</em> Before It’s Learned</h2>
            <p>Your steady presence teaches their nervous system what safety feels like.</p>
          </div>
          <div class="split-visual-card">
            <div class="art-center"><img src="${artCoregulation}" alt="Parent comforting child" /></div>
            <div class="two-mini-cards">
              <div class="mini-card">
                <h4>🌊 During Overwhelm</h4>
                <p>A child in stress mirrors your tone. Gentle eye level lowers panic cortisol.</p>
              </div>
              <div class="mini-card sage">
                <h4>🌱 Lifelong Resilience</h4>
                <p>Children guided through big feelings learn how to self-soothe as adults.</p>
              </div>
            </div>
          </div>
        </div>
        <div class="footer-bar">
          <div class="brand-left">
            ${logoImg ? `<img class="brand-logo" src="${logoImg}" />` : ''}
            <div class="brand-text-wrap">
              <div class="brand-name">Rabbia Ashraf • The Behavior Architect</div>
              <div class="brand-sub">rabbiapsychologist.com</div>
            </div>
          </div>
          <div class="swipe-cue">Why Limits Help 👉</div>
        </div>
      </div>
    </body></html>`,

    // SLIDE 4: PILLAR 3 — Safe Boundaries / Lighthouse
    `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
      ${sharedStyles}
      .slide-body {
        display: flex;
        flex-direction: column;
        gap: 24px;
        margin: auto 0;
      }
      .heading-block h2 {
        font-family: 'Playfair Display', serif;
        font-size: 50px;
        font-weight: 800;
        line-height: 1.15;
        color: #1F1814;
      }
      .heading-block h2 em { color: #3E6B5C; font-style: italic; }
      .heading-block p { font-size: 22px; color: #6B5E54; margin-top: 8px; font-weight: 500; }
      .lighthouse-card {
        background: #FFFFFF;
        border-radius: 30px;
        border: 1.5px solid #EAE0D2;
        padding: 32px;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 22px;
        box-shadow: 0 12px 32px rgba(45, 36, 30, 0.05);
      }
      .art-wide {
        width: 520px;
        height: 360px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .art-wide img { width: 100%; height: 100%; object-fit: contain; }
      .comparison-strip {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 18px;
        width: 100%;
      }
      .comp-pill {
        border-radius: 20px;
        padding: 20px 22px;
      }
      .comp-pill.no-guide { background: #FDF4F1; border: 1.5px solid #F2D0C6; }
      .comp-pill.with-guide { background: #EFF6F3; border: 1.5px solid #CBE2D9; }
      .comp-pill h4 { font-size: 19px; font-weight: 800; margin-bottom: 6px; }
      .no-guide h4 { color: #C2634E; }
      .with-guide h4 { color: #2D5548; }
      .comp-pill p { font-size: 17px; line-height: 1.4; color: #4A3E36; font-weight: 500; }
      .quote-strip {
        background: #231C18;
        color: #FAF6F0;
        border-radius: 20px;
        padding: 22px 28px;
        text-align: center;
        font-size: 20px;
        font-weight: 600;
        line-height: 1.4;
      }
    </style></head><body>
      <div class="linen-backdrop"></div><div class="dot-grid"></div>
      <div class="content-layer">
        <div class="top-bar">
          <div class="pill-tag">03 • Predictable Safety</div>
          <div class="slide-num">4 / 5</div>
        </div>
        <div class="slide-body">
          <div class="heading-block">
            <h2>Predictable Guidance = <em>Fearless Kids</em></h2>
            <p>Especially for ADHD & Autistic kids, clarity removes daily anxiety.</p>
          </div>
          <div class="lighthouse-card">
            <div class="art-wide"><img src="${artLighthouse}" alt="Lighthouse guiding boat" /></div>
            <div class="comparison-strip">
              <div class="comp-pill no-guide">
                <h4>❌ Without Clear Guidance</h4>
                <p>Kids feel overwhelmed guessing expectations—triggering sensory overload.</p>
              </div>
              <div class="comp-pill with-guide">
                <h4>✅ With Loving Boundaries</h4>
                <p>Kids know the safe harbor—freeing brain energy for play & learning.</p>
              </div>
            </div>
          </div>
          <div class="quote-strip">
            🧭 Structure isn’t a cage—it’s a lighthouse helping your child navigate safely.
          </div>
        </div>
        <div class="footer-bar">
          <div class="brand-left">
            ${logoImg ? `<img class="brand-logo" src="${logoImg}" />` : ''}
            <div class="brand-text-wrap">
              <div class="brand-name">Rabbia Ashraf • The Behavior Architect</div>
              <div class="brand-sub">rabbiapsychologist.com</div>
            </div>
          </div>
          <div class="swipe-cue">Final Takeaway 👉</div>
        </div>
      </div>
    </body></html>`,

    // SLIDE 5: SUMMARY & CTA
    `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
      ${sharedStyles}
      .slide-body {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        gap: 28px;
        margin: auto 0;
      }
      .final-title {
        font-family: 'Playfair Display', serif;
        font-size: 56px;
        font-weight: 800;
        line-height: 1.15;
        color: #1F1814;
      }
      .final-title em { color: #C2634E; font-style: italic; }
      .pillars-trio {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 20px;
        width: 100%;
      }
      .trio-card {
        background: #FFFFFF;
        border: 1.5px solid #EAE0D2;
        border-radius: 24px;
        padding: 28px 18px;
        box-shadow: 0 8px 24px rgba(45, 36, 30, 0.04);
      }
      .trio-icon { font-size: 40px; margin-bottom: 12px; }
      .trio-card h4 { font-size: 20px; font-weight: 800; color: #231C18; margin-bottom: 6px; }
      .trio-card p { font-size: 16px; color: #6B5E54; line-height: 1.4; font-weight: 500; }

      .expert-card {
        background: #FFFFFF;
        border: 1.5px solid #D1E3DC;
        border-left: 8px solid #3E6B5C;
        border-radius: 28px;
        padding: 32px;
        width: 100%;
        display: flex;
        align-items: center;
        gap: 28px;
        text-align: left;
        box-shadow: 0 12px 32px rgba(45, 36, 30, 0.05);
      }
      .expert-avatar {
        width: 128px;
        height: 128px;
        border-radius: 50%;
        object-fit: cover;
        border: 4px solid #FAF6F0;
        box-shadow: 0 6px 18px rgba(0,0,0,0.1);
        flex-shrink: 0;
      }
      .expert-info h3 {
        font-family: 'Playfair Display', serif;
        font-size: 30px;
        font-weight: 800;
        color: #1F1814;
        margin-bottom: 4px;
      }
      .expert-role {
        font-size: 16px;
        font-weight: 700;
        color: #3E6B5C;
        margin-bottom: 12px;
      }
      .expert-cta {
        font-size: 18px;
        color: #4A3E36;
        line-height: 1.45;
        font-weight: 500;
      }
      .action-row {
        display: flex;
        gap: 16px;
        justify-content: center;
      }
      .action-pill {
        background: #3E6B5C;
        color: #FFFFFF;
        font-size: 18px;
        font-weight: 700;
        padding: 16px 32px;
        border-radius: 999px;
      }
      .action-pill.outline {
        background: #FFFFFF;
        color: #231C18;
        border: 1.5px solid #D9CEC0;
      }
    </style></head><body>
      <div class="linen-backdrop"></div><div class="dot-grid"></div>
      <div class="content-layer">
        <div class="top-bar">
          <div class="pill-tag terracotta">💛 Clinical Summary</div>
          <div class="slide-num">5 / 5</div>
        </div>
        <div class="slide-body">
          <h2 class="final-title">Guidance Isn’t Perfection —<br>It’s <em>Consistent Presence.</em></h2>
          
          <div class="pillars-trio">
            <div class="trio-card">
              <div class="trio-icon">🧠</div>
              <h4>Wires Focus</h4>
              <p>Builds executive skills step by step.</p>
            </div>
            <div class="trio-card">
              <div class="trio-icon">🌿</div>
              <h4>Calms Stress</h4>
              <p>Teaches nervous system safety.</p>
            </div>
            <div class="trio-card">
              <div class="trio-icon">🧭</div>
              <h4>Builds Trust</h4>
              <p>Turns limits into lifelong confidence.</p>
            </div>
          </div>

          <div class="expert-card">
            ${profileImg ? `<img class="expert-avatar" src="${profileImg}" alt="Rabbia Ashraf" />` : ''}
            <div class="expert-info">
              <h3>Rabbia Ashraf</h3>
              <div class="expert-role">Consultant Clinical Child Psychologist (MS, ADOS-2)</div>
              <div class="expert-cta">Need tailored parent coaching for Autism, ADHD, or daily behavioral struggles? Book a 1-on-1 family session at <strong>rabbiapsychologist.com</strong>.</div>
            </div>
          </div>

          <div class="action-row">
            <div class="action-pill">📌 Save This Guide</div>
            <div class="action-pill outline">💬 Share With a Fellow Parent</div>
          </div>
        </div>
        <div class="footer-bar">
          <div class="brand-left">
            ${logoImg ? `<img class="brand-logo" src="${logoImg}" />` : ''}
            <div class="brand-text-wrap">
              <div class="brand-name">The Behavior Architect</div>
              <div class="brand-sub">psychologistrabbia@gmail.com</div>
            </div>
          </div>
          <div class="swipe-cue">Link in Bio 🔗</div>
        </div>
      </div>
    </body></html>`
  ];

  const outDir = path.resolve(assetsDir, 'parental_guidance_ig_carousel');
  fs.mkdirSync(outDir, { recursive: true });

  const page = await browser.newPage();
  await page.setViewportSize({ width: 1080, height: 1350 });

  for (let i = 0; i < slides.length; i++) {
    await page.setContent(slides[i], { waitUntil: 'networkidle' });
    const filename = `ig_guidance_slide_${i + 1}.png`;
    const targetPath = path.join(outDir, filename);
    await page.screenshot({ path: targetPath, type: 'png' });
    fs.copyFileSync(targetPath, path.join(artifactDir, filename));
    console.log(`Generated Instagram slide ${i + 1}: ${targetPath}`);
  }

  await browser.close();
})();
