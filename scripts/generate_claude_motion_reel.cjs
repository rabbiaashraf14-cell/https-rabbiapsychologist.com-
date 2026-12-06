const { chromium } = require('../social-media-automation-engine/node_modules/playwright');
const { execFileSync } = require('child_process');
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
  duration: 15.0,
  s1: { enter: 0.0, text: 0.05, card: 0.15, chip: 0.55, exitStart: 2.95, exitEnd: 3.35 },
  s2: { enter: 3.00, card: 3.10, title: 3.35, insight: 3.85, exitStart: 6.75, exitEnd: 7.15 },
  s3: { enter: 6.80, title: 6.95, panel: 7.15, note1: 7.75, note2: 8.05, note3: 8.35, exitStart: 11.15, exitEnd: 11.55 },
  s4: { enter: 11.20, rule: 11.35, title: 11.45, sub: 11.80, cta: 12.15, holdUntil: 15.0 }
};

// Beat-locked calm soundtrack + subtle soft transition chimes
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

  // Warm ambient chords synced to scenes
  const sceneChords = [
    { start: 0.0, end: 3.3, freqs: [174.61, 220.00, 261.63, 329.63] },  // Fmaj7 (Hook)
    { start: 3.0, end: 7.1, freqs: [196.00, 246.94, 293.66, 392.00] },  // G6 (Speaker)
    { start: 6.8, end: 11.5, freqs: [220.00, 261.63, 329.63, 440.00] }, // Am7 (Discussion)
    { start: 11.2, end: 15.0, freqs: [130.81, 196.00, 261.63, 329.63] } // Cmaj7 (Closing)
  ];

  // Tactile soft bell cues locked to TL beats
  const cues = [
    { t: tl.s1.chip, freq: 587.33, amp: 0.14 },
    { t: tl.s2.enter, freq: 659.25, amp: 0.16 },
    { t: tl.s2.insight, freq: 783.99, amp: 0.12 },
    { t: tl.s3.enter, freq: 659.25, amp: 0.16 },
    { t: tl.s3.note1, freq: 523.25, amp: 0.10 },
    { t: tl.s3.note2, freq: 587.33, amp: 0.10 },
    { t: tl.s3.note3, freq: 659.25, amp: 0.10 },
    { t: tl.s4.enter, freq: 783.99, amp: 0.18 },
    { t: tl.s4.cta, freq: 1046.50, amp: 0.12 }
  ];

  for (let i = 0; i < numSamples; i++) {
    const t = i / sampleRate;
    let masterEnv = 1.0;
    if (t < 0.35) masterEnv = t / 0.35;
    if (t > tl.duration - 1.0) masterEnv = Math.max(0, (tl.duration - t) / 1.0);

    let pad = 0;
    for (const sc of sceneChords) {
      if (t >= sc.start && t <= sc.end) {
        let env = 1.0;
        if (t - sc.start < 0.45) env = (t - sc.start) / 0.45;
        if (sc.end - t < 0.45) env = Math.min(env, (sc.end - t) / 0.45);
        for (const f of sc.freqs) {
          pad += Math.sin(2 * Math.PI * f * t) * 0.12 * env;
          pad += Math.sin(2 * Math.PI * f * 2 * t) * 0.025 * env;
        }
      }
    }

    let bells = 0;
    for (const c of cues) {
      const dt = t - c.t;
      if (dt >= 0 && dt < 1.2) {
        const env = Math.exp(-dt * 3.8) * Math.min(1, dt / 0.012);
        bells += (Math.sin(2 * Math.PI * c.freq * dt) + 0.2 * Math.sin(4 * Math.PI * c.freq * dt)) * env * c.amp;
      }
    }

    const left = (pad + bells) * masterEnv * 0.55;
    const right = (pad + bells * 0.9) * masterEnv * 0.55;
    const lInt = Math.max(-32767, Math.min(32767, Math.floor(left * 32767)));
    const rInt = Math.max(-32767, Math.min(32767, Math.floor(right * 32767)));
    const off = 44 + i * 4;
    buffer.writeInt16LE(lInt, off);
    buffer.writeInt16LE(rInt, off + 2);
  }

  fs.writeFileSync(outPath, buffer);
}

