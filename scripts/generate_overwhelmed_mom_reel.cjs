const { chromium } = require('../social-media-automation-engine/node_modules/playwright');
const { execFileSync } = require('child_process');
const path = require('path');
const fs = require('fs');

function toBase64(filePath) {
  if (!fs.existsSync(filePath)) throw new Error(`Missing asset: ${filePath}`);
  const ext = path.extname(filePath).toLowerCase() === '.png' ? 'png' : 'jpeg';
  return `data:image/${ext};base64,${fs.readFileSync(filePath).toString('base64')}`;
}

// Centralized timeline beats (seconds) — single source of truth for video & audio
const TL = {
  fps: 30,
  duration: 16.0,
  s1: { enter: 0.0, text: 0.05, sofa: 0.10, toddlerRunStart: 0.35, toddlerRunEnd: 3.85, exitStart: 3.70, exitEnd: 4.15 },
  s2: { enter: 3.80, title: 3.95, t1: 4.25, t2: 4.65, t3: 5.05, exitStart: 7.60, exitEnd: 8.05 },
  s3: { enter: 7.70, art: 7.85, t4: 8.20, t5: 8.65, exitStart: 11.75, exitEnd: 12.20 },
  s4: { enter: 11.85, avatar: 12.00, title: 12.20, cta: 12.60, holdUntil: 16.0 }
};

