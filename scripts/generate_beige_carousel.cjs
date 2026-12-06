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

  const slides = [
    // SLIDE 1: COVER
    `<!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body {
          width: 1080px; height: 1350px;
          background: #FAF7F2;
          font-family: 'Plus Jakarta Sans', sans-serif;
          color: #2D241E;
          padding: 80px 75px 65px 75px;
          display: flex; flex-direction: column; justify-content: space-between;
          position: relative; overflow: hidden;
        }

        /* Subtle Organic Texture */
        .bg-pattern {
          position: absolute; inset: 0;
          background-image: radial-gradient(#E8E1D5 1.2px, transparent 1.2px);
          background-size: 32px 32px; opacity: 0.45; pointer-events: none;
        }
        .bg-organic-blob {
          position: absolute; width: 650px; height: 650px; border-radius: 50%;
          background: radial-gradient(circle, rgba(224, 213, 196, 0.45) 0%, rgba(250, 247, 242, 0) 70%);
          top: -120px; right: -120px; pointer-events: none;
        }

        .header-tag {
          display: inline-flex; align-items: center; gap: 10px;
          background: #FFFFFF; border: 1.5px solid #E5DCD0;
          color: #4D7C6F; font-size: 15px; font-weight: 700; letter-spacing: 2px;
          text-transform: uppercase; padding: 10px 24px; border-radius: 999px;
          margin: 0 auto 30px auto; box-shadow: 0 4px 15px rgba(60, 45, 30, 0.04);
        }

        .title-block { text-align: center; }
        .main-heading {
          font-family: 'Playfair Display', serif;
          font-size: 58px; font-weight: 800; line-height: 1.18; color: #231C18;
          margin-bottom: 22px;
        }
        .main-heading .tantrum { color: #C2634E; font-style: italic; }
        .main-heading .vs { font-family: 'Plus Jakarta Sans', sans-serif; font-size: 36px; font-weight: 600; color: #8C7E74; margin: 0 12px; }
        .main-heading .meltdown { color: #3E6B5C; font-style: italic; }

        .subtitle {
          font-size: 22px; color: #6E6055; line-height: 1.5; font-weight: 500;
          max-width: 820px; margin: 0 auto 40px auto;
        }

        /* Two Clean Comparison Cards */
        .cards-row {
          display: grid; grid-template-columns: 1fr 1fr; gap: 26px;
          margin-top: 10px;
        }
        .preview-card {
          background: #FFFFFF; border-radius: 28px; padding: 40px 28px;
          border: 1.5px solid #EBE4DA; box-shadow: 0 10px 30px rgba(60, 45, 30, 0.05);
          display: flex; flex-direction: column; align-items: center; text-align: center;
        }
        .preview-card.c-tantrum { border-top: 6px solid #C2634E; }
        .preview-card.c-meltdown { border-top: 6px solid #3E6B5C; }

        .card-icon-wrap {
          width: 80px; height: 80px; border-radius: 24px;
          display: flex; align-items: center; justify-content: center;
          font-size: 38px; margin-bottom: 20px;
        }
        .c-tantrum .card-icon-wrap { background: #FDF2EE; border: 1px solid #F6D6CD; }
        .c-meltdown .card-icon-wrap { background: #EEF5F2; border: 1px solid #D1E5DE; }

        .preview-card h3 {
          font-family: 'Playfair Display', serif; font-size: 28px; font-weight: 700;
          margin-bottom: 10px; color: #231C18;
        }
        .preview-card p {
          font-size: 16px; color: #6E6055; line-height: 1.45; font-weight: 500;
        }

        .swipe-btn {
          display: inline-flex; align-items: center; justify-content: center; gap: 12px;
          background: #231C18; color: #FFFFFF; font-size: 19px; font-weight: 700;
          padding: 18px 40px; border-radius: 999px; margin: 25px auto 0 auto;
          box-shadow: 0 10px 25px rgba(35, 28, 24, 0.15);
        }

        .footer {
          display: flex; align-items: center; justify-content: space-between;
          padding-top: 24px; border-top: 1px solid #E8E0D5;
        }
        .footer-brand { display: flex; align-items: center; gap: 12px; }
        .footer-brand img { width: 40px; height: 40px; border-radius: 10px; object-fit: contain; background: #FFF; padding: 2px; }
        .footer-brand-name { font-size: 16px; font-weight: 700; color: #231C18; }
        .slide-indicator { font-size: 15px; font-weight: 800; color: #8C7E74; letter-spacing: 1px; }
      </style>
    </head>
    <body>
      <div class="bg-pattern"></div>
      <div class="bg-organic-blob"></div>

      <div>
        <div style="text-align: center;">
          <div class="header-tag">🌱 Clinical Pediatric Guide</div>
        </div>

        <div class="title-block">
          <h1 class="main-heading">
            <span class="tantrum">Tantrum</span>
            <span class="vs">or</span>
            <span class="meltdown">Meltdown?</span>
          </h1>
          <p class="subtitle">
            They look identical on the outside, but your child’s nervous system requires <strong>completely opposite</strong> responses.
          </p>
        </div>

        <div class="cards-row">
          <div class="preview-card c-tantrum">
            <div class="card-icon-wrap">🎯</div>
            <h3>Behavioral Tantrum</h3>
            <p>Driven by a desire or frustration. Looking for a reaction or boundary test.</p>
          </div>

          <div class="preview-card c-meltdown">
            <div class="card-icon-wrap">⚡</div>
            <h3>Sensory Meltdown</h3>
            <p>Nervous system fight-or-flight. Complete autonomic sensory overload.</p>
          </div>
        </div>
      </div>

      <div style="text-align: center;">
        <div class="swipe-btn">Swipe to Learn the Difference 👉</div>
      </div>

      <div class="footer">
        <div class="footer-brand">
          ${logoBase64 ? `<img src="${logoBase64}" alt="Logo" />` : ''}
          <div class="footer-brand-name">Rabbia Ashraf | Clinical Child Psychologist</div>
        </div>
        <div class="slide-indicator">1 / 5</div>
      </div>
    </body>
    </html>`,

    // SLIDE 2: THE TANTRUM
    `<!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body {
          width: 1080px; height: 1350px;
          background: #FAF7F2;
          font-family: 'Plus Jakarta Sans', sans-serif;
          color: #2D241E;
          padding: 80px 75px 65px 75px;
          display: flex; flex-direction: column; justify-content: space-between;
          position: relative; overflow: hidden;
        }
        .bg-pattern {
          position: absolute; inset: 0;
          background-image: radial-gradient(#E8E1D5 1.2px, transparent 1.2px);
          background-size: 32px 32px; opacity: 0.45; pointer-events: none;
        }

        .header-row { display: flex; align-items: center; justify-content: space-between; }
        .tag-pill {
          background: #FDF2EE; border: 1.5px solid #F6D6CD; color: #C2634E;
          font-size: 14px; font-weight: 800; letter-spacing: 1.5px;
          text-transform: uppercase; padding: 8px 20px; border-radius: 999px;
        }
        .counter { font-size: 15px; font-weight: 800; color: #8C7E74; }

        .title-box { margin-top: 25px; }
        .title-box h2 {
          font-family: 'Playfair Display', serif; font-size: 46px; font-weight: 800;
          color: #231C18; margin-bottom: 8px;
        }
        .title-box p { font-size: 20px; color: #C2634E; font-weight: 600; }

        .cards-stack { display: flex; flex-direction: column; gap: 18px; margin-top: 32px; }
        .card-item {
          background: #FFFFFF; border-radius: 22px; padding: 22px 26px;
          border: 1.5px solid #EBE4DA; box-shadow: 0 6px 20px rgba(60, 45, 30, 0.04);
          display: flex; align-items: center; gap: 22px;
        }
        .icon-box {
          width: 58px; height: 58px; border-radius: 18px;
          background: #FDF2EE; border: 1.5px solid #F6D6CD;
          display: flex; align-items: center; justify-content: center;
          font-size: 28px; flex-shrink: 0;
        }
        .card-content h4 { font-size: 21px; font-weight: 800; color: #231C18; margin-bottom: 4px; }
        .card-content p { font-size: 16px; color: #6E6055; font-weight: 500; line-height: 1.4; }

        .takeaway-box {
          background: #FFFFFF; border: 2px dashed #C2634E; border-radius: 20px;
          padding: 20px 28px; text-align: center;
          font-size: 18px; font-weight: 700; color: #9E4733;
        }

        .footer {
          display: flex; align-items: center; justify-content: space-between;
          padding-top: 24px; border-top: 1px solid #E8E0D5;
        }
        .footer-brand { font-size: 16px; font-weight: 700; color: #231C18; }
        .swipe-next { font-size: 16px; font-weight: 800; color: #C2634E; }
      </style>
    </head>
    <body>
      <div class="bg-pattern"></div>

      <div>
        <div class="header-row">
          <div class="tag-pill">State 1 • Behavioral</div>
          <div class="counter">2 / 5</div>
        </div>

        <div class="title-box">
          <h2>Anatomy of a Tantrum</h2>
          <p>Driven by desire, frustration, or a boundary.</p>
        </div>

        <div class="cards-stack">
          <div class="card-item">
            <div class="icon-box">🎯</div>
            <div class="card-content">
              <h4>Goal-Oriented</h4>
              <p>Triggered by a specific limit (e.g. putting away screens or toys).</p>
            </div>
          </div>

          <div class="card-item">
            <div class="icon-box">👀</div>
            <div class="card-content">
              <h4>Needs an Audience</h4>
              <p>The child checks to see if parents are watching, listening, or giving in.</p>
            </div>
          </div>

          <div class="card-item">
            <div class="icon-box">🛡️</div>
            <div class="card-content">
              <h4>Safety Conscious</h4>
              <p>The child maintains physical awareness and avoids injuring themselves.</p>
            </div>
          </div>

          <div class="card-item">
            <div class="icon-box">⏱️</div>
            <div class="card-content">
              <h4>Quick Resolution</h4>
              <p>Stops quickly once the child gets their way or accepts the firm boundary.</p>
            </div>
          </div>
        </div>
      </div>

      <div class="takeaway-box">
        💡 <strong>Key Clinical Insight:</strong> The thinking part of their brain is still online.
      </div>

      <div class="footer">
        <div class="footer-brand">Rabbia Ashraf | The Behavior Architect</div>
        <div class="swipe-next">Swipe for Meltdown 👉</div>
      </div>
    </body>
    </html>`,

    // SLIDE 3: THE MELTDOWN
    `<!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body {
          width: 1080px; height: 1350px;
          background: #FAF7F2;
          font-family: 'Plus Jakarta Sans', sans-serif;
          color: #2D241E;
          padding: 80px 75px 65px 75px;
          display: flex; flex-direction: column; justify-content: space-between;
          position: relative; overflow: hidden;
        }
        .bg-pattern {
          position: absolute; inset: 0;
          background-image: radial-gradient(#E8E1D5 1.2px, transparent 1.2px);
          background-size: 32px 32px; opacity: 0.45; pointer-events: none;
        }

        .header-row { display: flex; align-items: center; justify-content: space-between; }
        .tag-pill {
          background: #EEF5F2; border: 1.5px solid #D1E5DE; color: #3E6B5C;
          font-size: 14px; font-weight: 800; letter-spacing: 1.5px;
          text-transform: uppercase; padding: 8px 20px; border-radius: 999px;
        }
        .counter { font-size: 15px; font-weight: 800; color: #8C7E74; }

        .title-box { margin-top: 25px; }
        .title-box h2 {
          font-family: 'Playfair Display', serif; font-size: 46px; font-weight: 800;
          color: #231C18; margin-bottom: 8px;
        }
        .title-box p { font-size: 20px; color: #3E6B5C; font-weight: 600; }

        .cards-stack { display: flex; flex-direction: column; gap: 18px; margin-top: 32px; }
        .card-item {
          background: #FFFFFF; border-radius: 22px; padding: 22px 26px;
          border: 1.5px solid #EBE4DA; box-shadow: 0 6px 20px rgba(60, 45, 30, 0.04);
          display: flex; align-items: center; gap: 22px;
        }
        .icon-box {
          width: 58px; height: 58px; border-radius: 18px;
          background: #EEF5F2; border: 1.5px solid #D1E5DE;
          display: flex; align-items: center; justify-content: center;
          font-size: 28px; flex-shrink: 0;
        }
        .card-content h4 { font-size: 21px; font-weight: 800; color: #231C18; margin-bottom: 4px; }
        .card-content p { font-size: 16px; color: #6E6055; font-weight: 500; line-height: 1.4; }

        .takeaway-box {
          background: #FFFFFF; border: 2px dashed #3E6B5C; border-radius: 20px;
          padding: 20px 28px; text-align: center;
          font-size: 18px; font-weight: 700; color: #2D5246;
        }

        .footer {
          display: flex; align-items: center; justify-content: space-between;
          padding-top: 24px; border-top: 1px solid #E8E0D5;
        }
        .footer-brand { font-size: 16px; font-weight: 700; color: #231C18; }
        .swipe-next { font-size: 16px; font-weight: 800; color: #3E6B5C; }
      </style>
    </head>
    <body>
      <div class="bg-pattern"></div>

      <div>
        <div class="header-row">
          <div class="tag-pill">State 2 • Neurological</div>
          <div class="counter">3 / 5</div>
        </div>

        <div class="title-box">
          <h2>Anatomy of a Meltdown</h2>
          <p>Nervous system sensory overload & zero control.</p>
        </div>

        <div class="cards-stack">
          <div class="card-item">
            <div class="icon-box">⚡</div>
            <div class="card-content">
              <h4>Fight or Flight Hijack</h4>
              <p>Sensory fatigue (noise, crowds, exhaustion) floods the nervous system.</p>
            </div>
          </div>

          <div class="card-item">
            <div class="icon-box">🚫</div>
            <div class="card-content">
              <h4>Zero Audience Needed</h4>
              <p>The meltdown continues regardless of who is watching or in the room.</p>
            </div>
          </div>

          <div class="card-item">
            <div class="icon-box">⚠️</div>
            <div class="card-content">
              <h4>Safety Vulnerability</h4>
              <p>The child cannot assess risks, leading to flailing or accidental injury.</p>
            </div>
          </div>

          <div class="card-item">
            <div class="icon-box">⏳</div>
            <div class="card-content">
              <h4>Cannot Stop at Will</h4>
              <p>Offering treats or rewards cannot stop it. It requires physical recovery.</p>
            </div>
          </div>
        </div>
      </div>

      <div class="takeaway-box">
        🧠 <strong>Key Clinical Insight:</strong> The thinking brain is completely offline.
      </div>

      <div class="footer">
        <div class="footer-brand">Rabbia Ashraf | The Behavior Architect</div>
        <div class="swipe-next">Swipe for Action Plan 👉</div>
      </div>
    </body>
    </html>`,

    // SLIDE 4: THE RESPONSE CHEAT SHEET
    `<!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body {
          width: 1080px; height: 1350px;
          background: #FAF7F2;
          font-family: 'Plus Jakarta Sans', sans-serif;
          color: #2D241E;
          padding: 80px 75px 65px 75px;
          display: flex; flex-direction: column; justify-content: space-between;
          position: relative; overflow: hidden;
        }
        .bg-pattern {
          position: absolute; inset: 0;
          background-image: radial-gradient(#E8E1D5 1.2px, transparent 1.2px);
          background-size: 32px 32px; opacity: 0.45; pointer-events: none;
        }

        .header-row { display: flex; align-items: center; justify-content: space-between; }
        .tag-pill {
          background: #FFFFFF; border: 1.5px solid #E5DCD0; color: #2D241E;
          font-size: 14px; font-weight: 800; letter-spacing: 1.5px;
          text-transform: uppercase; padding: 8px 20px; border-radius: 999px;
        }
        .counter { font-size: 15px; font-weight: 800; color: #8C7E74; }

        .title-box { margin-top: 25px; }
        .title-box h2 {
          font-family: 'Playfair Display', serif; font-size: 46px; font-weight: 800;
          color: #231C18; margin-bottom: 8px;
        }
        .title-box p { font-size: 20px; color: #6E6055; font-weight: 500; }

        .split-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-top: 32px; }
        .col-box {
          background: #FFFFFF; border-radius: 24px; padding: 30px 24px;
          border: 1.5px solid #EBE4DA; box-shadow: 0 8px 25px rgba(60, 45, 30, 0.04);
          display: flex; flex-direction: column; gap: 18px;
        }
        .col-box.t-box { border-top: 6px solid #C2634E; }
        .col-box.m-box { border-top: 6px solid #3E6B5C; }

        .col-header {
          font-family: 'Playfair Display', serif; font-size: 22px; font-weight: 700;
          display: flex; align-items: center; gap: 10px;
          padding-bottom: 14px; border-bottom: 1px solid #F0EAE1;
        }
        .t-box .col-header { color: #C2634E; }
        .m-box .col-header { color: #3E6B5C; }

        .action-row {
          display: flex; align-items: flex-start; gap: 12px;
          font-size: 16px; line-height: 1.45; color: #5C4F45; font-weight: 500;
        }
        .action-row strong { color: #231C18; font-weight: 700; }
        .action-icon { font-size: 20px; line-height: 1.3; }

        .golden-rule {
          background: #EEF5F2; border: 1.5px solid #D1E5DE; border-radius: 20px;
          padding: 22px 28px; text-align: center;
          font-size: 19px; font-weight: 700; color: #2D5246;
        }

        .footer {
          display: flex; align-items: center; justify-content: space-between;
          padding-top: 24px; border-top: 1px solid #E8E0D5;
        }
        .footer-brand { font-size: 16px; font-weight: 700; color: #231C18; }
        .swipe-next { font-size: 16px; font-weight: 800; color: #3E6B5C; }
      </style>
    </head>
    <body>
      <div class="bg-pattern"></div>

      <div>
        <div class="header-row">
          <div class="tag-pill">Clinical Response Framework</div>
          <div class="counter">4 / 5</div>
        </div>

        <div class="title-box">
          <h2>How to Respond to Each</h2>
          <p>The right approach prevents hours of escalation.</p>
        </div>

        <div class="split-grid">
          <!-- Tantrum Response -->
          <div class="col-box t-box">
            <div class="col-header">🎯 If it's a Tantrum</div>
            <div class="action-row">
              <span class="action-icon">🛑</span>
              <div><strong>Hold boundaries:</strong> Never reward outbursts by caving in.</div>
            </div>
            <div class="action-row">
              <span class="action-icon">🤫</span>
              <div><strong>Stay calm & boring:</strong> Keep reactions neutral and calm.</div>
            </div>
            <div class="action-row">
              <span class="action-icon">🤝</span>
              <div><strong>Validate emotion:</strong> "It is okay to be mad, but shoes stay on."</div>
            </div>
          </div>

          <!-- Meltdown Response -->
          <div class="col-box m-box">
            <div class="col-header">⚡ If it's a Meltdown</div>
            <div class="action-row">
              <span class="action-icon">🔇</span>
              <div><strong>Cut sensory load:</strong> Dim lights, turn off screens & noise.</div>
            </div>
            <div class="action-row">
              <span class="action-icon">🤐</span>
              <div><strong>Stop talking:</strong> Avoid reasoning, questions, or lectures.</div>
            </div>
            <div class="action-row">
              <span class="action-icon">🛡️</span>
              <div><strong>Ensure safety:</strong> Provide deep pressure or a soft cushion.</div>
            </div>
          </div>
        </div>
      </div>

      <div class="golden-rule">
        🌿 <strong>Clinical Rule:</strong> Discipline during a meltdown only multiplies nervous system panic.
      </div>

      <div class="footer">
        <div class="footer-brand">Rabbia Ashraf | The Behavior Architect</div>
        <div class="swipe-next">Final Takeaway 👉</div>
      </div>
    </body>
    </html>`,

    // SLIDE 5: SUMMARY & CTA
    `<!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body {
          width: 1080px; height: 1350px;
          background: #FAF7F2;
          font-family: 'Plus Jakarta Sans', sans-serif;
          color: #2D241E;
          padding: 80px 75px 65px 75px;
          display: flex; flex-direction: column; justify-content: space-between;
          position: relative; overflow: hidden; text-align: center;
        }
        .bg-pattern {
          position: absolute; inset: 0;
          background-image: radial-gradient(#E8E1D5 1.2px, transparent 1.2px);
          background-size: 32px 32px; opacity: 0.45; pointer-events: none;
        }

        .header-row { display: flex; align-items: center; justify-content: space-between; }
        .tag-pill {
          background: #FFFFFF; border: 1.5px solid #E5DCD0; color: #D49B44;
          font-size: 14px; font-weight: 800; letter-spacing: 1.5px;
          text-transform: uppercase; padding: 8px 20px; border-radius: 999px;
        }
        .counter { font-size: 15px; font-weight: 800; color: #8C7E74; }

        .cta-center { margin-top: 30px; }
        .cta-icon-badge {
          width: 80px; height: 80px; border-radius: 26px;
          background: #FFFFFF; border: 1.5px solid #EBE4DA;
          display: flex; align-items: center; justify-content: center;
          font-size: 40px; margin: 0 auto 20px auto;
          box-shadow: 0 8px 25px rgba(60, 45, 30, 0.05);
        }
        .cta-heading {
          font-family: 'Playfair Display', serif; font-size: 48px; font-weight: 800;
          color: #231C18; line-height: 1.2; margin-bottom: 24px;
        }
        .cta-heading span { color: #3E6B5C; font-style: italic; }

        .summary-card {
          background: #FFFFFF; border-radius: 26px; padding: 32px 36px;
          border: 1.5px solid #EBE4DA; box-shadow: 0 10px 30px rgba(60, 45, 30, 0.05);
          text-align: left; display: flex; flex-direction: column; gap: 16px;
          max-width: 820px; margin: 0 auto 36px auto;
        }
        .sum-row {
          display: flex; align-items: center; gap: 16px;
          font-size: 19px; color: #4A3B32; font-weight: 600;
        }
        .sum-icon { font-size: 26px; }

        .btn-card {
          background: linear-gradient(135deg, #3E6B5C 0%, #2D5246 100%);
          border-radius: 22px; padding: 26px 36px; max-width: 760px; margin: 0 auto;
          box-shadow: 0 12px 30px rgba(62, 107, 92, 0.25); color: #FFFFFF;
        }
        .btn-card h3 {
          font-family: 'Playfair Display', serif; font-size: 26px; font-weight: 700;
          margin-bottom: 6px;
        }
        .btn-card p { font-size: 16px; color: #E0EFEA; font-weight: 500; }

        .footer {
          display: flex; align-items: center; justify-content: space-between;
          padding-top: 24px; border-top: 1px solid #E8E0D5;
        }
        .footer-brand { font-size: 16px; font-weight: 700; color: #231C18; }
        .web-domain { font-size: 16px; font-weight: 800; color: #3E6B5C; }
      </style>
    </head>
    <body>
      <div class="bg-pattern"></div>

      <div>
        <div class="header-row">
          <div class="tag-pill">Save for Tough Moments</div>
          <div class="counter">5 / 5</div>
        </div>

        <div class="cta-center">
          <div class="cta-icon-badge">🌿</div>
          <h2 class="cta-heading">Save this guide for the <span>next difficult moment</span>.</h2>

          <div class="summary-card">
            <div class="sum-row"><span class="sum-icon">🎯</span> Tantrums need calm, consistent boundaries.</div>
            <div class="sum-row"><span class="sum-icon">⚡</span> Meltdowns need low stimulation and physical safety.</div>
            <div class="sum-row"><span class="sum-icon">❤️</span> Your child isn't giving you a hard time—they're having one.</div>
          </div>

          <div class="btn-card">
            <h3>Need 1-on-1 Parent Guidance?</h3>
            <p>Book a specialist consultation or download home routines at rabbiapsychologist.com</p>
          </div>
        </div>
      </div>

      <div class="footer">
        <div class="footer-brand">Rabbia Ashraf | Consultant Clinical Child Psychologist</div>
        <div class="web-domain">rabbiapsychologist.com</div>
      </div>
    </body>
    </html>`
  ];

  const outputDir = path.resolve('social-media-automation-engine', 'assets', 'carousel_beige_meltdown');
  fs.mkdirSync(outputDir, { recursive: true });

  const artifactDir = path.resolve(process.env.USERPROFILE || 'C:\\Users\\rabbi', '.gemini', 'antigravity', 'brain', '016cc8b1-9141-4d0c-abcd-a4da2fd98e31');
  fs.mkdirSync(artifactDir, { recursive: true });

  for (let i = 0; i < slides.length; i++) {
    const page = await browser.newPage({
      viewport: { width: 1080, height: 1350 },
      deviceScaleFactor: 2
    });
    await page.setContent(slides[i], { waitUntil: 'load' });
    await page.waitForTimeout(600);
    const filename = `beige_carousel_slide_${i + 1}.png`;
    const outputPath = path.join(outputDir, filename);
    await page.screenshot({ path: outputPath, type: 'png' });
    
    // Copy to artifact directory
    const artifactPath = path.join(artifactDir, filename);
    fs.copyFileSync(outputPath, artifactPath);

    console.log(`Saved beige slide ${i + 1}: ${outputPath}`);
    await page.close();
  }

  await browser.close();
  console.log('All 5 beige carousel slides generated successfully!');
})();
