const { chromium } = require('../social-media-automation-engine/node_modules/playwright');
const { execFileSync } = require('child_process');
const path = require('path');
const fs = require('fs');

function toBase64(filePath) {
  if (!fs.existsSync(filePath)) throw new Error(`Missing image: ${filePath}`);
  const ext = path.extname(filePath).toLowerCase() === '.png' ? 'png' : 'jpeg';
  return `data:image/${ext};base64,${fs.readFileSync(filePath).toString('base64')}`;
}

// 7-scene timeline for the 21s Reel (3.0s per beat)
const TL = {
  fps: 30,
  duration: 21.0,
  scenes: [
    { start: 0.0,  end: 3.15 },
    { start: 2.95, end: 6.15 },
    { start: 5.95, end: 9.15 },
    { start: 8.95, end: 12.15 },
    { start: 11.95, end: 15.15 },
    { start: 14.95, end: 18.15 },
    { start: 17.95, end: 21.0 }
  ]
};

function generateCalmReflectiveWav(outPath, tl) {
  const sampleRate = 44100;
  const numChannels = 2;
  const numSamples = Math.floor(sampleRate * tl.duration);
  const buffer = Buffer.alloc(44 + numSamples * numChannels * 2);

  buffer.write('RIFF', 0);
  buffer.writeUInt32LE(36 + numSamples * numChannels * 2, 4);
  buffer.write('WAVE', 8);
  buffer.write('fmt ', 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20);
  buffer.writeUInt16LE(numChannels, 22);
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(sampleRate * numChannels * 2, 28);
  buffer.writeUInt16LE(numChannels * 2, 32);
  buffer.writeUInt16LE(16, 34);
  buffer.write('data', 36);
  buffer.writeUInt32LE(numSamples * numChannels * 2, 40);

  const chords = [
    { start: 0.0,  end: 6.1,  freqs: [146.83, 220.00, 261.63, 329.63] }, // Dm9
    { start: 5.9,  end: 12.1, freqs: [174.61, 220.00, 261.63, 329.63] }, // Fmaj7
    { start: 11.9, end: 18.1, freqs: [164.81, 196.00, 246.94, 293.66] }, // Em7
    { start: 17.9, end: 21.0, freqs: [130.81, 196.00, 261.63, 329.63] }  // Cmaj7
  ];

  const cues = [
    { t: 0.2,  freq: 523.25, amp: 0.14 },
    { t: 3.0,  freq: 587.33, amp: 0.13 },
    { t: 6.0,  freq: 659.25, amp: 0.13 },
    { t: 9.0,  freq: 587.33, amp: 0.12 },
    { t: 12.0, freq: 659.25, amp: 0.13 },
    { t: 15.0, freq: 783.99, amp: 0.15 },
    { t: 18.0, freq: 1046.50, amp: 0.14 }
  ];

  for (let i = 0; i < numSamples; i++) {
    const t = i / sampleRate;
    let masterEnv = 1.0;
    if (t < 0.35) masterEnv = t / 0.35;
    if (t > tl.duration - 1.1) masterEnv = Math.max(0, (tl.duration - t) / 1.1);

    let pad = 0;
    for (const c of chords) {
      if (t >= c.start && t <= c.end) {
        let env = 1.0;
        if (t - c.start < 0.5) env = (t - c.start) / 0.5;
        if (c.end - t < 0.5) env = Math.min(env, (c.end - t) / 0.5);
        for (const f of c.freqs) {
          pad += Math.sin(2 * Math.PI * f * t) * 0.10 * env;
          pad += Math.sin(2 * Math.PI * (f * 1.0015) * t) * 0.03 * env;
        }
      }
    }

    let bells = 0;
    for (const q of cues) {
      const dt = t - q.t;
      if (dt >= 0 && dt < 1.4) {
        const env = Math.exp(-dt * 3.4) * Math.min(1, dt / 0.012);
        bells += (Math.sin(2 * Math.PI * q.freq * dt) + 0.2 * Math.sin(4 * Math.PI * q.freq * dt)) * env * q.amp;
      }
    }

    const mixL = (pad + bells) * masterEnv * 0.62;
    const mixR = (pad + bells * 0.9) * masterEnv * 0.62;
    const lInt = Math.max(-32767, Math.min(32767, Math.floor(mixL * 32767)));
    const rInt = Math.max(-32767, Math.min(32767, Math.floor(mixR * 32767)));
    const off = 44 + i * 4;
    buffer.writeInt16LE(lInt, off);
    buffer.writeInt16LE(rInt, off + 2);
  }
  fs.writeFileSync(outPath, buffer);
}

