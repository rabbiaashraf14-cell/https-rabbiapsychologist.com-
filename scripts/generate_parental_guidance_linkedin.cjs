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
        width: 1200px;
        height: 1200px;
        background: #FAF6F0;
        font-family: 'Plus Jakarta Sans', sans-serif;
        color: #231C18;
        padding: 40px 46px 36px 46px;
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
        opacity: 0.6;
        pointer-events: none;
      }

      /* Top Metadata Bar */
      .header-bar {
        position: relative;
        z-index: 2;
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .badge-left {
        background: #FFFFFF;
        border: 1.5px solid #DFD3C3;
        color: #2C5749;
        font-size: 13px;
        font-weight: 800;
        letter-spacing: 1.6px;
        text-transform: uppercase;
        padding: 8px 20px;
        border-radius: 999px;
      }
      .badge-right {
        background: #FFFFFF;
        border: 1.5px solid #DFD3C3;
        color: #54463C;
        font-size: 13.5px;
        font-weight: 700;
        padding: 8px 20px;
        border-radius: 999px;
        display: inline-flex;
        align-items: center;
        gap: 8px;
      }
      .dot { width: 8px; height: 8px; border-radius: 50%; background: #C2634E; }

      /* Main Executive Title */
      .title-wrap {
        position: relative;
        z-index: 2;
        text-align: center;
        margin: 8px 0 14px 0;
      }
      .title-wrap h1 {
        font-family: 'Playfair Display', serif;
        font-size: 46px;
        font-weight: 800;
        line-height: 1.15;
        color: #1A130E;
      }
      .title-wrap h1 em { color: #C2634E; font-style: italic; }
      .title-wrap h1 span.sage { color: #2C5749; font-style: italic; }
      .title-wrap p {
        font-size: 17.5px;
        color: #5C4E43;
        margin-top: 5px;
        font-weight: 500;
      }

      /* Centerpiece Bridge Diagram Card */
      .bridge-card {
        position: relative;
        z-index: 2;
        background: #FFFFFF;
        border: 1.5px solid #E3D8CA;
        border-radius: 24px;
        padding: 20px 28px;
        display: grid;
        grid-template-columns: 160px 1fr 160px;
        gap: 20px;
        align-items: center;
        box-shadow: 0 8px 24px rgba(50, 40, 30, 0.04);
        margin-bottom: 16px;
      }
      .bridge-art {
        width: 160px;
        height: 140px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .bridge-art img { max-width: 100%; max-height: 100%; object-fit: contain; }
      .bridge-center {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        gap: 10px;
      }
      .bridge-kicker {
        font-size: 12px;
        font-weight: 800;
        letter-spacing: 1.4px;
        text-transform: uppercase;
        color: #C2634E;
        background: #FDF2EE;
        padding: 5px 14px;
        border-radius: 999px;
      }
      .bridge-flow {
        display: flex;
        align-items: center;
        gap: 10px;
        width: 100%;
        justify-content: center;
      }
      .bf-node {
        background: #FAF6F0;
        border: 1.5px solid #E5D9CA;
        border-radius: 14px;
        padding: 10px 14px;
        font-size: 14.5px;
        font-weight: 700;
        color: #231C18;
        flex: 1;
      }
      .bf-node.core {
        background: #EFF6F3;
        border-color: #BBD8CD;
        color: #1D4438;
      }
      .bf-arrow { font-size: 20px; font-weight: 800; color: #8C7D72; }
      .bridge-caption {
        font-size: 14px;
        color: #63554A;
        font-weight: 500;
      }

      /* 2x2 Clinical Impact Grid */
      .impact-grid {
        position: relative;
        z-index: 2;
        display: grid;
        grid-template-columns: 1fr 1fr;
        grid-template-rows: 1fr 1fr;
        gap: 18px;
        flex: 1;
        margin-bottom: 16px;
      }
      .impact-card {
        background: #FFFFFF;
        border-radius: 22px;
        border: 1.5px solid #E4DBD0;
        padding: 22px 24px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        box-shadow: 0 8px 22px rgba(50, 40, 30, 0.04);
      }
      .impact-card.sage { border-top: 6px solid #2C5749; }
      .impact-card.terra { border-top: 6px solid #C2634E; }

      .card-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 10px;
      }
      .card-num-title {
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .icon-badge {
        width: 44px;
        height: 44px;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 22px;
        flex-shrink: 0;
      }
      .sage .icon-badge { background: #EEF6F3; border: 1.5px solid #CDE2DA; }
      .terra .icon-badge { background: #FDF2EE; border: 1.5px solid #F6D6CD; }

      .card-title {
        font-family: 'Playfair Display', serif;
        font-size: 23px;
        font-weight: 800;
        color: #1A130E;
        line-height: 1.15;
      }
      .domain-tag {
        font-size: 11px;
        font-weight: 800;
        letter-spacing: 0.8px;
        text-transform: uppercase;
        padding: 5px 11px;
        border-radius: 999px;
        flex-shrink: 0;
      }
      .sage .domain-tag { background: #EEF6F3; color: #2C5749; }
      .terra .domain-tag { background: #FDF2EE; color: #C2634E; }

      .card-body {
        font-size: 15.5px;
        line-height: 1.48;
        color: #463A32;
        font-weight: 500;
        margin-bottom: 12px;
      }
      .card-body strong { color: #1A130E; font-weight: 700; }

      .outcome-pill {
        background: #FAF6F0;
        border-radius: 12px;
        padding: 10px 14px;
        font-size: 13.5px;
        font-weight: 700;
        color: #2D231C;
        border: 1px solid #EAE0D2;
      }

      /* Executive Takeaway Banner */
      .takeaway-banner {
        position: relative;
        z-index: 2;
        background: #FFFFFF;
        border: 1.5px solid #CBE0D8;
        border-left: 7px solid #2C5749;
        border-radius: 18px;
        padding: 15px 24px;
        display: flex;
        align-items: center;
        gap: 16px;
      }
      .takeaway-icon { width: 52px; height: 52px; flex-shrink: 0; }
      .takeaway-icon img { width: 100%; height: 100%; object-fit: contain; }
      .takeaway-text {
        font-size: 15.5px;
        line-height: 1.42;
        color: #204035;
        font-weight: 500;
      }
      .takeaway-text strong { color: #10261F; font-weight: 800; }

      /* Signature Footer */
      .footer-bar {
        position: relative;
        z-index: 2;
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-top: 12px;
        padding-top: 12px;
        border-top: 1.5px solid #E3D8CA;
      }
      .f-left { display: flex; align-items: center; gap: 12px; }
      .f-logo { width: 38px; height: 38px; border-radius: 50%; object-fit: cover; border: 1.5px solid #FFFFFF; }
      .f-name { font-size: 15px; font-weight: 800; color: #1A130E; }
      .f-sub { font-size: 12.5px; color: #706155; font-weight: 500; }
      .f-cta {
        background: #EEF6F3;
        color: #2C5749;
        border: 1.5px solid #CDE2DA;
        font-size: 13.5px;
        font-weight: 700;
        padding: 7px 18px;
        border-radius: 999px;
      }
    </style>
  </head>
  <body>
    <div class="dot-bg"></div>

    <div class="header-bar">
      <div class="badge-left">🏛️ Developmental Neuropsychology Brief</div>
      <div class="badge-right"><span class="dot"></span> The Behavior Architect</div>
    </div>

    <div class="title-wrap">
      <h1>Parental Guidance as <span class="sage">Neurodevelopmental</span> <em>Scaffolding</em></h1>
      <p>Why consistent adult mentorship is a biological requirement for child cognitive & emotional growth.</p>
    </div>

    <div class="bridge-card">
      <div class="bridge-art"><img src="${artParentChild}" alt="Parent guiding child" /></div>
      <div class="bridge-center">
        <div class="bridge-kicker">Vygotsky & Co-Regulation Mechanism</div>
        <div class="bridge-flow">
          <div class="bf-node">Immature Prefrontal Cortex</div>
          <div class="bf-arrow">➔</div>
          <div class="bf-node core">Attuned Parental Guidance</div>
          <div class="bf-arrow">➔</div>
          <div class="bf-node">Internalized Executive Skill</div>
        </div>
        <div class="bridge-caption">Guidance bridges the developmental gap between overwhelm and independent self-regulation.</div>
      </div>
      <div class="bridge-art"><img src="${artBrainBloom}" alt="Brain maturation" /></div>
    </div>

    <div class="impact-grid">
      <div class="impact-card sage">
        <div>
          <div class="card-top">
            <div class="card-num-title">
              <div class="icon-badge">🧠</div>
              <div class="card-title">External Executive Proxy</div>
            </div>
            <div class="domain-tag">Cognition</div>
          </div>
          <div class="card-body">
            Because the prefrontal cortex matures until age 25, children lack innate planning, working memory, and impulse control. <strong>Structured parental guidance</strong> models sequencing and task initiation until neural myelination catches up.
          </div>
        </div>
        <div class="outcome-pill">📈 Result: Stronger focus, task initiation & flexible thinking</div>
      </div>

      <div class="impact-card terra">
        <div>
          <div class="card-top">
            <div class="card-num-title">
              <div class="icon-badge">🛡️</div>
              <div class="card-title">HPA-Axis Stress Buffering</div>
            </div>
            <div class="domain-tag">Neurobiology</div>
          </div>
          <div class="card-body">
            Unassisted emotional distress floods developing brains with toxic cortisol. <strong>Calm co-regulation</strong> dampens amygdala hyper-reactivity and teaches the vagus nerve how to return smoothly to baseline safety.
          </div>
        </div>
        <div class="outcome-pill">🌿 Result: Faster recovery from frustration & fewer meltdowns</div>
      </div>

      <div class="impact-card terra">
        <div>
          <div class="card-top">
            <div class="card-num-title">
              <div class="icon-badge">🗣️</div>
              <div class="card-title">Affect Labeling & Literacy</div>
            </div>
            <div class="domain-tag">Emotional IQ</div>
          </div>
          <div class="card-body">
            When parents name sensory or emotional states calmly ("Your body feels too loud right now"), they engage left-hemisphere language to soothe right-hemisphere emotional chaos—building genuine <strong>self-awareness</strong>.
          </div>
        </div>
        <div class="outcome-pill">💬 Result: Children replace aggression with communication</div>
      </div>

      <div class="impact-card sage">
        <div>
          <div class="card-top">
            <div class="card-num-title">
              <div class="icon-badge">🧭</div>
              <div class="card-title">Neurodivergent Predictability</div>
            </div>
            <div class="domain-tag">ADHD & Autism</div>
          </div>
          <div class="card-body">
            For neurodivergent minds, ambiguity spikes cognitive load. <strong>Visual routines and clear boundaries</strong> act as cognitive anchors, preserving energy for learning, social connection, and joy.
          </div>
        </div>
        <div class="outcome-pill">✨ Result: Reduced sensory burnout & higher classroom readiness</div>
      </div>
    </div>

    <div class="takeaway-banner">
      <div class="takeaway-icon"><img src="${artLighthouse}" alt="Lighthouse guidance" /></div>
      <div class="takeaway-text">
        <strong>Clinical Perspective:</strong> Children do not outgrow the need for parental guidance—rather, effective guidance shifts from hands-on co-regulation in early childhood to collaborative problem-solving in adolescence.
      </div>
    </div>

    <div class="footer-bar">
      <div class="f-left">
        ${logoImg ? `<img class="f-logo" src="${logoImg}" />` : ''}
        <div>
          <div class="f-name">Rabbia Ashraf • Consultant Clinical Child Psychologist (MS, ADOS-2)</div>
          <div class="f-sub">rabbiapsychologist.com • Child Neurodevelopment, ADHD & Autism Support</div>
        </div>
      </div>
      <div class="f-cta">🔖 Save & Share with Parents & Educators</div>
    </div>
  </body>
  </html>`;

  const outDir = path.resolve(assetsDir);
  const targetPath = path.join(outDir, 'linkedin_parental_guidance_square.png');

  const page = await browser.newPage();
  await page.setViewportSize({ width: 1200, height: 1200 });
  await page.setContent(html, { waitUntil: 'networkidle' });
  await page.screenshot({ path: targetPath, type: 'png' });
  fs.copyFileSync(targetPath, path.join(artifactDir, 'linkedin_parental_guidance_square.png'));
  console.log(`Generated LinkedIn 1:1 graphic: ${targetPath}`);

  await browser.close();
})();
