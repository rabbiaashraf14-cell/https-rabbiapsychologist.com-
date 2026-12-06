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
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800;900&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body {
          width: 1080px; height: 1350px;
          background: radial-gradient(circle at 50% 25%, #0E2A47 0%, #081729 60%, #030A12 100%);
          font-family: 'Plus Jakarta Sans', sans-serif;
          color: #F8FAFC;
          padding: 80px 70px 60px 70px;
          display: flex; flex-direction: column; justify-content: space-between;
          position: relative; overflow: hidden; text-align: center;
        }
        .pill {
          display: inline-flex; align-items: center; gap: 10px;
          background: rgba(56, 189, 248, 0.15); border: 1.5px solid rgba(56, 189, 248, 0.4);
          color: #38BDF8; font-size: 16px; font-weight: 800; letter-spacing: 2px;
          text-transform: uppercase; padding: 10px 24px; border-radius: 999px;
          margin: 0 auto 30px auto;
        }
        .main-title {
          font-size: 56px; font-weight: 900; line-height: 1.15; letter-spacing: -1px;
          margin-bottom: 24px; color: #FFFFFF;
        }
        .main-title .tantrum { color: #FB7185; }
        .main-title .vs { color: #94A3B8; font-size: 40px; font-weight: 700; margin: 0 10px; }
        .main-title .meltdown { color: #38BDF8; }
        
        .hook-desc {
          font-size: 24px; font-weight: 500; color: #94A3B8; line-height: 1.5;
          max-width: 820px; margin: 0 auto 40px auto;
        }

        .visual-cards-row {
          display: grid; grid-template-columns: 1fr 1fr; gap: 24px;
          max-width: 900px; margin: 0 auto;
        }
        .vcard {
          border-radius: 28px; padding: 36px 24px;
          display: flex; flex-direction: column; align-items: center;
        }
        .vcard.t {
          background: linear-gradient(180deg, rgba(244, 63, 94, 0.15) 0%, rgba(159, 18, 57, 0.25) 100%);
          border: 1.5px solid rgba(251, 113, 133, 0.4);
        }
        .vcard.m {
          background: linear-gradient(180deg, rgba(14, 165, 233, 0.15) 0%, rgba(3, 105, 161, 0.25) 100%);
          border: 1.5px solid rgba(56, 189, 248, 0.4);
        }
        .vicon { font-size: 64px; margin-bottom: 16px; }
        .vcard h3 { font-size: 26px; font-weight: 800; margin-bottom: 8px; color: #FFF; }
        .vcard p { font-size: 16px; color: #CBD5E1; font-weight: 500; }

        .swipe-prompt {
          display: inline-flex; align-items: center; justify-content: center; gap: 12px;
          background: #FFFFFF; color: #081729; font-size: 20px; font-weight: 800;
          padding: 16px 36px; border-radius: 999px; margin: 30px auto 0 auto;
          box-shadow: 0 10px 25px rgba(255, 255, 255, 0.15);
        }
        .footer {
          display: flex; align-items: center; justify-content: space-between;
          padding-top: 24px; border-top: 1px solid rgba(255, 255, 255, 0.1);
        }
        .author { font-size: 16px; font-weight: 700; color: #E2E8F0; }
        .domain { font-size: 16px; font-weight: 800; color: #38BDF8; }
      </style>
    </head>
    <body>
      <div>
        <div class="pill">🧠 Clinical Guidance Guide</div>
        <h1 class="main-title"><span class="tantrum">Tantrum</span><span class="vs">vs</span><span class="meltdown">Meltdown</span></h1>
        <p class="hook-desc">They look identical on the outside, but their brain needs <strong>completely opposite</strong> responses.</p>
        
        <div class="visual-cards-row">
          <div class="vcard t">
            <div class="vicon">🎯</div>
            <h3>Tantrum</h3>
            <p>Driven by a Goal & Wants a Reaction</p>
          </div>
          <div class="vcard m">
            <div class="vicon">⚡</div>
            <h3>Meltdown</h3>
            <p>Nervous System Sensory Overload</p>
          </div>
        </div>
      </div>

      <div>
        <div class="swipe-prompt">Swipe to Tell Them Apart 👉</div>
      </div>

      <div class="footer">
        <div class="author">Rabbia Ashraf | Child Psychologist</div>
        <div class="domain">Slide 1 / 5</div>
      </div>
    </body>
    </html>`,

    // SLIDE 2: THE TANTRUM
    `<!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800;900&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body {
          width: 1080px; height: 1350px;
          background: radial-gradient(circle at 50% 20%, #1A0D15 0%, #0F080D 60%, #050204 100%);
          font-family: 'Plus Jakarta Sans', sans-serif;
          color: #F8FAFC;
          padding: 80px 70px 60px 70px;
          display: flex; flex-direction: column; justify-content: space-between;
          position: relative; overflow: hidden;
        }
        .header { display: flex; align-items: center; justify-content: space-between; }
        .badge {
          background: rgba(244, 63, 94, 0.2); border: 1.5px solid rgba(251, 113, 133, 0.5);
          color: #FB7185; font-size: 15px; font-weight: 800; letter-spacing: 2px;
          text-transform: uppercase; padding: 8px 20px; border-radius: 999px;
        }
        .slide-counter { font-size: 16px; font-weight: 700; color: #94A3B8; }
        
        .title-area { margin-top: 30px; }
        .title-area h2 { font-size: 48px; font-weight: 900; color: #FFF; margin-bottom: 12px; }
        .title-area p { font-size: 22px; color: #FB7185; font-weight: 600; }

        .cards-list { display: flex; flex-direction: column; gap: 20px; margin-top: 36px; }
        .infocard {
          background: rgba(30, 20, 26, 0.85); border: 1px solid rgba(244, 63, 94, 0.25);
          border-radius: 22px; padding: 24px 28px;
          display: flex; align-items: center; gap: 24px;
        }
        .c-icon {
          width: 60px; height: 60px; border-radius: 18px;
          background: rgba(244, 63, 94, 0.2); border: 1px solid rgba(244, 63, 94, 0.4);
          display: flex; align-items: center; justify-content: center; font-size: 30px; flex-shrink: 0;
        }
        .c-text h4 { font-size: 22px; font-weight: 800; color: #FFFFFF; margin-bottom: 4px; }
        .c-text p { font-size: 17px; color: #CBD5E1; font-weight: 500; line-height: 1.4; }

        .takeaway-banner {
          background: rgba(244, 63, 94, 0.15); border: 1.5px dashed rgba(251, 113, 133, 0.4);
          border-radius: 20px; padding: 20px 26px; text-align: center;
          font-size: 19px; font-weight: 700; color: #FFE4E6;
        }
        .footer {
          display: flex; align-items: center; justify-content: space-between;
          padding-top: 24px; border-top: 1px solid rgba(255, 255, 255, 0.1);
        }
        .author { font-size: 16px; font-weight: 700; color: #E2E8F0; }
        .domain { font-size: 16px; font-weight: 800; color: #FB7185; }
      </style>
    </head>
    <body>
      <div>
        <div class="header">
          <div class="badge">State 1: Behavioral</div>
          <div class="slide-counter">Slide 2 / 5</div>
        </div>

        <div class="title-area">
          <h2>The Anatomy of a Tantrum</h2>
          <p>Driven by Desire & Under Conscious Control</p>
        </div>

        <div class="cards-list">
          <div class="infocard">
            <div class="c-icon">🎯</div>
            <div class="c-text">
              <h4>Goal-Oriented</h4>
              <p>Triggered by a specific "No" (a toy, snack, or screen time limit).</p>
            </div>
          </div>
          <div class="infocard">
            <div class="c-icon">👀</div>
            <div class="c-text">
              <h4>Needs an Audience</h4>
              <p>The child frequently looks up to check if parents are watching or reacting.</p>
            </div>
          </div>
          <div class="infocard">
            <div class="c-icon">🛡️</div>
            <div class="c-text">
              <h4>Safety Conscious</h4>
              <p>The child stays aware of surroundings and rarely risks physical injury.</p>
            </div>
          </div>
          <div class="infocard">
            <div class="c-icon">🛑</div>
            <div class="c-text">
              <h4>Instant Resolution</h4>
              <p>Stops immediately the moment they get what they want.</p>
            </div>
          </div>
        </div>
      </div>

      <div class="takeaway-banner">
        💡 <strong>Key Fact:</strong> The thinking part of their brain is still online.
      </div>

      <div class="footer">
        <div class="author">Rabbia Ashraf | The Behavior Architect</div>
        <div class="domain">Swipe Next 👉</div>
      </div>
    </body>
    </html>`,

    // SLIDE 3: THE MELTDOWN
    `<!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800;900&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body {
          width: 1080px; height: 1350px;
          background: radial-gradient(circle at 50% 20%, #0A223D 0%, #061526 60%, #02070D 100%);
          font-family: 'Plus Jakarta Sans', sans-serif;
          color: #F8FAFC;
          padding: 80px 70px 60px 70px;
          display: flex; flex-direction: column; justify-content: space-between;
          position: relative; overflow: hidden;
        }
        .header { display: flex; align-items: center; justify-content: space-between; }
        .badge {
          background: rgba(14, 165, 233, 0.2); border: 1.5px solid rgba(56, 189, 248, 0.5);
          color: #38BDF8; font-size: 15px; font-weight: 800; letter-spacing: 2px;
          text-transform: uppercase; padding: 8px 20px; border-radius: 999px;
        }
        .slide-counter { font-size: 16px; font-weight: 700; color: #94A3B8; }
        
        .title-area { margin-top: 30px; }
        .title-area h2 { font-size: 48px; font-weight: 900; color: #FFF; margin-bottom: 12px; }
        .title-area p { font-size: 22px; color: #38BDF8; font-weight: 600; }

        .cards-list { display: flex; flex-direction: column; gap: 20px; margin-top: 36px; }
        .infocard {
          background: rgba(15, 30, 48, 0.85); border: 1px solid rgba(14, 165, 233, 0.25);
          border-radius: 22px; padding: 24px 28px;
          display: flex; align-items: center; gap: 24px;
        }
        .c-icon {
          width: 60px; height: 60px; border-radius: 18px;
          background: rgba(14, 165, 233, 0.2); border: 1px solid rgba(14, 165, 233, 0.4);
          display: flex; align-items: center; justify-content: center; font-size: 30px; flex-shrink: 0;
        }
        .c-text h4 { font-size: 22px; font-weight: 800; color: #FFFFFF; margin-bottom: 4px; }
        .c-text p { font-size: 17px; color: #CBD5E1; font-weight: 500; line-height: 1.4; }

        .takeaway-banner {
          background: rgba(14, 165, 233, 0.15); border: 1.5px dashed rgba(56, 189, 248, 0.4);
          border-radius: 20px; padding: 20px 26px; text-align: center;
          font-size: 19px; font-weight: 700; color: #BAE6FD;
        }
        .footer {
          display: flex; align-items: center; justify-content: space-between;
          padding-top: 24px; border-top: 1px solid rgba(255, 255, 255, 0.1);
        }
        .author { font-size: 16px; font-weight: 700; color: #E2E8F0; }
        .domain { font-size: 16px; font-weight: 800; color: #38BDF8; }
      </style>
    </head>
    <body>
      <div>
        <div class="header">
          <div class="badge">State 2: Neurological</div>
          <div class="slide-counter">Slide 3 / 5</div>
        </div>

        <div class="title-area">
          <h2>The Anatomy of a Meltdown</h2>
          <p>Nervous System Overload & Zero Control</p>
        </div>

        <div class="cards-list">
          <div class="infocard">
            <div class="c-icon">⚡</div>
            <div class="c-text">
              <h4>Fight or Flight Hijack</h4>
              <p>Sensory inputs (noise, lights, fatigue) flood the amygdala.</p>
            </div>
          </div>
          <div class="infocard">
            <div class="c-icon">🚫</div>
            <div class="c-text">
              <h4>Zero Audience Needed</h4>
              <p>The meltdown continues whether you are in the room or not.</p>
            </div>
          </div>
          <div class="infocard">
            <div class="c-icon">⚠️</div>
            <div class="c-text">
              <h4>Safety Blindness</h4>
              <p>High risk of head-banging or flailing without physical awareness.</p>
            </div>
          </div>
          <div class="infocard">
            <div class="c-icon">⏳</div>
            <div class="c-text">
              <h4>Cannot Stop at Will</h4>
              <p>Giving in to treats does not stop it. It requires nervous recovery.</p>
            </div>
          </div>
        </div>
      </div>

      <div class="takeaway-banner">
        🧠 <strong>Key Fact:</strong> The thinking brain is completely offline.
      </div>

      <div class="footer">
        <div class="author">Rabbia Ashraf | The Behavior Architect</div>
        <div class="domain">Swipe for Action Plan 👉</div>
      </div>
    </body>
    </html>`,

    // SLIDE 4: THE RESPONSE CHEAT SHEET
    `<!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800;900&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body {
          width: 1080px; height: 1350px;
          background: radial-gradient(circle at 50% 20%, #0F2A38 0%, #081720 60%, #030A0E 100%);
          font-family: 'Plus Jakarta Sans', sans-serif;
          color: #F8FAFC;
          padding: 80px 70px 60px 70px;
          display: flex; flex-direction: column; justify-content: space-between;
          position: relative; overflow: hidden;
        }
        .header { display: flex; align-items: center; justify-content: space-between; }
        .badge {
          background: rgba(16, 185, 129, 0.2); border: 1.5px solid rgba(52, 211, 153, 0.5);
          color: #34D399; font-size: 15px; font-weight: 800; letter-spacing: 2px;
          text-transform: uppercase; padding: 8px 20px; border-radius: 999px;
        }
        .slide-counter { font-size: 16px; font-weight: 700; color: #94A3B8; }
        
        .title-area { margin-top: 30px; }
        .title-area h2 { font-size: 48px; font-weight: 900; color: #FFF; margin-bottom: 12px; }
        .title-area p { font-size: 22px; color: #34D399; font-weight: 600; }

        .split-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-top: 36px; }
        .col-card {
          border-radius: 24px; padding: 30px 24px;
          display: flex; flex-direction: column; gap: 16px;
        }
        .col-card.c-tantrum {
          background: rgba(244, 63, 94, 0.1); border: 1.5px solid rgba(251, 113, 133, 0.35);
        }
        .col-card.c-meltdown {
          background: rgba(14, 165, 233, 0.1); border: 1.5px solid rgba(56, 189, 248, 0.35);
        }
        .col-title {
          font-size: 22px; font-weight: 800; display: flex; align-items: center; gap: 10px;
          padding-bottom: 12px; border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }
        .c-tantrum .col-title { color: #FB7185; }
        .c-meltdown .col-title { color: #38BDF8; }

        .do-item {
          display: flex; align-items: flex-start; gap: 12px; font-size: 16px;
          line-height: 1.4; color: #E2E8F0; font-weight: 500;
        }
        .do-item strong { color: #FFFFFF; font-weight: 700; }
        .do-icon { font-size: 18px; line-height: 1.3; }

        .rule-bar {
          background: rgba(16, 185, 129, 0.15); border: 1.5px solid rgba(52, 211, 153, 0.4);
          border-radius: 20px; padding: 22px 28px; text-align: center;
          font-size: 20px; font-weight: 800; color: #6EE7B7;
        }
        .footer {
          display: flex; align-items: center; justify-content: space-between;
          padding-top: 24px; border-top: 1px solid rgba(255, 255, 255, 0.1);
        }
        .author { font-size: 16px; font-weight: 700; color: #E2E8F0; }
        .domain { font-size: 16px; font-weight: 800; color: #34D399; }
      </style>
    </head>
    <body>
      <div>
        <div class="header">
          <div class="badge">Action Cheat Sheet</div>
          <div class="slide-counter">Slide 4 / 5</div>
        </div>

        <div class="title-area">
          <h2>How to Respond to Each</h2>
          <p>The Right Strategy Prevents Hours of Escalation</p>
        </div>

        <div class="split-grid">
          <!-- Tantrum Response -->
          <div class="col-card c-tantrum">
            <div class="col-title">🎯 If it's a Tantrum</div>
            <div class="do-item">
              <span class="do-icon">🛑</span>
              <div><strong>Hold the boundary:</strong> Never reward outbursts with giving in.</div>
            </div>
            <div class="do-item">
              <span class="do-icon">🤫</span>
              <div><strong>Stay boring:</strong> Remove your reaction and attention.</div>
            </div>
            <div class="do-item">
              <span class="do-icon">🤝</span>
              <div><strong>Validate feelings:</strong> "It's okay to be mad, but shoes stay on."</div>
            </div>
          </div>

          <!-- Meltdown Response -->
          <div class="col-card c-meltdown">
            <div class="col-title">⚡ If it's a Meltdown</div>
            <div class="do-item">
              <span class="do-icon">🔇</span>
              <div><strong>Cut sensory input:</strong> Dim lights, turn off TV, reduce noise.</div>
            </div>
            <div class="do-item">
              <span class="do-icon">🤐</span>
              <div><strong>Stop talking:</strong> Zero questions, zero lectures.</div>
            </div>
            <div class="do-item">
              <span class="do-icon">🛡️</span>
              <div><strong>Protect safety:</strong> Soft cushion or deep pressure hugs if welcome.</div>
            </div>
          </div>
        </div>
      </div>

      <div class="rule-bar">
        ✨ <strong>Golden Rule:</strong> Discipline during a meltdown only intensifies panic.
      </div>

      <div class="footer">
        <div class="author">Rabbia Ashraf | The Behavior Architect</div>
        <div class="domain">Final Slide 👉</div>
      </div>
    </body>
    </html>`,

    // SLIDE 5: SUMMARY & CTA
    `<!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800;900&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body {
          width: 1080px; height: 1350px;
          background: radial-gradient(circle at 50% 25%, #0B2238 0%, #061524 60%, #02070D 100%);
          font-family: 'Plus Jakarta Sans', sans-serif;
          color: #F8FAFC;
          padding: 80px 70px 60px 70px;
          display: flex; flex-direction: column; justify-content: space-between;
          position: relative; overflow: hidden; text-align: center;
        }
        .header { display: flex; align-items: center; justify-content: space-between; }
        .badge {
          background: rgba(245, 158, 11, 0.2); border: 1.5px solid rgba(245, 158, 11, 0.5);
          color: #FBBF24; font-size: 15px; font-weight: 800; letter-spacing: 2px;
          text-transform: uppercase; padding: 8px 20px; border-radius: 999px;
        }
        .slide-counter { font-size: 16px; font-weight: 700; color: #94A3B8; }

        .cta-content { margin-top: 30px; }
        .cta-icon { font-size: 64px; margin-bottom: 20px; }
        .cta-title { font-size: 46px; font-weight: 900; color: #FFF; line-height: 1.2; margin-bottom: 20px; }
        .cta-title span { color: #38BDF8; }
        
        .summary-box {
          background: rgba(255, 255, 255, 0.04); border: 1.5px solid rgba(255, 255, 255, 0.1);
          border-radius: 24px; padding: 28px 32px; text-align: left;
          max-width: 820px; margin: 0 auto 36px auto;
          display: flex; flex-direction: column; gap: 14px;
        }
        .sum-item { display: flex; align-items: center; gap: 14px; font-size: 19px; color: #E2E8F0; font-weight: 600; }
        .sum-item span { font-size: 24px; }

        .action-button-box {
          background: linear-gradient(135deg, #10B981 0%, #059669 100%);
          border-radius: 20px; padding: 22px 32px; max-width: 700px; margin: 0 auto;
          box-shadow: 0 12px 30px rgba(16, 185, 129, 0.3);
        }
        .action-button-box h3 { font-size: 22px; font-weight: 900; color: #FFFFFF; margin-bottom: 4px; }
        .action-button-box p { font-size: 15px; color: #D1FAE5; font-weight: 600; }

        .footer {
          display: flex; align-items: center; justify-content: space-between;
          padding-top: 24px; border-top: 1px solid rgba(255, 255, 255, 0.1);
        }
        .author { font-size: 16px; font-weight: 700; color: #E2E8F0; }
        .domain { font-size: 16px; font-weight: 800; color: #38BDF8; }
      </style>
    </head>
    <body>
      <div>
        <div class="header">
          <div class="badge">Save for Later</div>
          <div class="slide-counter">Slide 5 / 5</div>
        </div>

        <div class="cta-content">
          <div class="cta-icon">📌</div>
          <h2 class="cta-title">Save this guide for the <span>next tough moment</span>.</h2>

          <div class="summary-box">
            <div class="sum-item"><span>🎯</span> Tantrums need clear, boring boundaries.</div>
            <div class="sum-item"><span>⚡</span> Meltdowns need low sensory stimulation & safety.</div>
            <div class="sum-item"><span>❤️</span> Your child isn't giving you a hard time—they're having one.</div>
          </div>

          <div class="action-button-box">
            <h3>Need 1-on-1 Personalized Child Guidance?</h3>
            <p>Book a consultation or download clinical routines at rabbiapsychologist.com</p>
          </div>
        </div>
      </div>

      <div class="footer">
        <div class="author">Rabbia Ashraf | Consultant Child Psychologist</div>
        <div class="domain">rabbiapsychologist.com</div>
      </div>
    </body>
    </html>`
  ];

  const outputDir = path.resolve('social-media-automation-engine', 'assets', 'carousel_meltdown');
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
    const filename = `carousel_meltdown_slide_${i + 1}.png`;
    const outputPath = path.join(outputDir, filename);
    await page.screenshot({ path: outputPath, type: 'png' });
    
    // Also copy to artifact dir so it can be previewed/embedded
    const artifactPath = path.join(artifactDir, filename);
    fs.copyFileSync(outputPath, artifactPath);

    console.log(`Saved slide ${i + 1}: ${outputPath}`);
    await page.close();
  }

  await browser.close();
  console.log('All 5 carousel slides generated successfully!');
})();
