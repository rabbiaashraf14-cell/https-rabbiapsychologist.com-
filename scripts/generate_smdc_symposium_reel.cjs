const { chromium } = require('../social-media-automation-engine/node_modules/playwright');
const { execFileSync } = require('child_process');
const http = require('http');
const path = require('path');
const fs = require('fs');

function toBase64(filePath) {
  if (!fs.existsSync(filePath)) throw new Error(`Missing image: ${filePath}`);
  const ext = path.extname(filePath).toLowerCase() === '.png' ? 'png' : 'jpeg';
  return `data:image/${ext};base64,${fs.readFileSync(filePath).toString('base64')}`;
}

// Timeline beats (in seconds) — single source of truth for picture & sound
const TL = {
  fps: 30,
  duration: 21.0,
  s1: { enter: 0.0, badge: 0.25, exitStart: 3.85, exitEnd: 4.25 },
  s2: { enter: 3.90, card: 4.05, stat: 4.45, chip1: 5.05, chip2: 5.25, chip3: 5.45, chip4: 5.65, exitStart: 8.45, exitEnd: 8.85 },
  s3: { enter: 8.50, video: 8.65, rule1: 9.25, rule2: 9.55, rule3: 9.85, exitStart: 13.10, exitEnd: 13.50 },
  s4: { enter: 13.15, card1: 13.30, swap: 15.30, card2: 15.40, exitStart: 17.15, exitEnd: 17.55 },
  s5: { enter: 17.20, logo: 17.35, title: 17.55, sub: 17.90, cta: 18.25, holdUntil: 21.0 }
};

// Beat-locked warm ambient soundtrack + soft tactile chimes
function generateBeatLockedAudioWav(outPath, tl) {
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

  // Warm, uplifting progression synced to the 5 scenes
  const sceneChords = [
    { start: 0.0,  end: 4.2,  freqs: [174.61, 220.00, 261.63, 329.63] }, // Fmaj7 (Event Reveal)
    { start: 3.9,  end: 8.8,  freqs: [196.00, 246.94, 293.66, 392.00] }, // G6 (In the Hall)
    { start: 8.5,  end: 13.5, freqs: [220.00, 261.63, 329.63, 440.00] }, // Am7 (Digital Rules)
    { start: 13.1, end: 17.5, freqs: [174.61, 220.00, 293.66, 349.23] }, // Dm9/F (Community)
    { start: 17.2, end: 21.0, freqs: [130.81, 196.00, 261.63, 329.63] }  // Cmaj7 (Closing Hold)
  ];

  // Soft celesta/bell cues locked to TL beats
  const cues = [
    { t: tl.s1.badge, freq: 587.33, amp: 0.13 },
    { t: tl.s2.enter, freq: 659.25, amp: 0.15 },
    { t: tl.s2.chip1, freq: 523.25, amp: 0.09 },
    { t: tl.s2.chip2, freq: 587.33, amp: 0.09 },
    { t: tl.s2.chip3, freq: 659.25, amp: 0.09 },
    { t: tl.s2.chip4, freq: 783.99, amp: 0.10 },
    { t: tl.s3.enter, freq: 659.25, amp: 0.15 },
    { t: tl.s3.rule1, freq: 523.25, amp: 0.10 },
    { t: tl.s3.rule2, freq: 587.33, amp: 0.10 },
    { t: tl.s3.rule3, freq: 659.25, amp: 0.10 },
    { t: tl.s4.enter, freq: 783.99, amp: 0.15 },
    { t: tl.s4.swap,  freq: 659.25, amp: 0.12 },
    { t: tl.s5.enter, freq: 783.99, amp: 0.17 },
    { t: tl.s5.cta,   freq: 1046.50, amp: 0.13 }
  ];

  for (let i = 0; i < numSamples; i++) {
    const t = i / sampleRate;
    let masterEnv = 1.0;
    if (t < 0.35) masterEnv = t / 0.35;
    if (t > tl.duration - 1.1) masterEnv = Math.max(0, (tl.duration - t) / 1.1);

    let pad = 0;
    for (const sc of sceneChords) {
      if (t >= sc.start && t <= sc.end) {
        let env = 1.0;
        if (t - sc.start < 0.45) env = (t - sc.start) / 0.45;
        if (sc.end - t < 0.45) env = Math.min(env, (sc.end - t) / 0.45);
        for (const f of sc.freqs) {
          pad += Math.sin(2 * Math.PI * f * t) * 0.11 * env;
          pad += Math.sin(2 * Math.PI * f * 2 * t) * 0.022 * env;
          pad += Math.sin(2 * Math.PI * (f * 1.0015) * t) * 0.03 * env;
        }
      }
    }

    let bells = 0;
    for (const c of cues) {
      const dt = t - c.t;
      if (dt >= 0 && dt < 1.3) {
        const env = Math.exp(-dt * 3.6) * Math.min(1, dt / 0.012);
        bells += (Math.sin(2 * Math.PI * c.freq * dt) + 0.2 * Math.sin(4 * Math.PI * c.freq * dt)) * env * c.amp;
      }
    }

    const left = (pad + bells) * masterEnv * 0.58;
    const right = (pad + bells * 0.92) * masterEnv * 0.58;
    const lInt = Math.max(-32767, Math.min(32767, Math.floor(left * 32767)));
    const rInt = Math.max(-32767, Math.min(32767, Math.floor(right * 32767)));
    const off = 44 + i * 4;
    buffer.writeInt16LE(lInt, off);
    buffer.writeInt16LE(rInt, off + 2);
  }
  fs.writeFileSync(outPath, buffer);
}