function buildHtml(logoImg, mode, width, height) {
  const isReel = mode === 'reel';
  const padTop = isReel ? '170px' : '64px';
  const padBot = isReel ? '150px' : '64px';
  const h1Size = isReel ? '96px' : '82px';
  const yearSize = isReel ? '185px' : '156px';

  return `<!DOCTYPE html>
  <html>
  <head>
    <meta charset="utf-8">
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Plus+Jakarta+Sans:wght@500;600;700;800&family=JetBrains+Mono:wght@500;700&display=swap');
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body {
        width: ${width}px;
        height: ${height}px;
        font-family: 'Plus Jakarta Sans', sans-serif;
        overflow: hidden;
        position: relative;
        background: #0B1B2E;
      }
      .slide {
        position: absolute;
        inset: 0;
        padding: ${padTop} 68px ${padBot} 68px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        opacity: 0;
      }
      .theme-dark {
        background: radial-gradient(circle at 55% 42%, #15314F 0%, #0A1828 100%);
        color: #FAF6F0;
      }
      .theme-cream {
        background: radial-gradient(circle at 50% 45%, #FAF6F0 0%, #EFE6D5 100%);
        color: #0E2238;
      }
      .header-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .brand-pill {
        background: rgba(250, 246, 240, 0.96);
        padding: 10px 18px;
        border-radius: 16px;
        display: inline-flex;
        align-items: center;
      }
      .brand-pill img { height: 46px; width: auto; }
      .slide-num-pill {
        background: rgba(0, 0, 0, 0.35);
        color: #FAF6F0;
        padding: 8px 18px;
        border-radius: 999px;
        font-family: 'JetBrains Mono', monospace;
        font-size: 20px;
        font-weight: 700;
      }
      .eyebrow {
        font-family: 'JetBrains Mono', monospace;
        font-size: 20px;
        font-weight: 700;
        letter-spacing: 0.22em;
        text-transform: uppercase;
        color: #D4AF37;
      }
      .eyebrow-dark { color: #9A7B2C; }
      .h1 {
        font-size: ${h1Size};
        font-weight: 800;
        line-height: 1.03;
        letter-spacing: -0.025em;
      }
      .serif-italic {
        font-family: 'Instrument Serif', serif;
        font-style: italic;
        font-weight: 400;
        font-size: 46px;
        line-height: 1.24;
      }
      .gold { color: #DFB856; }
      .footer-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-family: 'JetBrains Mono', monospace;
        font-size: 20px;
        opacity: 0.78;
      }
      .progress-track {
        width: 72%;
        height: 6px;
        border-radius: 999px;
        background: rgba(255,255,255,0.16);
        overflow: hidden;
        margin-top: 14px;
      }
      .progress-fill {
        height: 100%;
        background: #DFB856;
        border-radius: 999px;
      }
      .pill-row { display: flex; flex-wrap: wrap; gap: 14px; }
      .pill-solid {
        padding: 14px 26px;
        border-radius: 999px;
        font-size: 22px;
        font-weight: 700;
      }
      .pill-cream { background: #FAF6F0; color: #0E2238; }
      .pill-navy { background: #0E2238; color: #FAF6F0; }
      .pill-outline {
        padding: 14px 26px;
        border-radius: 999px;
        font-size: 22px;
        font-weight: 600;
        border: 1.5px solid rgba(250,246,240,0.45);
        color: #FAF6F0;
      }
      .strike-box {
        background: rgba(0, 0, 0, 0.22);
        border: 1px solid rgba(255,255,255,0.12);
        border-radius: 26px;
        padding: 36px 38px;
        display: flex;
        flex-direction: column;
        gap: 22px;
      }
      .strike-text {
        font-size: 36px;
        font-weight: 700;
        color: rgba(250, 246, 240, 0.45);
        text-decoration: line-through;
        text-decoration-thickness: 3px;
      }
      .cta-btn {
        align-self: flex-start;
        background: #DFB856;
        color: #0B1B2E;
        padding: 22px 48px;
        border-radius: 999px;
        font-size: 30px;
        font-weight: 800;
        box-shadow: 0 16px 40px rgba(223, 184, 86, 0.35);
      }
      .two-cards { display: flex; gap: 20px; }
      .cream-card {
        flex: 1;
        background: #FAF6F0;
        color: #0E2238;
        border-radius: 24px;
        padding: 30px 26px;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .cream-card-title { font-size: 28px; font-weight: 800; line-height: 1.2; }
      .cream-card-sub { font-size: 20px; font-weight: 500; opacity: 0.78; line-height: 1.35; }
    </style>
  </head>
  <body>

    <!-- SLIDE 1: Hook -->
    <div class="slide theme-dark" id="s1">
      <div class="header-row">
        <div class="brand-pill"><img src="${logoImg}"/></div>
        <div class="slide-num-pill">1/7</div>
      </div>
      <div style="position:relative;display:flex;flex-direction:column;gap:22px;">
        <svg style="position:absolute;right:-60px;top:-40px;opacity:0.18;pointer-events:none;" width="520" height="520" viewBox="0 0 520 520">
          <circle cx="260" cy="260" r="240" fill="none" stroke="#FAF6F0" stroke-width="2" stroke-dasharray="6 8"/>
          <circle cx="260" cy="260" r="165" fill="none" stroke="#FAF6F0" stroke-width="1.5" stroke-dasharray="4 6"/>
        </svg>
        <div class="eyebrow">THE NEW YEAR STARTS NOW</div>
        <div class="h1">Don't wait for<br/>January.</div>
        <div style="font-size:${yearSize};font-weight:800;line-height:0.95;color:#DFB856;letter-spacing:-0.03em;">2027</div>
        <div class="serif-italic">Enter the year as a calmer, more<br/>connected parent.</div>
        <div>
          <div class="eyebrow" style="font-size:17px;color:rgba(250,246,240,0.75);">UPDATING YOUR APPROACH</div>
          <div class="progress-track"><div class="progress-fill" id="p1" style="width:76%;"></div></div>
        </div>
      </div>
      <div class="footer-row">
        <span>rabbiapsychologist.com</span>
        <span style="color:#DFB856;">01 / 07 &rarr;</span>
      </div>
    </div>

    <!-- SLIDE 2: The Repeat Loop -->
    <div class="slide theme-dark" id="s2">
      <div class="header-row">
        <div class="brand-pill"><img src="${logoImg}"/></div>
        <div class="slide-num-pill">2/7</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:26px;">
        <div class="h1">Every January,<br/>the same promise.</div>
        <div style="display:flex;justify-content:center;padding:12px 0;">
          <svg width="430" height="430" viewBox="0 0 430 430">
            <circle cx="215" cy="215" r="195" fill="none" stroke="rgba(250,246,240,0.22)" stroke-width="2"/>
            <circle cx="215" cy="215" r="145" fill="none" stroke="rgba(250,246,240,0.22)" stroke-width="1.5" stroke-dasharray="5 6"/>
            <text x="215" y="55" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="18" fill="rgba(250,246,240,0.7)" letter-spacing="4">JANUARY</text>
            <text x="215" y="165" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="16" fill="#DFB856" letter-spacing="3">ON REPEAT</text>
            <text x="215" y="218" text-anchor="middle" font-family="Instrument Serif, serif" font-style="italic" font-size="38" fill="#FAF6F0">same triggers</text>
            <text x="215" y="264" text-anchor="middle" font-family="Instrument Serif, serif" font-style="italic" font-size="38" fill="#FAF6F0">same reactions</text>
            <text x="215" y="388" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="18" fill="rgba(250,246,240,0.7)" letter-spacing="4">DECEMBER</text>
            <circle id="orbDot" cx="378" cy="110" r="15" fill="#DFB856"/>
          </svg>
        </div>
        <div class="serif-italic">By February, the same stress is running<br/>the same home patterns.</div>
      </div>
      <div class="footer-row">
        <span>rabbiapsychologist.com</span>
        <span style="color:#DFB856;">02 / 07</span>
      </div>
    </div>

    <!-- SLIDE 3: Calendar vs Thinking (Cream) -->
    <div class="slide theme-cream" id="s3">
      <div class="header-row">
        <div class="brand-pill" style="background:rgba(14,34,56,0.06);"><img src="${logoImg}"/></div>
        <div class="slide-num-pill">3/7</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:34px;">
        <div class="h1">The calendar<br/>changes by itself.</div>
        <div style="display:flex;align-items:center;gap:34px;">
          <div style="width:270px;height:270px;border-radius:36px;background:#0E2238;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 24px 55px rgba(14,34,56,0.2);">
            <div style="font-family:'JetBrains Mono',monospace;font-size:20px;color:rgba(250,246,240,0.75);letter-spacing:0.2em;">JAN 2027</div>
            <div style="font-size:122px;font-weight:800;color:#DFB856;line-height:1;">01</div>
          </div>
          <div style="flex:1;display:flex;flex-direction:column;gap:14px;">
            <div class="eyebrow eyebrow-dark" style="font-size:18px;">YOUR STRATEGY</div>
            <svg width="460" height="140" viewBox="0 0 460 140">
              <circle cx="16" cy="110" r="9" fill="#0E2238"/>
              <path d="M16,110 L210,110 C275,110 290,32 345,32 L445,32" fill="none" stroke="#0E2238" stroke-width="5" stroke-linecap="round"/>
            </svg>
            <div style="font-size:23px;font-weight:600;opacity:0.85;">Stays the same until you understand what drives behavior.</div>
          </div>
        </div>
        <div class="serif-italic">Your home changes when you understand your<br/>child's brain and anchor it in evidence.</div>
      </div>
      <div class="footer-row" style="color:#0E2238;">
        <span>rabbiapsychologist.com</span>
        <span>03 / 07</span>
      </div>
    </div>

    <!-- SLIDE 4: Service 1 — Parent Guidance (Dark) -->
    <div class="slide theme-dark" id="s4">
      <div class="header-row">
        <div class="brand-pill"><img src="${logoImg}"/></div>
        <div class="slide-num-pill">4/7</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:28px;">
        <div class="eyebrow">START THE UPDATE</div>
        <div class="h1">Behavior &amp;<br/>Parent Guidance</div>
        <div class="serif-italic">Evidence-based strategies for ADHD, meltdowns &amp; calm homes.</div>
        <div class="strike-box">
          <div class="strike-text">Shouting just to be heard</div>
          <div class="strike-text">Exhausting homework battles</div>
          <div class="progress-track" style="width:100%;margin-top:6px;"><div class="progress-fill" style="width:45%;"></div></div>
        </div>
        <div class="pill-row">
          <div class="pill-solid pill-cream">1-on-1 Online</div>
          <div class="pill-solid pill-cream">Custom Home Plans</div>
          <div class="pill-outline">Global Telehealth</div>
        </div>
      </div>
      <div class="footer-row">
        <span>rabbiapsychologist.com</span>
        <span style="color:#DFB856;">04 / 07</span>
      </div>
    </div>

    <!-- SLIDE 5: Service 2 — Child Assessment (Cream) -->
    <div class="slide theme-cream" id="s5">
      <div class="header-row">
        <div class="brand-pill" style="background:rgba(14,34,56,0.06);"><img src="${logoImg}"/></div>
        <div class="slide-num-pill">5/7</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:26px;">
        <div class="eyebrow eyebrow-dark">UNDERSTAND THEIR MIND</div>
        <div class="h1">Child ADHD &amp;<br/>Autism Clarity</div>
        <div class="serif-italic">Living Well with a Restless, Busy Mind</div>
        <div style="height:175px;border-radius:26px;background:#0E2238;position:relative;overflow:hidden;">
          <svg width="944" height="175" viewBox="0 0 944 175">
            <circle cx="130" cy="115" r="11" fill="#DFB856"/>
            <circle cx="240" cy="58" r="13" fill="#FAF6F0"/>
            <circle cx="420" cy="42" r="10" fill="#FAF6F0" opacity="0.8"/>
            <circle cx="570" cy="95" r="12" fill="#DFB856"/>
            <circle cx="710" cy="60" r="11" fill="#FAF6F0"/>
            <circle cx="835" cy="128" r="13" fill="#DFB856"/>
          </svg>
        </div>
        <div style="font-size:30px;font-weight:700;line-height:1.35;">Plans left unfinished. Focus that slips away.<br/>Understand it through clinical psychology &amp; compassion.</div>
        <div class="pill-row">
          <div class="pill-solid pill-navy">ADOS-2 &amp; ADHD</div>
          <div class="pill-solid pill-navy">School &amp; IEP Support</div>
        </div>
      </div>
      <div class="footer-row" style="color:#0E2238;">
        <span>rabbiapsychologist.com</span>
        <span>05 / 07</span>
      </div>
    </div>

    <!-- SLIDE 6: Heart & Faith Anchor (Dark) -->
    <div class="slide theme-dark" id="s6">
      <div class="header-row">
        <div class="brand-pill"><img src="${logoImg}"/></div>
        <div class="slide-num-pill">6/7</div>
      </div>
      <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;position:relative;padding:60px 20px;gap:28px;">
        <svg style="position:absolute;inset:0;margin:auto;opacity:0.22;" width="680" height="680" viewBox="0 0 680 680">
          <circle cx="340" cy="340" r="320" fill="none" stroke="#FAF6F0" stroke-width="1.5"/>
          <circle cx="340" cy="340" r="240" fill="rgba(223,184,86,0.08)"/>
        </svg>
        <div style="font-size:48px;color:#DFB856;font-weight:700;direction:rtl;">إِنَّ اللَّهَ لَا يُغَيِّرُ مَا بِقَوْمٍ حَتَّىٰ يُغَيِّرُوا مَا بِأَنفُسِهِمْ</div>
        <div class="serif-italic" style="font-size:52px;max-width:780px;">Allah does not change the condition of a people until they change what is within themselves.</div>
        <div class="eyebrow" style="font-size:20px;">QUR'AN 13:11</div>
      </div>
      <div class="footer-row">
        <span>rabbiapsychologist.com</span>
        <span style="color:#DFB856;">06 / 07</span>
      </div>
    </div>

    <!-- SLIDE 7: Closing CTA (Dark with 2027 Watermark) -->
    <div class="slide theme-dark" id="s7">
      <div class="header-row">
        <div class="brand-pill"><img src="${logoImg}"/></div>
        <div class="slide-num-pill">7/7</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:26px;position:relative;">
        <div style="position:absolute;right:-30px;bottom:-40px;font-size:320px;font-weight:800;color:rgba(255,255,255,0.04);line-height:0.85;pointer-events:none;">2027</div>
        <div class="h1" style="font-size:108px;">Start now.</div>
        <div class="serif-italic gold" style="font-size:52px;">Enter 2027 already changed.</div>
        <div class="two-cards">
          <div class="cream-card">
            <div class="cream-card-title">Parent Behavior Coaching</div>
            <div class="cream-card-sub">1-on-1 calm routines &amp; hyperactivity support</div>
          </div>
          <div class="cream-card">
            <div class="cream-card-title">ADHD &amp; Child Assessment</div>
            <div class="cream-card-sub">Gold-standard evaluation &amp; school roadmap</div>
          </div>
        </div>
        <div class="cta-btn">Book today</div>
        <div style="font-size:26px;font-weight:700;line-height:1.5;">
          www.rabbiapsychologist.com<br/>
          <span style="opacity:0.85;font-weight:600;">psychologistrabbia@gmail.com</span>
        </div>
      </div>
      <div class="footer-row">
        <span>Save this post and share it with a parent who needs it.</span>
        <span style="color:#DFB856;">07 / 07</span>
      </div>
    </div>

    <script>
      const TL = ${JSON.stringify(TL)};
      function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
      function prog(t, t0, t1) { return clamp((t - t0) / Math.max(0.001, t1 - t0), 0, 1); }

      window.showSingleSlide = function(idx) {
        for (let i = 1; i <= 7; i++) {
          document.getElementById('s' + i).style.opacity = (i === idx) ? '1' : '0';
        }
      };

      window.renderFrame = function(frameIdx) {
        const t = frameIdx / TL.fps;
        for (let i = 0; i < 7; i++) {
          const sc = TL.scenes[i];
          const el = document.getElementById('s' + (i + 1));
          if (t >= sc.start && t <= sc.end) {
            const ent = i === 0 ? 1 : prog(t, sc.start, sc.start + 0.35);
            const ex = i === 6 ? 0 : prog(t, sc.end - 0.30, sc.end);
            el.style.opacity = (ent * (1 - ex)).toFixed(3);
            if (i === 1) {
              const ang = (t - sc.start) * 1.1;
              document.getElementById('orbDot').setAttribute('cx', (215 + Math.cos(ang) * 195).toFixed(1));
              document.getElementById('orbDot').setAttribute('cy', (215 + Math.sin(ang) * 195).toFixed(1));
            }
          } else {
            el.style.opacity = '0';
          }
        }
      };
    </script>
  </body>
  </html>`;
}