(async () => {
  const artifactDir = 'C:\\Users\\rabbi\\.gemini\\antigravity\\brain\\016cc8b1-9141-4d0c-abcd-a4da2fd98e31';
  const assetsDir = path.resolve('social-media-automation-engine', 'assets');
  const zipDir = path.join(assetsDir, 'decoding_distraction_zip');
  const tempDir = path.join(assetsDir, 'claude_motion_frames_temp');
  fs.mkdirSync(tempDir, { recursive: true });

  const imgHook = toBase64(path.join(zipDir, '01_Hook.jpg'));
  const imgRabbia = toBase64(path.join(zipDir, '02_Rabbia_Ashraf.jpg'));
  const imgDiscussion = toBase64(path.join(zipDir, '03_Discussion.jpg'));
  const imgClosing = toBase64(path.join(zipDir, '04_Closing.jpg'));
  const logoImg = toBase64(path.join(assetsDir, 'official_logo.png'));

  const wavPath = path.join(tempDir, 'motion_soundtrack.wav');
  generateBeatLockedAudioWav(wavPath, TL);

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

      /* Drifting Dot Grid + Soft Vignette + Deterministic Grain */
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
        opacity: 0.055;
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

      /* Persistent Chrome (Safe Zone: top 110px, bottom 225px) */
      .top-hud {
        position: absolute;
        top: 108px;
        left: 64px;
        right: 64px;
        z-index: 60;
        display: flex;
        flex-direction: column;
        gap: 16px;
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
        border-radius: 999px;
        background: rgba(150, 150, 150, 0.35);
      }

      /* Persistent Brand Dock at Bottom Safe Area */
      .brand-dock {
        position: absolute;
        bottom: 215px;
        left: 64px;
        right: 64px;
        z-index: 60;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 12px 24px 12px 14px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.92);
        border: 1.5px solid rgba(22, 36, 54, 0.12);
        box-shadow: 0 12px 30px rgba(0, 0, 0, 0.12);
      }
      .bd-left { display: flex; align-items: center; gap: 14px; }
      .bd-logo { width: 44px; height: 44px; border-radius: 50%; object-fit: cover; }
      .bd-name { font-size: 18px; font-weight: 800; color: #162436; }
      .bd-sub { font-size: 14px; font-weight: 600; color: #52647A; }
      .bd-tag {
        font-family: 'JetBrains Mono', monospace;
        font-size: 14px;
        font-weight: 700;
        color: #C2634E;
        background: #FDF2EE;
        padding: 8px 16px;
        border-radius: 999px;
      }

      /* Scenes */
      .scene {
        position: absolute;
        top: 215px;
        bottom: 315px;
        left: 64px;
        right: 64px;
        z-index: 20;
        display: flex;
        flex-direction: column;
        justify-content: center;
        pointer-events: none;
      }

      /* Masked word reveal utility */
      .mask-line { overflow: hidden; display: block; }
      .mask-word { display: inline-block; will-change: transform, opacity; }
      .serif-hero {
        font-family: 'Instrument Serif', serif;
        font-size: 108px;
        line-height: 1.02;
        letter-spacing: -0.02em;
        font-weight: 400;
      }
      .serif-hero em {
        font-style: italic;
        color: #C2634E;
      }
      .serif-hero em.gold {
        color: #F0B84D;
      }

      /* Scene 1 */
      .s1-card {
        width: 100%;
        height: 760px;
        border-radius: 34px;
        overflow: hidden;
        background: #FFFFFF;
        border: 2px solid #E3D9CA;
        box-shadow: 0 28px 65px rgba(22, 36, 54, 0.14);
        margin-top: 32px;
        position: relative;
      }
      .s1-card img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center 60%;
      }
      .s1-chip {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        background: #162436;
        color: #FAF6F0;
        font-size: 20px;
        font-weight: 700;
        padding: 14px 28px;
        border-radius: 999px;
        margin-top: 28px;
        align-self: flex-start;
        box-shadow: 0 12px 26px rgba(22, 36, 54, 0.2);
      }

      /* Scene 2 */
      .s2-card {
        width: 100%;
        height: 820px;
        border-radius: 36px;
        overflow: hidden;
        border: 2.5px solid rgba(255, 255, 255, 0.18);
        box-shadow: 0 30px 70px rgba(0, 0, 0, 0.45);
        background: #112438;
        position: relative;
      }
      .s2-card img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center 32%;
      }
      .s2-title {
        font-family: 'Instrument Serif', serif;
        font-size: 92px;
        line-height: 1.02;
        color: #FFFFFF;
        margin-top: 28px;
      }
      .s2-role {
        font-size: 28px;
        font-weight: 700;
        color: #F0B84D;
        margin-top: 8px;
      }
      .s2-insight {
        margin-top: 22px;
        background: rgba(255, 255, 255, 0.1);
        border: 1.5px solid rgba(255, 255, 255, 0.18);
        border-left: 7px solid #F0B84D;
        border-radius: 22px;
        padding: 22px 26px;
        color: #F4F7FA;
        font-size: 24px;
        line-height: 1.4;
        font-weight: 500;
      }

      /* Scene 3 */
      .s3-title {
        font-family: 'Instrument Serif', serif;
        font-size: 76px;
        line-height: 1.02;
        color: #FFFFFF;
      }
      .s3-sub {
        font-size: 25px;
        font-weight: 700;
        color: #F0B84D;
        margin-top: 6px;
      }
      .s3-panel {
        width: 100%;
        height: 620px;
        border-radius: 32px;
        overflow: hidden;
        border: 2px solid rgba(255, 255, 255, 0.18);
        margin-top: 18px;
        box-shadow: 0 24px 55px rgba(0, 0, 0, 0.4);
      }
      .s3-panel img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center 63%;
      }
      .notes-stack {
        display: flex;
        flex-direction: column;
        gap: 14px;
        margin-top: 22px;
      }
      .note-pill {
        background: rgba(255, 255, 255, 0.1);
        border: 1.5px solid rgba(255, 255, 255, 0.16);
        border-radius: 20px;
        padding: 18px 22px;
        display: flex;
        align-items: center;
        gap: 16px;
        color: #FFFFFF;
        font-size: 22px;
        font-weight: 600;
      }
      .np-badge {
        font-size: 26px;
        flex-shrink: 0;
      }
      .np-accent { color: #F0B84D; font-weight: 800; }

      /* Scene 4 */
      .s4-card {
        width: 100%;
        height: 820px;
        border-radius: 36px;
        overflow: hidden;
        background: #FAF6F0;
        border: 2px solid #E3D9CA;
        box-shadow: 0 26px 60px rgba(22, 36, 54, 0.14);
        position: relative;
      }
      .s4-card img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center 42%;
      }
      .s4-cta-box {
        margin-top: 28px;
        background: #162436;
        color: #FAF6F0;
        border-radius: 26px;
        padding: 28px 32px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        box-shadow: 0 18px 40px rgba(22, 36, 54, 0.22);
      }
      .s4-cta-left h4 { font-size: 25px; font-weight: 800; color: #FFFFFF; }
      .s4-cta-left p { font-size: 19px; color: #C5D2DF; margin-top: 4px; }
      .s4-cta-btn {
        background: #E2A83E;
        color: #162436;
        font-size: 20px;
        font-weight: 800;
        padding: 14px 26px;
        border-radius: 999px;
      }
    </style>
  </head>
  <body>
    <div id="bgLayer" class="bg-layer"></div>
    <div id="navyCurtain" class="navy-curtain"></div>
    <div id="navyDots" class="navy-dots"></div>
    <div class="vignette"></div>
    <svg class="grain-overlay" width="1080" height="1920">
      <filter id="grainFilter"><feTurbulence id="turb" type="fractalNoise" baseFrequency="0.75" numOctaves="2" seed="1" /></filter>
      <rect width="100%" height="100%" filter="url(#grainFilter)" />
    </svg>

    <!-- Persistent HUD -->
    <div class="top-hud">
      <div class="progress-rail"><div id="progBar" class="progress-bar"></div></div>
      <div class="hud-row">
        <div id="hudLabel" class="mono-label"><span class="accent-dash"></span><span id="hudText">DECODING DISTRACTION</span></div>
        <div class="chapter-dots">
          <div id="cd0" class="c-dot"></div>
          <div id="cd1" class="c-dot"></div>
          <div id="cd2" class="c-dot"></div>
          <div id="cd3" class="c-dot"></div>
        </div>
      </div>
    </div>

    <!-- SCENE 1: HOOK -->
    <div id="scene1" class="scene">
      <h1 class="serif-hero">
        <span class="mask-line"><span id="s1w1" class="mask-word">Why is it</span></span>
        <span class="mask-line"><span id="s1w2" class="mask-word"><em>so hard</em> to</span></span>
        <span class="mask-line"><span id="s1w3" class="mask-word">focus?</span></span>
      </h1>
      <div id="s1Card" class="s1-card">
        <img id="s1Img" src="${imgHook}" alt="Decoding Distraction Hook" />
      </div>
      <div id="s1Chip" class="s1-chip">🏛️ UMT Happiness Center Webinar Recap</div>
    </div>

    <!-- SCENE 2: RABBIA ASHRAF -->
    <div id="scene2" class="scene">
      <div id="s2Card" class="s2-card">
        <img id="s2Img" src="${imgRabbia}" alt="Rabbia Ashraf Clinical Psychologist" />
      </div>
      <div id="s2TitleWrap">
        <h2 class="s2-title">Rabbia Ashraf</h2>
        <div class="s2-role">Clinical Psychologist & ADHD Specialist</div>
      </div>
      <div id="s2Insight" class="s2-insight">
        💡 Adolescent ADHD isn’t laziness—it’s <strong>executive dysregulation</strong> impacting focus, time blindness & emotional control.
      </div>
    </div>

    <!-- SCENE 3: DISCUSSION & CLINICAL NOTES -->
    <div id="scene3" class="scene">
      <div id="s3TitleWrap">
        <h2 class="s3-title">Inattention &<br><em class="gold">Impulsivity</em></h2>
        <div class="s3-sub">in adolescents & university students</div>
      </div>
      <div id="s3Panel" class="s3-panel">
        <img id="s3Img" src="${imgDiscussion}" alt="UMT Panel Discussion" />
      </div>
      <div class="notes-stack">
        <div id="n1" class="note-pill"><span class="np-badge">🧠</span><div><span class="np-accent">Silent Masking:</span> Anxiety & late-night cramming hide burnout</div></div>
        <div id="n2" class="note-pill"><span class="np-badge">⏱️</span><div><span class="np-accent">Externalize Time:</span> Visual checkpoints beat willpower</div></div>
        <div id="n3" class="note-pill"><span class="np-badge">🤝</span><div><span class="np-accent">Early Support:</span> Compassion replaces chronic shame</div></div>
      </div>
    </div>

    <!-- SCENE 4: CLOSING & HOLD -->
    <div id="scene4" class="scene">
      <div id="s4Card" class="s4-card">
        <img id="s4Img" src="${imgClosing}" alt="Thank you UMT Happiness Center" />
      </div>
      <div id="s4Cta" class="s4-cta-box">
        <div class="s4-cta-left">
          <h4>Adolescent ADHD Assessment</h4>
          <p>1-on-1 Clinical Consultations</p>
        </div>
        <div class="s4-cta-btn">rabbiapsychologist.com</div>
      </div>
    </div>

    <!-- Persistent Brand Dock -->
    <div class="brand-dock">
      <div class="bd-left">
        <img class="bd-logo" src="${logoImg}" alt="Logo" />
        <div>
          <div class="bd-name">Rabbia Ashraf • The Behavior Architect</div>
          <div class="bd-sub">UMT SPP Happiness Center • 13 Nov 2026</div>
        </div>
      </div>
      <div class="bd-tag">@child_psychologist_rabbia</div>
    </div>

    <script>
      const TL = ${JSON.stringify(TL)};

      // Cubic bezier evaluator (Newton-Raphson)
      function cubicBezier(p1x, p1y, p2x, p2y) {
        return function(x) {
          if (x <= 0) return 0;
          if (x >= 1) return 1;
          let t = x;
          for (let i = 0; i < 6; i++) {
            const xEst = 3*(1-t)*(1-t)*t*p1x + 3*(1-t)*t*t*p2x + t*t*t;
            const dx = 3*(1-t)*(1-t)*p1x + 6*(1-t)*t*(p2x-p1x) + 3*t*t*(1-p2x);
            if (Math.abs(dx) < 1e-5) break;
            t = Math.max(0, Math.min(1, t - (xEst - x) / dx));
          }
          return 3*(1-t)*(1-t)*t*p1y + 3*(1-t)*t*t*p2y + t*t*t;
        };
      }

      const easeOut = cubicBezier(0.16, 1, 0.3, 1);
      const easeIn = cubicBezier(0.6, 0, 0.9, 0.35);
      const easeInOut = cubicBezier(0.65, 0, 0.35, 1);

      function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }
      function prog(t, t0, t1, fn) { return fn(clamp((t - t0) / (t1 - t0), 0, 1)); }

      // Deterministic spring solver (analytical underdamped spring)
      function sp(t, startSec, cfg) {
        if (t <= startSec) return 0;
        const dt = t - startSec;
        const m = cfg.mass || 0.8;
        const k = cfg.stiffness || 140;
        const c = cfg.damping || 14;
        const w0 = Math.sqrt(k / m);
        const zeta = c / (2 * Math.sqrt(k * m));
        if (zeta < 1) {
          const wd = w0 * Math.sqrt(1 - zeta * zeta);
          const A = 1;
          const B = (zeta * w0) / wd;
          const val = 1 - Math.exp(-zeta * w0 * dt) * (A * Math.cos(wd * dt) + B * Math.sin(wd * dt));
          return clamp(val, 0, 1.25);
        } else {
          const val = 1 - Math.exp(-w0 * dt) * (1 + w0 * dt);
          return clamp(val, 0, 1);
        }
      }

      window.renderFrame = function(frameIdx) {
        const t = frameIdx / TL.fps;
        document.getElementById('progBar').style.width = ((t / TL.duration) * 100).toFixed(2) + '%';

        // Linear drift on dot grids + grain reseeded on twos
        const driftX = (t * 6) % 32;
        const driftY = (t * 4) % 32;
        document.getElementById('bgLayer').style.transform = 'translate(' + driftX.toFixed(2) + 'px,' + driftY.toFixed(2) + 'px)';
        document.getElementById('navyDots').style.transform = 'translate(' + driftX.toFixed(2) + 'px,' + driftY.toFixed(2) + 'px)';
        document.getElementById('turb').setAttribute('seed', String(Math.floor(frameIdx / 2) + 1));

        // Navy curtain active across Scene 2 & Scene 3
        const navyIn = prog(t, TL.s2.enter, TL.s2.enter + 0.35, easeInOut);
        const navyOut = 1 - prog(t, TL.s4.enter, TL.s4.enter + 0.35, easeInOut);
        const navyOp = clamp(Math.min(navyIn, navyOut), 0, 1);
        document.getElementById('navyCurtain').style.opacity = navyOp.toFixed(3);
        document.getElementById('navyDots').style.opacity = navyOp.toFixed(3);

        // HUD text color adaptation
        const isDark = navyOp > 0.5;
        document.getElementById('hudLabel').style.color = isDark ? '#F4F7FA' : '#162436';

        // Chapter label & active dot
        let activeCh = 0;
        let chTitle = 'DECODING DISTRACTION';
        if (t >= TL.s4.enter + 0.1) { activeCh = 3; chTitle = '13 NOVEMBER 2026'; }
        else if (t >= TL.s3.enter + 0.1) { activeCh = 2; chTitle = 'WHAT WE DISCUSSED'; }
        else if (t >= TL.s2.enter + 0.1) { activeCh = 1; chTitle = 'WEBINAR PANELIST'; }
        document.getElementById('hudText').textContent = chTitle;
        [0,1,2,3].forEach(i => {
          const d = document.getElementById('cd' + i);
          d.style.width = i === activeCh ? '28px' : '10px';
          d.style.background = i === activeCh ? '#E2A83E' : (isDark ? 'rgba(255,255,255,0.28)' : 'rgba(22,36,54,0.2)');
        });

        // --- SCENE 1 ---
        const s1El = document.getElementById('scene1');
        if (t <= TL.s1.exitEnd) {
          const ex = prog(t, TL.s1.exitStart, TL.s1.exitEnd, easeIn);
          s1El.style.opacity = (1 - ex).toFixed(3);
          s1El.style.transform = 'translateY(' + (-ex * 55).toFixed(1) + 'px)';

          // Masked stagger words (0.09s apart)
          ['s1w1', 's1w2', 's1w3'].forEach((id, i) => {
            const p = prog(t, TL.s1.text + i * 0.09, TL.s1.text + i * 0.09 + 0.55, easeOut);
            const el = document.getElementById(id);
            el.style.opacity = p.toFixed(3);
            el.style.transform = 'translateY(' + ((1 - p) * 110).toFixed(1) + '%) rotate(' + ((1 - p) * 2.2).toFixed(2) + 'deg)';
          });

          const cSp = sp(t, TL.s1.card, { damping: 17, stiffness: 155, mass: 0.85 });
          document.getElementById('s1Card').style.opacity = clamp(cSp, 0, 1).toFixed(3);
          document.getElementById('s1Card').style.transform = 'translateY(' + ((1 - cSp) * 60).toFixed(1) + 'px) scale(' + (0.94 + 0.06 * cSp).toFixed(4) + ')';
          const zoom1 = 1.0 + 0.03 * clamp(t / 3.0, 0, 1);
          document.getElementById('s1Img').style.transform = 'scale(' + zoom1.toFixed(4) + ')';

          const chSp = sp(t, TL.s1.chip, { damping: 10, stiffness: 215, mass: 0.7 });
          document.getElementById('s1Chip').style.opacity = clamp(chSp, 0, 1).toFixed(3);
          document.getElementById('s1Chip').style.transform = 'scale(' + (0.8 + 0.2 * chSp).toFixed(4) + ')';
        } else {
          s1El.style.opacity = '0';
        }

        // --- SCENE 2 ---
        const s2El = document.getElementById('scene2');
        if (t >= TL.s2.enter && t <= TL.s2.exitEnd) {
          const ex = prog(t, TL.s2.exitStart, TL.s2.exitEnd, easeIn);
          const ent = prog(t, TL.s2.enter, TL.s2.enter + 0.4, easeOut);
          s2El.style.opacity = (ent * (1 - ex)).toFixed(3);
          s2El.style.transform = 'translateY(' + (-ex * 55).toFixed(1) + 'px)';

          const cSp = sp(t, TL.s2.card, { damping: 16, stiffness: 150, mass: 0.85 });
          document.getElementById('s2Card').style.transform = 'translateY(' + ((1 - cSp) * 70).toFixed(1) + 'px) scale(' + (0.95 + 0.05 * cSp).toFixed(4) + ')';
          const zoom2 = 1.0 + 0.035 * clamp((t - TL.s2.enter) / 4.0, 0, 1);
          document.getElementById('s2Img').style.transform = 'scale(' + zoom2.toFixed(4) + ')';

          const tw = prog(t, TL.s2.title, TL.s2.title + 0.6, easeOut);
          document.getElementById('s2TitleWrap').style.opacity = tw.toFixed(3);
          document.getElementById('s2TitleWrap').style.transform = 'translateY(' + ((1 - tw) * 35).toFixed(1) + 'px)';

          const ins = sp(t, TL.s2.insight, { damping: 14, stiffness: 145, mass: 0.8 });
          document.getElementById('s2Insight').style.opacity = clamp(ins, 0, 1).toFixed(3);
          document.getElementById('s2Insight').style.transform = 'translateY(' + ((1 - ins) * 40).toFixed(1) + 'px)';
        } else {
          s2El.style.opacity = '0';
        }

        // --- SCENE 3 ---
        const s3El = document.getElementById('scene3');
        if (t >= TL.s3.enter && t <= TL.s3.exitEnd) {
          const ex = prog(t, TL.s3.exitStart, TL.s3.exitEnd, easeIn);
          const ent = prog(t, TL.s3.enter, TL.s3.enter + 0.4, easeOut);
          s3El.style.opacity = (ent * (1 - ex)).toFixed(3);
          s3El.style.transform = 'translateY(' + (-ex * 55).toFixed(1) + 'px)';

          const tw = prog(t, TL.s3.title, TL.s3.title + 0.6, easeOut);
          document.getElementById('s3TitleWrap').style.opacity = tw.toFixed(3);
          document.getElementById('s3TitleWrap').style.transform = 'translateY(' + ((1 - tw) * 35).toFixed(1) + 'px)';

          const pSp = sp(t, TL.s3.panel, { damping: 16, stiffness: 150, mass: 0.85 });
          document.getElementById('s3Panel').style.opacity = clamp(pSp, 0, 1).toFixed(3);
          document.getElementById('s3Panel').style.transform = 'scale(' + (0.94 + 0.06 * pSp).toFixed(4) + ')';
          const zoom3 = 1.0 + 0.03 * clamp((t - TL.s3.enter) / 4.5, 0, 1);
          document.getElementById('s3Img').style.transform = 'scale(' + zoom3.toFixed(4) + ')';

          [TL.s3.note1, TL.s3.note2, TL.s3.note3].forEach((nt, i) => {
            const np = sp(t, nt, { damping: 11, stiffness: 210, mass: 0.7 });
            const el = document.getElementById('n' + (i + 1));
            el.style.opacity = clamp(np, 0, 1).toFixed(3);
            el.style.transform = 'translateX(' + ((1 - np) * 50).toFixed(1) + 'px)';
          });
        } else {
          s3El.style.opacity = '0';
        }

        // --- SCENE 4 (HERO CLOSING HOLD) ---
        const s4El = document.getElementById('scene4');
        if (t >= TL.s4.enter) {
          const ent = prog(t, TL.s4.enter, TL.s4.enter + 0.45, easeOut);
          s4El.style.opacity = ent.toFixed(3);

          const cSp = sp(t, TL.s4.enter + 0.05, { damping: 16, stiffness: 155, mass: 0.85 });
          document.getElementById('s4Card').style.transform = 'translateY(' + ((1 - cSp) * 50).toFixed(1) + 'px) scale(' + (0.95 + 0.05 * cSp).toFixed(4) + ')';

          // One hero elastic accent pop for CTA
          const ctaSp = sp(t, TL.s4.cta, { damping: 9, stiffness: 200, mass: 0.75 });
          document.getElementById('s4Cta').style.opacity = clamp(ctaSp, 0, 1).toFixed(3);
          document.getElementById('s4Cta').style.transform = 'scale(' + (0.88 + 0.12 * ctaSp).toFixed(4) + ')';
        } else {
          s4El.style.opacity = '0';
        }
      };
    </script>
  </body>
  </html>`;

  await page.setContent(html, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);

  const totalFrames = Math.round(TL.fps * TL.duration);
  console.log(`Rendering ${totalFrames} motion-design frames (1080x1920 @ ${TL.fps}fps)...`);
  for (let f = 0; f < totalFrames; f++) {
    await page.evaluate((idx) => window.renderFrame(idx), f);
    const fp = path.join(tempDir, `frame_${String(f).padStart(4, '0')}.jpg`);
    await page.screenshot({ path: fp, type: 'jpeg', quality: 94 });
    if (f % 60 === 0) console.log(`Rendered frame ${f}/${totalFrames}`);
  }

  // Save 4 keyframe previews for inspection
  const checks = [
    { idx: 45, name: 'cm_reel_check_s1.jpg' },
    { idx: 145, name: 'cm_reel_check_s2.jpg' },
    { idx: 275, name: 'cm_reel_check_s3.jpg' },
    { idx: 410, name: 'cm_reel_check_s4.jpg' }
  ];
  for (const c of checks) {
    fs.copyFileSync(
      path.join(tempDir, `frame_${String(c.idx).padStart(4, '0')}.jpg`),
      path.join(artifactDir, c.name)
    );
  }

  await browser.close();

  const ffmpegPath = require('../social-media-automation-engine/node_modules/ffmpeg-static');
  const outMp4 = path.join(assetsDir, 'Decoding_Distraction_Motion_Pro_15s.mp4');
  const artifactMp4 = path.join(artifactDir, 'Decoding_Distraction_Motion_Pro_15s.mp4');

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
  console.log(`SUCCESS! Compiled smooth motion MP4: ${outMp4}`);
  console.log(`Copied to artifact directory: ${artifactMp4}`);

  fs.rmSync(tempDir, { recursive: true, force: true });
})();