// Start lightweight static server for pre-extracted 30fps video clip frames
function startClipServer(clipsDir) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const cleanPath = req.url.replace(/^\/+/, '').split('?')[0];
      const fullPath = path.join(clipsDir, cleanPath);
      if (fullPath.startsWith(clipsDir) && fs.existsSync(fullPath)) {
        res.writeHead(200, { 'Content-Type': 'image/jpeg' });
        fs.createReadStream(fullPath).pipe(res);
      } else {
        res.writeHead(404);
        res.end();
      }
    });
    server.listen(0, '127.0.0.1', () => {
      resolve({ server, port: server.address().port });
    });
  });
}

(async () => {
  const convId = '2970c83f-8514-4380-9711-0a2163902d1d';
  const artifactDir = `C:\\Users\\rabbi\\.gemini\\antigravity\\brain\\${convId}`;
  const uploadDir = path.join(artifactDir, '.user_uploaded');
  const clipsDir = path.join(artifactDir, 'scratch', 'reel_clips');
  const assetsDir = path.resolve('social-media-automation-engine', 'assets');
  const tempDir = path.join(artifactDir, 'scratch', 'smdc_reel_frames');
  fs.mkdirSync(tempDir, { recursive: true });

  // Load static event photos & brand assets as base64
  const imgPoster = toBase64(path.join(uploadDir, 'media_1795697932042_9fb122b1.jpg'));
  const imgEntrance = toBase64(path.join(uploadDir, 'media_1795697882705_bca826b7.jpg'));
  const imgHadith = toBase64(path.join(uploadDir, 'media_1795697878977_bbea8973.jpg'));
  const imgShield = toBase64(path.join(uploadDir, 'media_1795697878888_94c06574.jpg'));

  const logoImg = toBase64(path.join(assetsDir, 'official_logo.png'));
  const profileImg = toBase64(path.join(assetsDir, 'rabbia_ashraf_profile.png'));

  const wavPath = path.join(tempDir, 'symposium_soundtrack.wav');
  generateBeatLockedAudioWav(wavPath, TL);

  const { server, port } = await startClipServer(clipsDir);
  const clipBaseUrl = `http://127.0.0.1:${port}`;

  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1080, height: 1920 });

  const html = `<!DOCTYPE html>
  <html>
  <head>
    <meta charset="utf-8">
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;700&display=swap');
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body {
        width: 1080px;
        height: 1920px;
        background: #FAF6F0;
        font-family: 'Inter', sans-serif;
        color: #162436;
        overflow: hidden;
        position: relative;
      }

      /* Drifting Dot Grid + Navy Curtain + Vignette + Deterministic Grain */
      .bg-layer {
        position: absolute;
        inset: -80px;
        background-image: radial-gradient(rgba(22, 36, 54, 0.13) 1.5px, transparent 1.5px);
        background-size: 32px 32px;
        z-index: 1;
      }
      .navy-curtain {
        position: absolute;
        inset: 0;
        background: radial-gradient(circle at 50% 35%, #16304B 0%, #0B1B2E 100%);
        z-index: 2;
        opacity: 0;
      }
      .navy-dots {
        position: absolute;
        inset: -80px;
        background-image: radial-gradient(rgba(255, 255, 255, 0.08) 1.5px, transparent 1.5px);
        background-size: 32px 32px;
        z-index: 3;
        opacity: 0;
      }
      .grain-overlay {
        position: absolute;
        inset: 0;
        z-index: 80;
        opacity: 0.05;
        pointer-events: none;
        mix-blend-mode: overlay;
      }
      .vignette {
        position: absolute;
        inset: 0;
        box-shadow: inset 0 0 180px rgba(10, 20, 34, 0.14);
        z-index: 75;
        pointer-events: none;
      }

      /* Persistent Chrome (Balanced Safe Zone: top 96px, bottom 128px) */
      .top-hud {
        position: absolute;
        top: 96px;
        left: 60px;
        right: 60px;
        z-index: 60;
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      .progress-rail {
        width: 100%;
        height: 6px;
        background: rgba(120, 120, 120, 0.22);
        border-radius: 999px;
        overflow: hidden;
      }
      .progress-bar {
        height: 100%;
        width: 0%;
        background: linear-gradient(90deg, #E2A83E, #C2634E);
        border-radius: 999px;
      }
      .hud-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .mono-label {
        font-family: 'JetBrains Mono', monospace;
        font-size: 16px;
        font-weight: 700;
        letter-spacing: 0.2em;
        text-transform: uppercase;
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .accent-dash {
        width: 32px;
        height: 4px;
        border-radius: 999px;
        background: #E2A83E;
      }
      .chapter-dots {
        display: flex;
        gap: 8px;
      }
      .c-dot {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: rgba(120, 120, 120, 0.28);
      }
      .c-dot.active {
        background: #C2634E;
        width: 28px;
        border-radius: 999px;
      }

      /* Scenes */
      .scene {
        position: absolute;
        inset: 0;
        z-index: 20;
        opacity: 0;
        pointer-events: none;
      }
      .serif-display {
        font-family: 'Instrument Serif', serif;
        font-weight: 400;
        letter-spacing: -0.02em;
        line-height: 1.02;
      }
      .coral-italic {
        font-style: italic;
        color: #C2634E;
      }
      .gold-italic {
        font-style: italic;
        color: #E2A83E;
      }

      /* Scene 1: Poster & Event Hook */
      .s1-wrap {
        position: absolute;
        top: 205px;
        left: 60px;
        right: 60px;
        bottom: 120px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 24px;
      }
      .s1-headline {
        font-size: 110px;
        color: #162436;
      }
      .s1-sub {
        margin-top: 14px;
        font-size: 29px;
        font-weight: 500;
        color: #4A5A6E;
        line-height: 1.32;
      }
      .s1-card {
        width: 100%;
        flex: 1;
        border-radius: 36px;
        overflow: hidden;
        box-shadow: 0 36px 90px rgba(22, 36, 54, 0.16), 0 0 0 2px rgba(22, 36, 54, 0.08);
        background: #FFFFFF;
        position: relative;
      }
      .s1-card img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center top;
        transform-origin: center center;
      }
      .s1-badge {
        position: absolute;
        bottom: 26px;
        left: 26px;
        right: 26px;
        background: rgba(11, 27, 46, 0.92);
        backdrop-filter: blur(12px);
        color: #FAF6F0;
        padding: 22px 28px;
        border-radius: 22px;
        border: 1px solid rgba(226, 168, 62, 0.45);
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .s1-badge-text {
        font-size: 24px;
        font-weight: 600;
      }
      .s1-badge-tag {
        font-family: 'JetBrains Mono', monospace;
        font-size: 16px;
        color: #E2A83E;
        letter-spacing: 0.14em;
        text-transform: uppercase;
      }

      /* Scene 2: Inside the Hall (Dark Navy, Uncropped 9:16 Portrait Video + Side Panel) */
      .s2-wrap {
        position: absolute;
        top: 205px;
        left: 60px;
        right: 60px;
        bottom: 120px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 24px;
      }
      .s2-title {
        font-size: 92px;
        color: #FAF6F0;
      }
      .s2-body {
        display: flex;
        gap: 26px;
        flex: 1;
        align-items: stretch;
      }
      .s2-video-frame {
        width: 530px;
        height: 942px;
        flex-shrink: 0;
        border-radius: 32px;
        overflow: hidden;
        box-shadow: 0 30px 80px rgba(0, 0, 0, 0.48), 0 0 0 2px rgba(226, 168, 62, 0.4);
        position: relative;
        background: #08121E;
        align-self: center;
      }
      .s2-video-frame img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center center;
      }
      .s2-right {
        flex: 1;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 20px;
        padding: 12px 0;
      }
      .s2-stat-card {
        background: rgba(255, 255, 255, 0.08);
        border: 1px solid rgba(255, 255, 255, 0.18);
        border-radius: 28px;
        padding: 32px 28px;
        color: #FAF6F0;
      }
      .s2-stat-num {
        font-family: 'Instrument Serif', serif;
        font-size: 68px;
        color: #E2A83E;
        line-height: 0.98;
        margin-bottom: 16px;
      }
      .s2-stat-desc {
        font-size: 26px;
        line-height: 1.4;
        color: rgba(250, 246, 240, 0.92);
        font-weight: 500;
      }
      .pillar-row {
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      .pillar-chip {
        padding: 20px 24px;
        border-radius: 20px;
        background: rgba(194, 99, 78, 0.22);
        border: 1px solid rgba(194, 99, 78, 0.65);
        color: #FAF6F0;
        font-family: 'JetBrains Mono', monospace;
        font-size: 19px;
        font-weight: 700;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        text-align: center;
      }
      .s2-footer {
        background: rgba(226, 168, 62, 0.12);
        border: 1px solid rgba(226, 168, 62, 0.35);
        border-radius: 22px;
        padding: 22px 28px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        color: #FAF6F0;
      }
      .s2-footer-text {
        font-size: 24px;
        font-weight: 600;
      }
      .s2-footer-tag {
        font-family: 'JetBrains Mono', monospace;
        font-size: 16px;
        color: #E2A83E;
        letter-spacing: 0.12em;
        text-transform: uppercase;
      }

      /* Scene 3: Key Takeaway — Family Digital Rules (Dark Navy, Uncropped 9:16 Video + Rules) */
      .s3-wrap {
        position: absolute;
        top: 205px;
        left: 60px;
        right: 60px;
        bottom: 120px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 24px;
      }
      .s3-title {
        font-size: 92px;
        color: #FAF6F0;
      }
      .s3-body {
        display: flex;
        gap: 26px;
        flex: 1;
        align-items: stretch;
      }
      .s3-video-frame {
        width: 530px;
        height: 942px;
        flex-shrink: 0;
        border-radius: 32px;
        overflow: hidden;
        box-shadow: 0 28px 75px rgba(0, 0, 0, 0.45), 0 0 0 2px rgba(255, 255, 255, 0.18);
        background: #08121E;
        align-self: center;
      }
      .s3-video-frame img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center center;
      }
      .rule-list {
        flex: 1;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 18px;
        padding: 8px 0;
      }
      .rule-card {
        flex: 1;
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 14px;
        background: rgba(250, 246, 240, 0.97);
        color: #162436;
        padding: 26px 26px;
        border-radius: 26px;
        box-shadow: 0 14px 36px rgba(0, 0, 0, 0.24);
      }
      .rule-num {
        width: 50px;
        height: 50px;
        border-radius: 14px;
        background: #C2634E;
        color: #FAF6F0;
        font-family: 'JetBrains Mono', monospace;
        font-size: 22px;
        font-weight: 700;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      .rule-text {
        font-size: 28px;
        font-weight: 700;
        line-height: 1.25;
      }

      /* Scene 4: Heart & Community Moments (Cream) */
      .s4-wrap {
        position: absolute;
        top: 205px;
        left: 60px;
        right: 60px;
        bottom: 120px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 24px;
      }
      .s4-title {
        font-size: 92px;
        color: #162436;
      }
      .s4-stage {
        position: relative;
        width: 100%;
        flex: 1;
      }
      .s4-grid-1, .s4-grid-2 {
        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 24px;
      }
      .s4-photo-lg {
        width: 100%;
        flex: 1;
        border-radius: 32px;
        overflow: hidden;
        box-shadow: 0 24px 60px rgba(22, 36, 54, 0.14);
        border: 2px solid rgba(22, 36, 54, 0.08);
      }
      .s4-photo-lg img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center 40%;
      }
      .s4-quote-card {
        background: #162436;
        color: #FAF6F0;
        padding: 38px 40px;
        border-radius: 30px;
        border-left: 8px solid #E2A83E;
      }
      .s4-quote-text {
        font-family: 'Instrument Serif', serif;
        font-size: 46px;
        line-height: 1.2;
      }
      .s4-quote-src {
        margin-top: 14px;
        font-family: 'JetBrains Mono', monospace;
        font-size: 17px;
        color: #E2A83E;
        letter-spacing: 0.12em;
        text-transform: uppercase;
      }
      .s4-split-tall {
        display: flex;
        gap: 22px;
        flex: 1;
      }
      .s4-split {
        display: flex;
        gap: 22px;
        height: 460px;
      }
      .s4-split-card {
        flex: 1;
        border-radius: 30px;
        overflow: hidden;
        box-shadow: 0 20px 50px rgba(22, 36, 54, 0.14);
      }
      .s4-split-card img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      /* Scene 5: Hero Closing Hold (Navy) */
      .s5-wrap {
        position: absolute;
        top: 205px;
        left: 60px;
        right: 60px;
        bottom: 120px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: space-between;
        text-align: center;
        gap: 24px;
      }
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        gap: 36px;
      }
      .s5-card {
        width: 100%;
        background: rgba(255, 255, 255, 0.06);
        border: 1px solid rgba(226, 168, 62, 0.35);
        border-radius: 44px;
        padding: 72px 54px;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 32px;
        box-shadow: 0 40px 100px rgba(0, 0, 0, 0.45);
      }
      .s5-avatar-row {
        display: flex;
        align-items: center;
        gap: 24px;
      }
      .s5-avatar {
        width: 124px;
        height: 124px;
        border-radius: 50%;
        object-fit: cover;
        border: 3px solid #E2A83E;
      }
      .s5-logo-pill {
        background: #FAF6F0;
        padding: 18px 28px;
        border-radius: 22px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .s5-logo-pill img {
        height: 68px;
        width: auto;
      }
      .s5-title {
        font-size: 98px;
        color: #FAF6F0;
      }
      .s5-sub {
        font-size: 30px;
        color: rgba(250, 246, 240, 0.85);
        line-height: 1.4;
        max-width: 780px;
      }
      .s5-cta {
        margin-top: 8px;
        background: linear-gradient(135deg, #E2A83E, #C2634E);
        color: #FAF6F0;
        padding: 26px 52px;
        border-radius: 999px;
        font-family: 'JetBrains Mono', monospace;
        font-size: 26px;
        font-weight: 700;
        letter-spacing: 0.08em;
        box-shadow: 0 18px 44px rgba(194, 99, 78, 0.45);
      }
    </style>
  </head>
  <body>
    <div class="bg-layer" id="bgDots"></div>
    <div class="navy-curtain" id="navyCurtain"></div>
    <div class="navy-dots" id="navyDots"></div>
    <div class="vignette"></div>
    <canvas class="grain-overlay" id="grainCanvas" width="540" height="960"></canvas>

    <!-- Persistent Top HUD -->
    <div class="top-hud">
      <div class="progress-rail"><div class="progress-bar" id="progressBar"></div></div>
      <div class="hud-row">
        <div class="mono-label" id="hudLabel">
          <div class="accent-dash"></div>
          <span id="hudText">NOV 25, 2026 · LAHORE</span>
        </div>
        <div class="chapter-dots">
          <div class="c-dot active" id="dot0"></div>
          <div class="c-dot" id="dot1"></div>
          <div class="c-dot" id="dot2"></div>
          <div class="c-dot" id="dot3"></div>
          <div class="c-dot" id="dot4"></div>
        </div>
      </div>
    </div>

    <!-- SCENE 1: Poster & Event Hook -->
    <div class="scene" id="scene1">
      <div class="s1-wrap">
        <div>
          <div class="serif-display s1-headline">Every Child <span class="coral-italic">Matters.</span></div>
          <div class="s1-sub">Symposium on Rights, Protection &amp; Prevention · SMDC Lahore</div>
        </div>
        <div class="s1-card">
          <img id="s1Img" src="${imgPoster}" />
          <div class="s1-badge" id="s1Badge">
            <div class="s1-badge-text">Dept. of Pediatrics &amp; Neonatology</div>
            <div class="s1-badge-tag">25 NOV 2026</div>
          </div>
        </div>
      </div>
    </div>

    <!-- SCENE 2: Inside the Hall + Insights -->
    <div class="scene" id="scene2">
      <div class="s2-wrap">
        <div class="serif-display s2-title" id="s2Title">Inside the <span class="gold-italic">Symposium</span></div>
        <div class="s2-body">
          <div class="s2-video-frame" id="s2VideoFrame">
            <img id="s2VideoImg" src="${clipBaseUrl}/hall/f_0001.jpg" />
          </div>
          <div class="s2-right">
            <div class="s2-stat-card" id="s2Stat">
              <div class="s2-stat-num">74% of Ages 12–17</div>
              <div class="s2-stat-desc">in Pakistan are online (UNICEF 2026) — protection must reach both physical &amp; digital spaces.</div>
            </div>
            <div class="pillar-row">
              <div class="pillar-chip" id="chip0">Child Rights</div>
              <div class="pillar-chip" id="chip1">Protection</div>
              <div class="pillar-chip" id="chip2">Welfare</div>
              <div class="pillar-chip" id="chip3">Prevention</div>
            </div>
          </div>
        </div>
        <div class="s2-footer">
          <div class="s2-footer-text">Sharif Medical &amp; Dental College · Lahore</div>
          <div class="s2-footer-tag">CONFERENCE HALL</div>
        </div>
      </div>
    </div>

    <!-- SCENE 3: Speaker & Family Digital Rules -->
    <div class="scene" id="scene3">
      <div class="s3-wrap">
        <div class="serif-display s3-title" id="s3Title">Healthy <span class="gold-italic">Boundaries</span></div>
        <div class="s3-body">
          <div class="s3-video-frame" id="s3VideoFrame">
            <img id="s3VideoImg" src="${clipBaseUrl}/podium/f_0001.jpg" />
          </div>
          <div class="rule-list">
            <div class="rule-card" id="rule0">
              <div class="rule-num">01</div>
              <div class="rule-text">Screen time is a privilege, not a right</div>
            </div>
            <div class="rule-card" id="rule1">
              <div class="rule-num">02</div>
              <div class="rule-text">No phones during family meals</div>
            </div>
            <div class="rule-card" id="rule2">
              <div class="rule-num">03</div>
              <div class="rule-text">One-hour screen curfew before bed</div>
            </div>
          </div>
        </div>
        <div class="s2-footer">
          <div class="s2-footer-text">Family Digital Rules · Parenting in the AI Era</div>
          <div class="s2-footer-tag">KEY TAKEAWAY</div>
        </div>
      </div>
    </div>

    <!-- SCENE 4: Community, Hadith & Mascot Moments -->
    <div class="scene" id="scene4">
      <div class="s4-wrap">
        <div class="serif-display s4-title" id="s4Title">Standing Together for <span class="coral-italic">Children</span></div>
        <div class="s4-stage">
          <!-- Sub-beat 4A: Hadith + Baby Mascot -->
          <div class="s4-grid-1" id="s4Part1">
            <div class="s4-split-tall">
              <div class="s4-split-card"><img src="${imgHadith}" /></div>
              <div class="s4-split-card"><img id="s4MascotImg" src="${clipBaseUrl}/mascot/f_0001.jpg" /></div>
            </div>
            <div class="s4-quote-card">
              <div class="s4-quote-text">“He is not of us who does not have mercy on our young children, nor honor our elderly.”</div>
              <div class="s4-quote-src">At-Tirmidhi &amp; Ahmad · Featured at SMDC</div>
            </div>
          </div>
          <!-- Sub-beat 4B: Shield & Entrance Photo -->
          <div class="s4-grid-2" id="s4Part2" style="opacity:0;">
            <div class="s4-photo-lg"><img src="${imgEntrance}" /></div>
            <div class="s4-split">
              <div class="s4-split-card"><img src="${imgShield}" /></div>
              <div class="s4-split-card" style="background:#162436;color:#FAF6F0;padding:38px;display:flex;flex-direction:column;justify-content:center;gap:16px;">
                <div style="font-family:'JetBrains Mono',monospace;font-size:16px;color:#E2A83E;letter-spacing:0.15em;">GRATITUDE</div>
                <div class="serif-display" style="font-size:50px;line-height:1.1;">Honoring every advocate in the room.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- SCENE 5: Brand Closing Hold -->
    <div class="scene" id="scene5">
      <div class="s5-wrap">
        <div style="flex:1;display:flex;align-items:center;width:100%;">
          <div class="s5-card" id="s5Card" style="width:100%;padding:86px 56px;gap:38px;">
            <div class="s5-avatar-row" id="s5Logo">
              <img class="s5-avatar" src="${profileImg}" style="width:140px;height:140px;" />
              <div class="s5-logo-pill" style="padding:20px 32px;"><img src="${logoImg}" style="height:76px;" /></div>
            </div>
            <div class="serif-display s5-title" id="s5Title" style="font-size:108px;">Protecting Childhood, <span class="gold-italic">Together.</span></div>
            <div class="s5-sub" id="s5Sub" style="font-size:32px;">Rabbia Ashraf · Child &amp; Adolescent Psychologist<br/>Parenting · Child Protection · Evidence-Based Care</div>
            <div class="s5-cta" id="s5Cta" style="font-size:28px;padding:28px 58px;">rabbiapsychologist.com</div>
          </div>
        </div>
        <div class="s2-footer" style="width:100%;">
          <div class="s2-footer-text">Every Child Matters Symposium · SMDC Lahore</div>
          <div class="s2-footer-tag">25 NOV 2026</div>
        </div>
      </div>
    </div>

    <script>
      const TL = ${JSON.stringify(TL)};
      const CLIP_BASE = ${JSON.stringify(clipBaseUrl)};

      function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
      function cubicBezier(p1x, p1y, p2x, p2y) {
        return function(t) {
          if (t <= 0) return 0;
          if (t >= 1) return 1;
          let u = t;
          for (let i = 0; i < 6; i++) {
            const x = 3*(1-u)*(1-u)*u*p1x + 3*(1-u)*u*u*p2x + u*u*u - t;
            const dx = 3*(1-u)*(1-u)*p1x + 6*(1-u)*u*(p2x-p1x) + 3*u*u*(1-p2x);
            if (Math.abs(dx) < 1e-6) break;
            u -= x / dx;
          }
          u = clamp(u, 0, 1);
          return 3*(1-u)*(1-u)*u*p1y + 3*(1-u)*u*u*p2y + u*u*u;
        };
      }
      const easeOut = cubicBezier(0.16, 1, 0.3, 1);
      const easeIn = cubicBezier(0.6, 0, 0.9, 0.35);
      const easeInOut = cubicBezier(0.65, 0, 0.35, 1);

      function prog(t, t0, t1, easeFn) {
        return easeFn(clamp((t - t0) / Math.max(0.0001, t1 - t0), 0, 1));
      }

      function sp(t, startSec, cfg) {
        const dt = t - startSec;
        if (dt <= 0) return 0;
        const { damping = 14, stiffness = 140, mass = 0.8 } = cfg;
        const w0 = Math.sqrt(stiffness / mass);
        const zeta = damping / (2 * Math.sqrt(stiffness * mass));
        if (zeta < 1) {
          const wd = w0 * Math.sqrt(1 - zeta * zeta);
          return 1 - Math.exp(-zeta * w0 * dt) * (Math.cos(wd * dt) + (zeta * w0 / wd) * Math.sin(wd * dt));
        }
        return 1 - Math.exp(-w0 * dt) * (1 + w0 * dt);
      }

      // Deterministic film grain reseeded on twos
      const grainCanvas = document.getElementById('grainCanvas');
      const gCtx = grainCanvas.getContext('2d');
      function drawGrain(seed) {
        const imgData = gCtx.createImageData(540, 960);
        let s = (seed * 9301 + 49297) % 233280;
        for (let i = 0; i < imgData.data.length; i += 4) {
          s = (s * 9301 + 49297) % 233280;
          const v = (s / 233280) * 255;
          imgData.data[i] = v;
          imgData.data[i+1] = v;
          imgData.data[i+2] = v;
          imgData.data[i+3] = 255;
        }
        gCtx.putImageData(imgData, 0, 0);
      }

      function setClipFrame(imgEl, folder, localSec, maxFrames) {
        const idx = clamp(Math.floor(localSec * 30) + 1, 1, maxFrames);
        const target = CLIP_BASE + '/' + folder + '/f_' + String(idx).padStart(4, '0') + '.jpg';
        if (imgEl.dataset.cur !== target) {
          imgEl.dataset.cur = target;
          imgEl.src = target;
          return imgEl.decode().catch(() => {});
        }
        return Promise.resolve();
      }

      window.renderFrame = async function(frameIdx) {
        const t = frameIdx / TL.fps;
        if (frameIdx % 2 === 0) drawGrain(Math.floor(frameIdx / 2));

        // Drifting dot grid
        const dx = (t * 8) % 32;
        const dy = (t * 6) % 32;
        document.getElementById('bgDots').style.transform = 'translate(' + dx.toFixed(2) + 'px,' + dy.toFixed(2) + 'px)';
        document.getElementById('navyDots').style.transform = 'translate(' + dx.toFixed(2) + 'px,' + dy.toFixed(2) + 'px)';

        // Navy curtain: active in Scene 2+3 (3.9..13.5) and Scene 5 (17.2..21.0)
        const navIn1 = prog(t, 3.85, 4.30, easeInOut);
        const navOut1 = prog(t, 13.10, 13.55, easeInOut);
        const navIn2 = prog(t, 17.15, 17.60, easeInOut);
        const navyAlpha = clamp(navIn1 * (1 - navOut1) + navIn2, 0, 1);
        document.getElementById('navyCurtain').style.opacity = navyAlpha.toFixed(3);
        document.getElementById('navyDots').style.opacity = (navyAlpha * 0.9).toFixed(3);

        // HUD progress & theme
        document.getElementById('progressBar').style.width = ((t / TL.duration) * 100).toFixed(2) + '%';
        const hudLabel = document.getElementById('hudLabel');
        hudLabel.style.color = navyAlpha > 0.5 ? '#FAF6F0' : '#162436';

        let activeScene = 0;
        let hudText = 'NOV 25, 2026 · LAHORE';
        if (t >= TL.s5.enter) { activeScene = 4; hudText = 'RABBIA ASHRAF · PSYCHOLOGIST'; }
        else if (t >= TL.s4.enter) { activeScene = 3; hudText = 'COMMUNITY · GRATITUDE'; }
        else if (t >= TL.s3.enter) { activeScene = 2; hudText = 'KEY TAKEAWAY · DIGITAL SAFETY'; }
        else if (t >= TL.s2.enter) { activeScene = 1; hudText = 'IN THE CONFERENCE HALL'; }
        document.getElementById('hudText').textContent = hudText;
        for (let i = 0; i < 5; i++) {
          document.getElementById('dot' + i).className = 'c-dot' + (i === activeScene ? ' active' : '');
        }

        // --- SCENE 1 (visible from frame 0!) ---
        const s1El = document.getElementById('scene1');
        if (t <= TL.s1.exitEnd) {
          const ex = prog(t, TL.s1.exitStart, TL.s1.exitEnd, easeIn);
          s1El.style.opacity = (1 - ex).toFixed(3);
          s1El.style.transform = 'translateY(' + (-ex * 55).toFixed(1) + 'px)';
          const z1 = 1.0 + 0.045 * clamp(t / 4.2, 0, 1);
          document.getElementById('s1Img').style.transform = 'scale(' + z1.toFixed(4) + ')';
          const bSp = sp(t, TL.s1.badge, { damping: 14, stiffness: 150, mass: 0.8 });
          document.getElementById('s1Badge').style.opacity = clamp(bSp, 0, 1).toFixed(3);
          document.getElementById('s1Badge').style.transform = 'translateY(' + ((1 - bSp) * 28).toFixed(1) + 'px)';
        } else {
          s1El.style.opacity = '0';
        }

        // --- SCENE 2 ---
        const s2El = document.getElementById('scene2');
        if (t >= TL.s2.enter && t <= TL.s2.exitEnd) {
          const ent = prog(t, TL.s2.enter, TL.s2.enter + 0.4, easeOut);
          const ex = prog(t, TL.s2.exitStart, TL.s2.exitEnd, easeIn);
          s2El.style.opacity = (ent * (1 - ex)).toFixed(3);
          s2El.style.transform = 'translateY(' + (-ex * 50).toFixed(1) + 'px)';

          const vSp = sp(t, TL.s2.card, { damping: 15, stiffness: 150, mass: 0.85 });
          document.getElementById('s2VideoFrame').style.transform = 'scale(' + (0.94 + 0.06 * vSp).toFixed(4) + ')';
          await setClipFrame(document.getElementById('s2VideoImg'), 'hall', t - TL.s2.enter, 144);

          const stSp = sp(t, TL.s2.stat, { damping: 15, stiffness: 145, mass: 0.8 });
          document.getElementById('s2Stat').style.opacity = clamp(stSp, 0, 1).toFixed(3);
          document.getElementById('s2Stat').style.transform = 'translateY(' + ((1 - stSp) * 32).toFixed(1) + 'px)';

          [TL.s2.chip1, TL.s2.chip2, TL.s2.chip3, TL.s2.chip4].forEach((ct, i) => {
            const cp = sp(t, ct, { damping: 11, stiffness: 210, mass: 0.7 });
            const el = document.getElementById('chip' + i);
            el.style.opacity = clamp(cp, 0, 1).toFixed(3);
            el.style.transform = 'scale(' + (0.85 + 0.15 * cp).toFixed(4) + ')';
          });
        } else {
          s2El.style.opacity = '0';
        }

        // --- SCENE 3 ---
        const s3El = document.getElementById('scene3');
        if (t >= TL.s3.enter && t <= TL.s3.exitEnd) {
          const ent = prog(t, TL.s3.enter, TL.s3.enter + 0.4, easeOut);
          const ex = prog(t, TL.s3.exitStart, TL.s3.exitEnd, easeIn);
          s3El.style.opacity = (ent * (1 - ex)).toFixed(3);
          s3El.style.transform = 'translateY(' + (-ex * 50).toFixed(1) + 'px)';

          const vSp = sp(t, TL.s3.video, { damping: 15, stiffness: 150, mass: 0.85 });
          document.getElementById('s3VideoFrame').style.transform = 'scale(' + (0.94 + 0.06 * vSp).toFixed(4) + ')';
          await setClipFrame(document.getElementById('s3VideoImg'), 'podium', t - TL.s3.enter, 135);

          [TL.s3.rule1, TL.s3.rule2, TL.s3.rule3].forEach((rt, i) => {
            const rp = sp(t, rt, { damping: 12, stiffness: 190, mass: 0.75 });
            const el = document.getElementById('rule' + i);
            el.style.opacity = clamp(rp, 0, 1).toFixed(3);
            el.style.transform = 'translateX(' + ((1 - rp) * 48).toFixed(1) + 'px)';
          });
        } else {
          s3El.style.opacity = '0';
        }

        // --- SCENE 4 ---
        const s4El = document.getElementById('scene4');
        if (t >= TL.s4.enter && t <= TL.s4.exitEnd) {
          const ent = prog(t, TL.s4.enter, TL.s4.enter + 0.4, easeOut);
          const ex = prog(t, TL.s4.exitStart, TL.s4.exitEnd, easeIn);
          s4El.style.opacity = (ent * (1 - ex)).toFixed(3);
          s4El.style.transform = 'translateY(' + (-ex * 50).toFixed(1) + 'px)';

          const sw = prog(t, TL.s4.swap - 0.15, TL.s4.swap + 0.30, easeInOut);
          document.getElementById('s4Part1').style.opacity = (1 - sw).toFixed(3);
          document.getElementById('s4Part2').style.opacity = sw.toFixed(3);

          if (t < TL.s4.swap + 0.3) {
            await setClipFrame(document.getElementById('s4MascotImg'), 'mascot', t - TL.s4.enter, 120);
          }
        } else {
          s4El.style.opacity = '0';
        }

        // --- SCENE 5 (HERO CLOSING HOLD) ---
        const s5El = document.getElementById('scene5');
        if (t >= TL.s5.enter) {
          const ent = prog(t, TL.s5.enter, TL.s5.enter + 0.45, easeOut);
          s5El.style.opacity = ent.toFixed(3);

          const cSp = sp(t, TL.s5.enter + 0.05, { damping: 16, stiffness: 155, mass: 0.85 });
          document.getElementById('s5Card').style.transform = 'translateY(' + ((1 - cSp) * 48).toFixed(1) + 'px) scale(' + (0.95 + 0.05 * cSp).toFixed(4) + ')';

          const ctaSp = sp(t, TL.s5.cta, { damping: 9, stiffness: 200, mass: 0.75 });
          document.getElementById('s5Cta').style.opacity = clamp(ctaSp, 0, 1).toFixed(3);
          document.getElementById('s5Cta').style.transform = 'scale(' + (0.88 + 0.12 * ctaSp).toFixed(4) + ')';
        } else {
          s5El.style.opacity = '0';
        }
      };
    </script>
  </body>
  </html>`;

  await page.setContent(html, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);

  const totalFrames = Math.round(TL.fps * TL.duration);
  console.log(`Rendering ${totalFrames} frames (1080x1920 @ ${TL.fps}fps)...`);
  for (let f = 0; f < totalFrames; f++) {
    await page.evaluate((idx) => window.renderFrame(idx), f);
    const fp = path.join(tempDir, `frame_${String(f).padStart(4, '0')}.jpg`);
    await page.screenshot({ path: fp, type: 'jpeg', quality: 93 });
    if (f % 90 === 0) console.log(`Rendered frame ${f}/${totalFrames}`);
  }

  // Save 5 keyframe checks for visual inspection
  const checks = [
    { idx: 15,  name: 'smdc_check_s1.jpg' },
    { idx: 185, name: 'smdc_check_s2.jpg' },
    { idx: 325, name: 'smdc_check_s3.jpg' },
    { idx: 485, name: 'smdc_check_s4.jpg' },
    { idx: 585, name: 'smdc_check_s5.jpg' }
  ];
  for (const c of checks) {
    fs.copyFileSync(
      path.join(tempDir, `frame_${String(c.idx).padStart(4, '0')}.jpg`),
      path.join(artifactDir, 'scratch', c.name)
    );
  }

  await browser.close();
  server.close();

  const ffmpegPath = require('../social-media-automation-engine/node_modules/ffmpeg-static');
  const outMp4 = path.join(assetsDir, 'Every_Child_Matters_Symposium_Reel.mp4');
  const artifactMp4 = path.join(artifactDir, 'Every_Child_Matters_Symposium_Reel.mp4');

  console.log('Compiling H.264 MP4 with beat-locked AAC audio...');
  execFileSync(ffmpegPath, [
    '-y',
    '-framerate', String(TL.fps),
    '-i', path.join(tempDir, 'frame_%04d.jpg'),
    '-i', wavPath,
    '-c:v', 'libx264',
    '-pix_fmt', 'yuv420p',
    '-profile:v', 'high',
    '-level', '4.1',
    '-crf', '17',
    '-preset', 'medium',
    '-c:a', 'aac',
    '-b:a', '192k',
    '-shortest',
    '-movflags', '+faststart',
    outMp4
  ], { stdio: 'inherit' });

  fs.copyFileSync(outMp4, artifactMp4);
  console.log(`SUCCESS! Saved MP4 to: ${outMp4}`);
  console.log(`Copied MP4 to artifact dir: ${artifactMp4}`);

  fs.rmSync(tempDir, { recursive: true, force: true });
})();