(async () => {
  const convId = '2970c83f-8514-4380-9711-0a2163902d1d';
  const artifactDir = `C:\\Users\\rabbi\\.gemini\\antigravity\\brain\\${convId}`;
  const assetsDir = path.resolve('social-media-automation-engine', 'assets');
  const carouselDir = path.join(assetsDir, 'new_year_2027_carousel');
  const tempDir = path.join(artifactDir, 'scratch', 'new_year_2027_frames');
  fs.mkdirSync(carouselDir, { recursive: true });
  fs.mkdirSync(tempDir, { recursive: true });

  const logoImg = toBase64(path.join(assetsDir, 'official_logo.png'));
  const browser = await chromium.launch({ channel: 'chrome', headless: true });

  // 1. Render 7 Instagram Carousel Slides (1080x1350)
  const pageC = await browser.newPage();
  await pageC.setViewportSize({ width: 1080, height: 1350 });
  await pageC.setContent(buildHtml(logoImg, 'carousel', 1080, 1350), { waitUntil: 'networkidle' });
  await pageC.evaluate(() => document.fonts.ready);
  for (let i = 1; i <= 7; i++) {
    await pageC.evaluate((idx) => window.showSingleSlide(idx), i);
    const outPng = path.join(carouselDir, `slide_${i}.png`);
    await pageC.screenshot({ path: outPng });
    fs.copyFileSync(outPng, path.join(artifactDir, 'scratch', `ny2027_slide_${i}.png`));
  }
  await pageC.close();
  console.log('Rendered 7 carousel slides (1080x1350)!');

  // 2. Render 21s Reel MP4 (1080x1920 @ 30fps)
  const wavPath = path.join(tempDir, 'ny2027_calm.wav');
  generateCalmReflectiveWav(wavPath, TL);

  const pageR = await browser.newPage();
  await pageR.setViewportSize({ width: 1080, height: 1920 });
  await pageR.setContent(buildHtml(logoImg, 'reel', 1080, 1920), { waitUntil: 'networkidle' });
  await pageR.evaluate(() => document.fonts.ready);

  const totalFrames = Math.round(TL.fps * TL.duration);
  console.log(`Rendering ${totalFrames} reel frames (1080x1920 @ 30fps)...`);
  for (let f = 0; f < totalFrames; f++) {
    await pageR.evaluate((idx) => window.renderFrame(idx), f);
    await pageR.screenshot({ path: path.join(tempDir, `frame_${String(f).padStart(4, '0')}.jpg`), type: 'jpeg', quality: 92 });
    if (f % 120 === 0) console.log(`Rendered frame ${f}/${totalFrames}`);
  }
  await pageR.close();
  await browser.close();

  const ffmpeg = require('../social-media-automation-engine/node_modules/ffmpeg-static');
  const outMp4 = path.join(assetsDir, 'New_Year_2027_Mindset_Reel.mp4');
  const webMp4 = path.join(assetsDir, 'New_Year_2027_Mindset_Reel_web.mp4');
  const artMp4 = path.join(artifactDir, 'New_Year_2027_Mindset_Reel.mp4');

  execFileSync(ffmpeg, [
    '-y', '-framerate', String(TL.fps),
    '-i', path.join(tempDir, 'frame_%04d.jpg'), '-i', wavPath,
    '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-preset', 'medium',
    '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', outMp4
  ], { stdio: 'inherit' });

  execFileSync(ffmpeg, [
    '-y', '-i', outMp4,
    '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '24', '-preset', 'fast',
    '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', webMp4
  ], { stdio: 'inherit' });

  fs.copyFileSync(outMp4, artMp4);
  fs.rmSync(tempDir, { recursive: true, force: true });
  console.log('SUCCESS! Rendered 7-slide carousel + 21s Reel MP4.');
})();