function generateCalmBeatAudioWav(outPath, tl) {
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

  // Shifts from tense minor-7th (chaos) -> grounded warm major-7th (calm & CTA)
  const chords = [
    { start: 0.0, end: 4.1, freqs: [196.00, 233.08, 293.66, 349.23] },  // Gm7 (overwhelm)
    { start: 3.8, end: 8.0, freqs: [174.61, 220.00, 261.63, 329.63] },  // Fmaj7 (pause/breath)
    { start: 7.7, end: 12.1, freqs: [130.81, 196.00, 246.94, 329.63] }, // Cmaj7 (co-regulation)
    { start: 11.8, end: 16.0, freqs: [196.00, 246.94, 293.66, 392.00] } // G6 (warm resolution)
  ];

  const cues = [
    { t: tl.s2.enter, freq: 523.25, amp: 0.14 },
    { t: tl.s2.t1, freq: 587.33, amp: 0.10 },
    { t: tl.s2.t2, freq: 659.25, amp: 0.10 },
    { t: tl.s2.t3, freq: 783.99, amp: 0.10 },
    { t: tl.s3.enter, freq: 659.25, amp: 0.14 },
    { t: tl.s3.t4, freq: 587.33, amp: 0.10 },
    { t: tl.s3.t5, freq: 783.99, amp: 0.12 },
    { t: tl.s4.cta, freq: 1046.50, amp: 0.14 }
  ];

  for (let i = 0; i < numSamples; i++) {
    const t = i / sampleRate;
    let masterEnv = 1.0;
    if (t < 0.35) masterEnv = t / 0.35;
    if (t > tl.duration - 1.0) masterEnv = Math.max(0, (tl.duration - t) / 1.0);

    let pad = 0;
    for (const sc of chords) {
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
      if (dt >= 0 && dt < 1.1) {
        const env = Math.exp(-dt * 3.8) * Math.min(1, dt / 0.015);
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
  const tempDir = path.join(assetsDir, 'mom_reel_frames_temp');
  fs.mkdirSync(tempDir, { recursive: true });

  const imgMomExhausted = toBase64(path.join(artifactDir, 'exhausted_mother_storybook_1795932232116.jpg'));
  const imgToddlerRun = toBase64(path.join(artifactDir, 'toddler_running_toys_spot_illustration_1795932226611.jpg'));
  const imgCalmMom = toBase64(path.join(artifactDir, 'calm_mother_toddler_co_regulation_1795932240166.jpg'));
  const profileImg = toBase64(path.join(assetsDir, 'rabbia_ashraf_profile.png'));
  const logoImg = toBase64(path.join(assetsDir, 'official_logo.png'));

  const wavPath = path.join(tempDir, 'mom_reel_audio.wav');
  generateCalmBeatAudioWav(wavPath, TL);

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
        color: #231C18;
        overflow: hidden;
        position: relative;
      }

      .bg-dots {
        position: absolute;
        inset: -80px;
        background-image: radial-gradient(rgba(35, 28, 24, 0.1) 1.5px, transparent 1.5px);
        background-size: 32px 32px;
        z-index: 1;
      }
      .sage-wash {
        position: absolute;
        inset: 0;
        background: radial-gradient(circle at 50% 35%, #EEF5F1 0%, #FAF6F0 75%);
        z-index: 2;
        opacity: 0;
      }
      .grain-overlay {
        position: absolute;
        inset: 0;
        z-index: 80;
        opacity: 0.05;
        pointer-events: none;
        mix-blend-mode: multiply;
      }

      /* Top Persistent Progress & Kicker */
      .top-hud {
        position: absolute;
        top: 102px;
        left: 48px;
        right: 48px;
        z-index: 60;
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      .progress-rail {
        width: 100%;
        height: 8px;
        background: rgba(35, 28, 24, 0.12);
        border-radius: 999px;
        overflow: hidden;
      }
      .progress-bar {
        height: 100%;
        width: 0%;
        background: linear-gradient(90deg, #C2634E, #3E6B5C);
        border-radius: 999px;
      }
      .hud-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .mono-label {
        font-family: 'JetBrains Mono', monospace;
        font-size: 21px;
        font-weight: 800;
        letter-spacing: 0.16em;
        text-transform: uppercase;
        color: #3E6B5C;
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .accent-dash { width: 34px; height: 5px; border-radius: 999px; background: #C2634E; }
      .chapter-dots { display: flex; gap: 10px; }
      .c-dot { width: 12px; height: 12px; border-radius: 999px; background: rgba(35,28,24,0.2); }

      /* Persistent Bottom Brand Dock */
      .brand-dock {
        position: absolute;
        bottom: 205px;
        left: 48px;
        right: 48px;
        z-index: 60;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 14px 24px 14px 16px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.96);
        border: 1.5px solid #E3D8CA;
        box-shadow: 0 12px 30px rgba(35, 28, 24, 0.1);
      }
      .bd-left { display: flex; align-items: center; gap: 14px; }
      .bd-logo { width: 52px; height: 52px; border-radius: 50%; object-fit: cover; }
      .bd-name { font-size: 22px; font-weight: 800; color: #231C18; }
      .bd-sub { font-size: 17px; font-weight: 600; color: #3E6B5C; }
      .bd-tag {
        font-family: 'JetBrains Mono', monospace;
        font-size: 16px;
        font-weight: 700;
        color: #C2634E;
        background: #FDF2EE;
        padding: 10px 18px;
        border-radius: 999px;
      }

      /* Safe Scene Stage */
      .scene {
        position: absolute;
        top: 195px;
        bottom: 300px;
        left: 48px;
        right: 48px;
        z-index: 20;
        display: flex;
        flex-direction: column;
        justify-content: center;
        pointer-events: none;
      }

      .mask-line { overflow: hidden; display: block; }
      .mask-word { display: inline-block; will-change: transform, opacity; }
      .serif-hero {
        font-family: 'Instrument Serif', serif;
        font-size: 114px;
        line-height: 0.98;
        letter-spacing: -0.02em;
        color: #1F1814;
      }
      .serif-hero em { font-style: italic; color: #C2634E; }
      .serif-hero em.sage { color: #3E6B5C; }

      /* SCENE 1: EXHAUSTED MOM + RUNNING TODDLER STAGE */
      .chaos-stage {
        margin-top: 22px;
        background: #FFFFFF;
        border-radius: 34px;
        border: 2px solid #E4DBD0;
        box-shadow: 0 24px 55px rgba(35, 28, 24, 0.1);
        height: 770px;
        position: relative;
        overflow: hidden;
      }
      .mom-sofa {
        position: absolute;
        top: 40px;
        left: 20px;
        right: 20px;
        height: 550px;
        object-fit: contain;
        transform-origin: center bottom;
      }
      .toddler-runner {
        position: absolute;
        bottom: 18px;
        left: 0;
        width: 460px;
        height: 360px;
        object-fit: contain;
        mix-blend-mode: multiply;
        will-change: transform;
      }
      .chaos-caption {
        position: absolute;
        top: 22px;
        left: 24px;
        background: #FDF2EE;
        border: 2px solid #F2D0C6;
        color: #C2634E;
        font-size: 26px;
        font-weight: 800;
        padding: 12px 26px;
        border-radius: 999px;
      }

      /* SCENE 2 & 3: 5 TIPS CARDS */
      .tips-header h2 {
        font-family: 'Instrument Serif', serif;
        font-size: 96px;
        line-height: 1.0;
        color: #1F1814;
      }
      .tips-header h2 em { color: #3E6B5C; font-style: italic; }
      .tips-header p { font-size: 29px; color: #54473E; font-weight: 700; margin-top: 10px; }

      .tips-list {
        display: flex;
        flex-direction: column;
        gap: 22px;
        margin-top: 26px;
      }
      .tip-card {
        background: #FFFFFF;
        border-radius: 28px;
        border: 2px solid #E4DBD0;
        border-left: 11px solid #3E6B5C;
        padding: 32px 30px;
        display: flex;
        align-items: flex-start;
        gap: 22px;
        box-shadow: 0 12px 30px rgba(35, 28, 24, 0.06);
      }
      .tip-card.terra { border-left-color: #C2634E; }
      .tip-num {
        width: 68px;
        height: 68px;
        border-radius: 18px;
        background: #EEF5F2;
        color: #2D5649;
        font-family: 'JetBrains Mono', monospace;
        font-size: 32px;
        font-weight: 800;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        margin-top: 2px;
      }
      .terra .tip-num { background: #FDF2EE; color: #C2634E; }
      .tip-body h4 { font-size: 37px; font-weight: 800; color: #1F1814; margin-bottom: 8px; line-height: 1.15; }
      .tip-body p { font-size: 28px; line-height: 1.36; color: #4A3E36; font-weight: 600; }

      /* Breathing Halo + Calm Mother Illustration for Scene 3 */
      .calm-art-box {
        background: #FFFFFF;
        border-radius: 30px;
        border: 2px solid #D3E4DD;
        height: 440px;
        display: flex;
        align-items: center;
        justify-content: center;
        position: relative;
        overflow: hidden;
        box-shadow: 0 16px 40px rgba(45, 86, 73, 0.08);
        margin-bottom: 24px;
      }
      .breath-ring {
        position: absolute;
        width: 340px;
        height: 340px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(62, 107, 92, 0.16) 0%, rgba(62, 107, 92, 0) 70%);
      }
      .calm-art-box img {
        max-height: 410px;
        max-width: 92%;
        object-fit: contain;
        position: relative;
        z-index: 2;
      }

      /* SCENE 4: CTA TO BOOK SESSION */
      .s4-wrap {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        gap: 28px;
      }
      .s4-avatar {
        width: 280px;
        height: 280px;
        border-radius: 50%;
        object-fit: cover;
        border: 8px solid #FFFFFF;
        box-shadow: 0 20px 48px rgba(35, 28, 24, 0.14);
      }
      .s4-title {
        font-family: 'Instrument Serif', serif;
        font-size: 98px;
        line-height: 1.0;
        color: #1F1814;
      }
      .s4-title em { color: #C2634E; font-style: italic; }
      .s4-cta-card {
        background: #231C18;
        color: #FAF6F0;
        border-radius: 34px;
        padding: 42px 38px;
        width: 100%;
        box-shadow: 0 22px 50px rgba(35, 28, 24, 0.22);
      }
      .s4-cta-card h3 { font-size: 36px; font-weight: 800; color: #FFFFFF; margin-bottom: 12px; line-height: 1.2; }
      .s4-cta-card p { font-size: 28px; color: #E5DDD2; line-height: 1.38; margin-bottom: 28px; font-weight: 500; }
      .book-btn {
        display: inline-block;
        background: #C2634E;
        color: #FFFFFF;
        font-size: 30px;
        font-weight: 800;
        padding: 22px 44px;
        border-radius: 999px;
      }
    </style>
  </head>
  <body>
    <div id="bgDots" class="bg-dots"></div>
    <div id="sageWash" class="sage-wash"></div>
    <svg class="grain-overlay" width="1080" height="1920">
      <filter id="gf"><feTurbulence id="turb" type="fractalNoise" baseFrequency="0.75" numOctaves="2" seed="1" /></filter>
      <rect width="100%" height="100%" filter="url(#gf)" />
    </svg>

    <div class="top-hud">
      <div class="progress-rail"><div id="progBar" class="progress-bar"></div></div>
      <div class="hud-row">
        <div class="mono-label"><span class="accent-dash"></span><span id="hudText">WHEN CHAOS HITS</span></div>
        <div class="chapter-dots">
          <div id="cd0" class="c-dot"></div>
          <div id="cd1" class="c-dot"></div>
          <div id="cd2" class="c-dot"></div>
          <div id="cd3" class="c-dot"></div>
        </div>
      </div>
    </div>

    <!-- SCENE 1: EXHAUSTED MOM & TODDLER RUNNING -->
    <div id="scene1" class="scene">
      <h1 class="serif-hero">
        <span class="mask-line"><span id="s1w1" class="mask-word">Toys everywhere.</span></span>
        <span class="mask-line"><span id="s1w2" class="mask-word">Toddler <em>zooming.</em></span></span>
        <span class="mask-line"><span id="s1w3" class="mask-word">You’re drained.</span></span>
      </h1>
      <div id="chaosStage" class="chaos-stage">
        <img id="momSofa" class="mom-sofa" src="${imgMomExhausted}" alt="Exhausted mother on sofa" />
        <img id="toddlerRun" class="toddler-runner" src="${imgToddlerRun}" alt="Toddler running with toys" />
        <div class="chaos-caption">😮‍💨 Before you snap — read these 5 tips</div>
      </div>
    </div>

    <!-- SCENE 2: TIPS 1 TO 3 -->
    <div id="scene2" class="scene">
      <div id="s2Head" class="tips-header">
        <h2>Manage Your <em>Emotions</em> First</h2>
        <p>5 clinical tips before reacting to toddler chaos:</p>
      </div>
      <div class="tips-list">
        <div id="tip1" class="tip-card">
          <div class="tip-num">01</div>
          <div class="tip-body">
            <h4>Pause & Drop Your Shoulders</h4>
            <p>Take one slow double-inhale breath (90-second rule) before speaking.</p>
          </div>
        </div>
        <div id="tip2" class="tip-card terra">
          <div class="tip-num">02</div>
          <div class="tip-body">
            <h4>Separate Mess from Disrespect</h4>
            <p>Your toddler isn’t being defiant—their nervous system is overstimulated.</p>
          </div>
        </div>
        <div id="tip3" class="tip-card">
          <div class="tip-num">03</div>
          <div class="tip-body">
            <h4>Lower Your Sensory Load</h4>
            <p>Step back 10 seconds, soften harsh noise, or take a cool sip of water.</p>
          </div>
        </div>
      </div>
    </div>

    <!-- SCENE 3: CALM MOM BREATHING + TIPS 4 TO 5 -->
    <div id="scene3" class="scene">
      <div id="calmBox" class="calm-art-box">
        <div id="breathRing" class="breath-ring"></div>
        <img src="${imgCalmMom}" alt="Calm mother co-regulating with toddler" />
      </div>
      <div class="tips-list" style="margin-top: 0;">
        <div id="tip4" class="tip-card terra">
          <div class="tip-num">04</div>
          <div class="tip-body">
            <h4>Narrate Calmly, Don’t Lecture</h4>
            <p>Use a low, slow voice instead of matching your toddler’s frantic energy.</p>
          </div>
        </div>
        <div id="tip5" class="tip-card">
          <div class="tip-num">05</div>
          <div class="tip-body">
            <h4>Regulate First, Clean Together</h4>
            <p>Anchor your calm nervous system first—then guide playful cleanup together.</p>
          </div>
        </div>
      </div>
    </div>

    <!-- SCENE 4: CTA TO BOOK SESSION -->
    <div id="scene4" class="scene">
      <div class="s4-wrap">
        <img id="s4Avatar" class="s4-avatar" src="${profileImg}" alt="Rabbia Ashraf" />
        <h2 class="s4-title">You Don’t Have to<br>Carry This <em>Alone.</em></h2>
        <div id="s4CtaCard" class="s4-cta-card">
          <h3>Rabbia Ashraf • Clinical Child Psychologist</h3>
          <p>Struggling with daily toddler meltdowns & parental burnout? Book a 1-on-1 Parent Guidance Session.</p>
          <div class="book-btn">📅 Book Session • rabbiapsychologist.com</div>
        </div>
      </div>
    </div>

    <div class="brand-dock">
      <div class="bd-left">
        <img class="bd-logo" src="${logoImg}" alt="Logo" />
        <div>
          <div class="bd-name">Rabbia Ashraf • The Behavior Architect</div>
          <div class="bd-sub">Parent Emotion Regulation & Child Behavior</div>
        </div>
      </div>
      <div class="bd-tag">@child_psychologist_rabbia</div>
    </div>

    <script>
      const TL = ${JSON.stringify(TL)};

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
          const val = 1 - Math.exp(-zeta * w0 * dt) * (Math.cos(wd * dt) + ((zeta * w0) / wd) * Math.sin(wd * dt));
          return clamp(val, 0, 1.25);
        } else {
          return clamp(1 - Math.exp(-w0 * dt) * (1 + w0 * dt), 0, 1);
        }
      }

      window.renderFrame = function(frameIdx) {
        const t = frameIdx / TL.fps;
        document.getElementById('progBar').style.width = ((t / TL.duration) * 100).toFixed(2) + '%';

        const dx = (t * 6) % 32, dy = (t * 4) % 32;
        document.getElementById('bgDots').style.transform = 'translate(' + dx.toFixed(2) + 'px,' + dy.toFixed(2) + 'px)';
        document.getElementById('turb').setAttribute('seed', String(Math.floor(frameIdx / 2) + 1));

        // Soft sage wash fades in as mother calms down (Scenes 3 & 4)
        document.getElementById('sageWash').style.opacity = prog(t, TL.s3.enter, TL.s3.enter + 0.6, easeInOut).toFixed(3);

        let activeCh = 0, label = 'WHEN CHAOS HITS';
        if (t >= TL.s4.enter + 0.1) { activeCh = 3; label = 'BOOK A SESSION'; }
        else if (t >= TL.s3.enter + 0.1) { activeCh = 2; label = 'TIPS 4–5 • CO-REGULATE'; }
        else if (t >= TL.s2.enter + 0.1) { activeCh = 1; label = 'TIPS 1–3 • PAUSE FIRST'; }
        document.getElementById('hudText').textContent = label;
        [0,1,2,3].forEach(i => {
          const d = document.getElementById('cd' + i);
          d.style.width = i === activeCh ? '28px' : '10px';
          d.style.background = i === activeCh ? '#C2634E' : 'rgba(35,28,24,0.2)';
        });

        // SCENE 1: Exhausted mom sighing subtly + toddler actively running across the floor!
        const s1 = document.getElementById('scene1');
        if (t <= TL.s1.exitEnd) {
          const ex = prog(t, TL.s1.exitStart, TL.s1.exitEnd, easeIn);
          s1.style.opacity = (1 - ex).toFixed(3);
          s1.style.transform = 'translateY(' + (-ex * 50).toFixed(1) + 'px)';

          ['s1w1', 's1w2', 's1w3'].forEach((id, i) => {
            const p = prog(t, TL.s1.text + i * 0.09, TL.s1.text + i * 0.09 + 0.5, easeOut);
            const el = document.getElementById(id);
            el.style.opacity = p.toFixed(3);
            el.style.transform = 'translateY(' + ((1 - p) * 110).toFixed(1) + '%)';
          });

          const stageSp = sp(t, TL.s1.sofa, { damping: 16, stiffness: 150, mass: 0.85 });
          document.getElementById('chaosStage').style.transform = 'scale(' + (0.95 + 0.05 * stageSp).toFixed(4) + ')';

          // Exhausted mom subtle heavy breathing sigh
          const sigh = Math.sin(t * 2.2) * 0.012;
          document.getElementById('momSofa').style.transform = 'scale(' + (1.02 + sigh).toFixed(4) + ')';

          // Toddler running across the living room left -> right + playful bounce!
          const runP = clamp((t - TL.s1.toddlerRunStart) / (TL.s1.toddlerRunEnd - TL.s1.toddlerRunStart), 0, 1);
          const runX = -260 + runP * 760;
          const runBounceY = Math.abs(Math.sin(t * 11.0)) * -18;
          const runTilt = Math.sin(t * 11.0) * 2.5;
          document.getElementById('toddlerRun').style.transform =
            'translate(' + runX.toFixed(1) + 'px, ' + runBounceY.toFixed(1) + 'px) rotate(' + runTilt.toFixed(2) + 'deg)';
        } else {
          s1.style.opacity = '0';
        }

        // SCENE 2: Tips 1-3
        const s2 = document.getElementById('scene2');
        if (t >= TL.s2.enter && t <= TL.s2.exitEnd) {
          const ent = prog(t, TL.s2.enter, TL.s2.enter + 0.4, easeOut);
          const ex = prog(t, TL.s2.exitStart, TL.s2.exitEnd, easeIn);
          s2.style.opacity = (ent * (1 - ex)).toFixed(3);
          s2.style.transform = 'translateY(' + (-ex * 50).toFixed(1) + 'px)';

          const hp = prog(t, TL.s2.title, TL.s2.title + 0.55, easeOut);
          document.getElementById('s2Head').style.opacity = hp.toFixed(3);
          document.getElementById('s2Head').style.transform = 'translateY(' + ((1 - hp) * 35).toFixed(1) + 'px)';

          [TL.s2.t1, TL.s2.t2, TL.s2.t3].forEach((ts, idx) => {
            const spv = sp(t, ts, { damping: 12, stiffness: 190, mass: 0.75 });
            const el = document.getElementById('tip' + (idx + 1));
            el.style.opacity = clamp(spv, 0, 1).toFixed(3);
            el.style.transform = 'translateX(' + ((1 - spv) * 60).toFixed(1) + 'px)';
          });
        } else {
          s2.style.opacity = '0';
        }

        // SCENE 3: Breathing Calm Mother + Tips 4-5
        const s3 = document.getElementById('scene3');
        if (t >= TL.s3.enter && t <= TL.s3.exitEnd) {
          const ent = prog(t, TL.s3.enter, TL.s3.enter + 0.4, easeOut);
          const ex = prog(t, TL.s3.exitStart, TL.s3.exitEnd, easeIn);
          s3.style.opacity = (ent * (1 - ex)).toFixed(3);
          s3.style.transform = 'translateY(' + (-ex * 50).toFixed(1) + 'px)';

          const artSp = sp(t, TL.s3.art, { damping: 15, stiffness: 150, mass: 0.85 });
          document.getElementById('calmBox').style.transform = 'scale(' + (0.94 + 0.06 * artSp).toFixed(4) + ')';

          // Expanding/contracting calm breathing halo
          const breath = 0.85 + 0.35 * (0.5 + 0.5 * Math.sin((t - TL.s3.enter) * 2.4));
          document.getElementById('breathRing').style.transform = 'scale(' + breath.toFixed(4) + ')';

          [TL.s3.t4, TL.s3.t5].forEach((ts, idx) => {
            const spv = sp(t, ts, { damping: 12, stiffness: 190, mass: 0.75 });
            const el = document.getElementById('tip' + (idx + 4));
            el.style.opacity = clamp(spv, 0, 1).toFixed(3);
            el.style.transform = 'translateX(' + ((1 - spv) * 60).toFixed(1) + 'px)';
          });
        } else {
          s3.style.opacity = '0';
        }

        // SCENE 4: CTA to Book Session
        const s4 = document.getElementById('scene4');
        if (t >= TL.s4.enter) {
          const ent = prog(t, TL.s4.enter, TL.s4.enter + 0.45, easeOut);
          s4.style.opacity = ent.toFixed(3);

          const avSp = sp(t, TL.s4.avatar, { damping: 14, stiffness: 160, mass: 0.8 });
          document.getElementById('s4Avatar').style.transform = 'scale(' + (0.85 + 0.15 * avSp).toFixed(4) + ')';

          const ctaSp = sp(t, TL.s4.cta, { damping: 9, stiffness: 205, mass: 0.75 });
          document.getElementById('s4CtaCard').style.opacity = clamp(ctaSp, 0, 1).toFixed(3);
          document.getElementById('s4CtaCard').style.transform = 'scale(' + (0.88 + 0.12 * ctaSp).toFixed(4) + ')';
        } else {
          s4.style.opacity = '0';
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
    await page.screenshot({ path: fp, type: 'jpeg', quality: 94 });
    if (f % 60 === 0) console.log(`Rendered frame ${f}/${totalFrames}`);
  }

  // Save 4 keyframe check previews
  const checks = [
    { idx: 55, name: 'mom_reel_check_s1_chaos.jpg' },
    { idx: 185, name: 'mom_reel_check_s2_tips123.jpg' },
    { idx: 300, name: 'mom_reel_check_s3_tips45.jpg' },
    { idx: 430, name: 'mom_reel_check_s4_cta.jpg' }
  ];
  for (const c of checks) {
    fs.copyFileSync(
      path.join(tempDir, `frame_${String(c.idx).padStart(4, '0')}.jpg`),
      path.join(artifactDir, c.name)
    );
  }

  await browser.close();

  const ffmpegPath = require('../social-media-automation-engine/node_modules/ffmpeg-static');
  const outMp4 = path.join(assetsDir, 'Overwhelmed_Mom_5_Tips_Reel_16s.mp4');
  const artifactMp4 = path.join(artifactDir, 'Overwhelmed_Mom_5_Tips_Reel_16s.mp4');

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
  console.log(`SUCCESS! Compiled Reel MP4: ${outMp4}`);
  console.log(`Copied to artifact directory: ${artifactMp4}`);

  fs.rmSync(tempDir, { recursive: true, force: true });
})();
