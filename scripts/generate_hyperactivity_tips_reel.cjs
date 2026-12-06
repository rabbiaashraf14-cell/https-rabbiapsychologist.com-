const { chromium } = require('../social-media-automation-engine/node_modules/playwright');
const { execFileSync } = require('child_process');
const path = require('path');
const fs = require('fs');

function toBase64(filePath) {
  if (!fs.existsSync(filePath)) throw new Error(`Missing image: ${filePath}`);
  const ext = path.extname(filePath).toLowerCase() === '.png' ? 'png' : 'jpeg';
  return `data:image/${ext};base64,${fs.readFileSync(filePath).toString('base64')}`;
}

// Timeline beats (18.0s @ 30fps = 540 frames)
const TL = {
  fps: 30,
  duration: 18.0,
  bpm: 124,
  s1: { enter: 0.0, badge: 0.25, exitStart: 3.45, exitEnd: 3.85 },
  s2: { enter: 3.50, art: 3.65, card: 3.90, exitStart: 6.95, exitEnd: 7.35 },
  s3: { enter: 7.00, art: 7.15, card: 7.40, exitStart: 10.45, exitEnd: 10.85 },
  s4: { enter: 10.50, art: 10.65, card: 10.90, exitStart: 13.95, exitEnd: 14.35 },
  s5: { enter: 14.00, logo: 14.15, cta: 14.65, holdUntil: 18.0 }
};

// Energetic, mesmerizing 124 BPM TikTok/Reels-style sidechained synth-arp & bass groove
function generateInstagramGrooveWav(outPath, tl) {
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

  const beatSec = 60 / tl.bpm; // ~0.4838s
  const chords = [
    { start: 0.0,  end: 3.8,  bass: 87.31, freqs: [174.61, 220.00, 261.63, 329.63] }, // Fmaj7
    { start: 3.5,  end: 7.3,  bass: 98.00, freqs: [196.00, 246.94, 293.66, 392.00] }, // G6
    { start: 7.0,  end: 10.8, bass: 82.41, freqs: [164.81, 196.00, 246.94, 293.66] }, // Em7
    { start: 10.5, end: 14.3, bass: 110.00, freqs: [220.00, 261.63, 329.63, 392.00] }, // Am7
    { start: 14.0, end: 18.0, bass: 65.41, freqs: [130.81, 196.00, 261.63, 329.63] }  // Cmaj7
  ];

  // Hypnotic shimmering 16th-note arpeggio pattern
  const arpNotes = [523.25, 659.25, 783.99, 1046.50, 783.99, 659.25, 587.33, 880.00];

  let rng = 54321;
  function noise() {
    rng = (rng * 16807) % 2147483647;
    return (rng / 2147483647) * 2 - 1;
  }

  for (let i = 0; i < numSamples; i++) {
    const t = i / sampleRate;
    let masterEnv = 1.0;
    if (t < 0.18) masterEnv = t / 0.18;
    if (t > tl.duration - 0.8) masterEnv = Math.max(0, (tl.duration - t) / 0.8);

    const beatPos = t / beatSec;
    const beatIdx = Math.floor(beatPos);
    const bt = (beatPos - beatIdx) * beatSec;

    // Sidechain ducking envelope (pumps on every quarter-note kick)
    const sidechain = 0.35 + 0.65 * Math.min(1, bt / 0.16);

    // 1. Shimmering Sidechained Supersaw/Pad + Warm Sub-Bass
    let pad = 0;
    let bass = 0;
    for (const c of chords) {
      if (t >= c.start && t <= c.end) {
        let env = 1.0;
        if (t - c.start < 0.25) env = (t - c.start) / 0.25;
        if (c.end - t < 0.25) env = Math.min(env, (c.end - t) / 0.25);
        for (const f of c.freqs) {
          pad += Math.sin(2 * Math.PI * f * t) * 0.065 * env * sidechain;
          pad += Math.sin(2 * Math.PI * (f * 1.004) * t) * 0.035 * env * sidechain;
          pad += Math.sin(2 * Math.PI * (f * 2) * t) * 0.018 * env * sidechain;
        }
        bass += Math.sin(2 * Math.PI * c.bass * t) * 0.22 * env * sidechain;
      }
    }

    // 2. Energetic 4-on-the-floor Kick + Crisp Clap (beats 2 & 4) + 16th Hi-Hats
    let drums = 0;
    if (bt < 0.15) {
      const fKick = 135 * Math.exp(-bt * 28) + 46;
      drums += Math.sin(2 * Math.PI * fKick * bt) * Math.exp(-bt * 15) * 0.42;
    }
    if (beatIdx % 2 === 1 && bt < 0.12) {
      // Snappy clap
      drums += (noise() * 0.75 + Math.sin(2 * Math.PI * 950 * bt) * 0.25) * Math.exp(-bt * 28) * 0.24;
    }
    // 16th-note crisp hi-hat groove
    const sixteenthPos = t / (beatSec / 4);
    const st16 = (sixteenthPos - Math.floor(sixteenthPos)) * (beatSec / 4);
    if (st16 < 0.03) {
      const hatAmp = (Math.floor(sixteenthPos) % 2 === 1) ? 0.095 : 0.045;
      drums += noise() * Math.exp(-st16 * 110) * hatAmp;
    }

    // 3. Mesmerizing Shimmer Synth Arp (8th-note plucks + stereo echo)
    const eighthPos = t / (beatSec / 2);
    const step8 = Math.floor(eighthPos);
    const et = (eighthPos - step8) * (beatSec / 2);
    const arpF = arpNotes[step8 % arpNotes.length];
    const arpEnv = Math.exp(-et * 10) * Math.min(1, et / 0.004);
    const arpMain = (Math.sin(2 * Math.PI * arpF * et) + 0.35 * Math.sin(4 * Math.PI * arpF * et)) * arpEnv * 0.16;

    // Stereo ping-pong echo from previous 8th-note
    const prevF = arpNotes[(step8 + arpNotes.length - 1) % arpNotes.length];
    const echoEnv = Math.exp(-et * 7) * 0.065;
    const arpEcho = Math.sin(2 * Math.PI * prevF * et) * echoEnv;

    const mixL = (pad + bass + drums + arpMain + arpEcho * 0.4) * masterEnv * 0.72;
    const mixR = (pad + bass + drums * 0.96 + arpMain * 0.85 + arpEcho) * masterEnv * 0.72;
    const lInt = Math.max(-32767, Math.min(32767, Math.floor(mixL * 32767)));
    const rInt = Math.max(-32767, Math.min(32767, Math.floor(mixR * 32767)));
    const off = 44 + i * 4;
    buffer.writeInt16LE(lInt, off);
    buffer.writeInt16LE(rInt, off + 2);
  }

  fs.writeFileSync(outPath, buffer);
}

(async () => {
  const convId = '2970c83f-8514-4380-9711-0a2163902d1d';
  const artifactDir = `C:\\Users\\rabbi\\.gemini\\antigravity\\brain\\${convId}`;
  const assetsDir = path.resolve('social-media-automation-engine', 'assets');
  const tempDir = path.join(artifactDir, 'scratch', 'hyperactivity_reel_frames');
  fs.mkdirSync(tempDir, { recursive: true });

  const logoImg = toBase64(path.join(assetsDir, 'official_logo.png'));
  const profileImg = toBase64(path.join(assetsDir, 'rabbia_ashraf_profile.png'));

  const wavPath = path.join(tempDir, 'ig_groove.wav');
  generateInstagramGrooveWav(wavPath, TL);

  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1080, height: 1920 });

  const html = `<!DOCTYPE html>
  <html>
  <head>
    <meta charset="utf-8">
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@500;600;700;800&family=JetBrains+Mono:wght@600;700&display=swap');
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
      .vignette {
        position: absolute;
        inset: 0;
        box-shadow: inset 0 0 180px rgba(10, 20, 34, 0.14);
        z-index: 75;
        pointer-events: none;
      }

      /* Top HUD */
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
        height: 7px;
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
        font-size: 18px;
        font-weight: 700;
        letter-spacing: 0.18em;
        text-transform: uppercase;
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .accent-dash {
        width: 34px;
        height: 4px;
        border-radius: 999px;
        background: #E2A83E;
      }
      .chapter-dots { display: flex; gap: 8px; }
      .c-dot {
        width: 10px; height: 10px; border-radius: 50%;
        background: rgba(120, 120, 120, 0.28);
      }
      .c-dot.active { background: #C2634E; width: 28px; border-radius: 999px; }

      .scene {
        position: absolute;
        inset: 0;
        z-index: 20;
        opacity: 0;
        pointer-events: none;
      }
      .wrap {
        position: absolute;
        top: 200px;
        left: 60px;
        right: 60px;
        bottom: 120px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 24px;
      }
      .serif-display {
        font-family: 'Instrument Serif', serif;
        font-weight: 400;
        letter-spacing: -0.02em;
        line-height: 1.0;
      }
      .coral-italic { font-style: italic; color: #C2634E; }
      .gold-italic { font-style: italic; color: #E2A83E; }

      .headline-lg { font-size: 120px; }
      .sub-lg { font-size: 36px; font-weight: 600; line-height: 1.32; }

      /* Clip-art Stage Card */
      .clipart-stage {
        flex: 1;
        border-radius: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
        position: relative;
        overflow: hidden;
      }
      .stage-cream {
        background: #FFFFFF;
        border: 2px solid rgba(22, 36, 54, 0.08);
        box-shadow: 0 32px 80px rgba(22, 36, 54, 0.12);
      }
      .stage-navy {
        background: rgba(255, 255, 255, 0.06);
        border: 2px solid rgba(226, 168, 62, 0.28);
        box-shadow: 0 32px 80px rgba(0, 0, 0, 0.35);
      }

      /* Large Readable Tip Card */
      .tip-card {
        border-radius: 34px;
        padding: 40px 42px;
        display: flex;
        flex-direction: column;
        gap: 16px;
      }
      .tip-card-light {
        background: #FAF6F0;
        color: #162436;
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.25);
      }
      .tip-card-dark {
        background: #162436;
        color: #FAF6F0;
        border-left: 10px solid #E2A83E;
        box-shadow: 0 24px 60px rgba(22, 36, 54, 0.18);
      }
      .tip-pill {
        display: inline-block;
        align-self: flex-start;
        padding: 10px 22px;
        border-radius: 999px;
        background: #C2634E;
        color: #FAF6F0;
        font-family: 'JetBrains Mono', monospace;
        font-size: 22px;
        font-weight: 700;
        letter-spacing: 0.12em;
      }
      .tip-title {
        font-size: 46px;
        font-weight: 800;
        line-height: 1.18;
      }
      .tip-desc {
        font-size: 34px;
        font-weight: 500;
        line-height: 1.35;
        opacity: 0.9;
      }

      .hook-banner {
        background: #162436;
        color: #FAF6F0;
        padding: 36px 40px;
        border-radius: 32px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        border: 2px solid rgba(226, 168, 62, 0.4);
      }
      .hook-banner-text { font-size: 36px; font-weight: 700; line-height: 1.25; }
      .hook-banner-tag {
        font-family: 'JetBrains Mono', monospace;
        font-size: 22px;
        color: #E2A83E;
        font-weight: 700;
      }

      /* Scene 5 Closing */
      .s5-card {
        flex: 1;
        background: rgba(255, 255, 255, 0.06);
        border: 2px solid rgba(226, 168, 62, 0.38);
        border-radius: 44px;
        padding: 64px 52px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        gap: 34px;
      }
      .s5-avatar-row { display: flex; align-items: center; gap: 26px; }
      .s5-avatar {
        width: 146px; height: 146px; border-radius: 50%;
        object-fit: cover; border: 4px solid #E2A83E;
      }
      .s5-logo-pill {
        background: #FAF6F0; padding: 20px 32px; border-radius: 24px;
      }
      .s5-logo-pill img { height: 76px; width: auto; }
      .s5-cta {
        background: linear-gradient(135deg, #E2A83E, #C2634E);
        color: #FAF6F0;
        padding: 28px 58px;
        border-radius: 999px;
        font-family: 'JetBrains Mono', monospace;
        font-size: 30px;
        font-weight: 700;
        box-shadow: 0 20px 50px rgba(194, 99, 78, 0.45);
      }
      .s5-link-note {
        font-family: 'JetBrains Mono', monospace;
        font-size: 21px;
        color: #E2A83E;
        letter-spacing: 0.05em;
      }
    </style>
  </head>
  <body>
    <div class="bg-layer" id="bgDots"></div>
    <div class="navy-curtain" id="navyCurtain"></div>
    <div class="navy-dots" id="navyDots"></div>
    <div class="vignette"></div>

    <!-- Persistent Top HUD -->
    <div class="top-hud">
      <div class="progress-rail"><div class="progress-bar" id="progressBar"></div></div>
      <div class="hud-row">
        <div class="mono-label" id="hudLabel">
          <div class="accent-dash"></div>
          <span id="hudText">PARENT GUIDE · HYPERACTIVITY</span>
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

    <!-- SCENE 1: Hook + Animated Bouncing Child Clip-Art -->
    <div class="scene" id="scene1">
      <div class="wrap">
        <div>
          <div class="serif-display headline-lg" style="color:#162436;">Child Can't Sit <span class="coral-italic">Still?</span></div>
          <div class="sub-lg" style="color:#4A5A6E;margin-top:16px;">3 calm, psychologist-backed tips for parents</div>
        </div>
        <div class="clipart-stage stage-cream">
          <svg width="780" height="720" viewBox="0 0 780 720">
            <!-- Soft floor shadow -->
            <ellipse id="s1Shadow" cx="390" cy="605" rx="140" ry="24" fill="rgba(22,36,54,0.12)" />
            <!-- Floating Sparkle Stars -->
            <g id="s1Star1" transform="translate(150, 170)">
              <path d="M0,-32 L8,-8 L32,0 L8,8 L0,32 L-8,8 L-32,0 L-8,-8 Z" fill="#E2A83E"/>
            </g>
            <g id="s1Star2" transform="translate(630, 210)">
              <path d="M0,-26 L7,-7 L26,0 L7,7 L0,26 L-7,7 L-26,0 L-7,-7 Z" fill="#C2634E"/>
            </g>
            <g id="s1Star3" transform="translate(580, 440)">
              <circle cx="0" cy="0" r="14" fill="#3B82F6" opacity="0.75"/>
            </g>
            <!-- Animated Happy Active Kid Clip-Art -->
            <g id="s1Kid" transform="translate(390, 390)">
              <!-- Legs -->
              <path d="M-38,100 L-58,185" stroke="#162436" stroke-width="26" stroke-linecap="round"/>
              <path d="M38,100 L68,175" stroke="#162436" stroke-width="26" stroke-linecap="round"/>
              <!-- Sneakers -->
              <ellipse cx="-65" cy="195" rx="28" ry="14" fill="#C2634E"/>
              <ellipse cx="75" cy="185" rx="28" ry="14" fill="#C2634E"/>
              <!-- Body / Shirt -->
              <rect x="-72" y="-20" width="144" height="135" rx="44" fill="#E2A83E"/>
              <!-- Waving Arms -->
              <path id="s1ArmL" d="M-70,10 Q-140,-40 -165,-95" stroke="#F4C7A1" stroke-width="24" stroke-linecap="round" fill="none"/>
              <path id="s1ArmR" d="M70,10 Q140,-40 165,-95" stroke="#F4C7A1" stroke-width="24" stroke-linecap="round" fill="none"/>
              <!-- Head -->
              <circle cx="0" cy="-95" r="78" fill="#F4C7A1"/>
              <!-- Hair -->
              <path d="M-78,-105 Q-65,-185 0,-182 Q75,-185 78,-105 Q40,-135 0,-130 Q-45,-135 -78,-105 Z" fill="#2A1E1A"/>
              <!-- Eyes & Big Smile -->
              <circle cx="-26" cy="-95" r="9" fill="#162436"/>
              <circle cx="26" cy="-95" r="9" fill="#162436"/>
              <path d="M-24,-66 Q0,-44 24,-66" stroke="#162436" stroke-width="7" stroke-linecap="round" fill="none"/>
            </g>
          </svg>
        </div>
        <div class="hook-banner" id="s1Badge">
          <div class="hook-banner-text">Hyperactivity isn't defiance — it's energy needing direction.</div>
          <div class="hook-banner-tag">SAVE THIS</div>
        </div>
      </div>
    </div>

    <!-- SCENE 2: Tip 01 — Movement Break -->
    <div class="scene" id="scene2">
      <div class="wrap">
        <div class="serif-display headline-lg" style="color:#FAF6F0;">Move <span class="gold-italic">First</span></div>
        <div class="clipart-stage stage-navy" id="s2Art">
          <svg width="780" height="680" viewBox="0 0 780 680">
            <!-- Animated Timer Ring -->
            <circle cx="390" cy="340" r="245" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="22"/>
            <circle id="s2Ring" cx="390" cy="340" r="245" fill="none" stroke="#E2A83E" stroke-width="22" stroke-linecap="round" stroke-dasharray="1540" stroke-dashoffset="380" transform="rotate(-90 390 340)"/>
            <!-- Jumping / Stretching Kid Clip-Art -->
            <g id="s2Kid" transform="translate(390, 355)">
              <path d="M-32,85 L-75,165" stroke="#FAF6F0" stroke-width="24" stroke-linecap="round"/>
              <path d="M32,85 L75,165" stroke="#FAF6F0" stroke-width="24" stroke-linecap="round"/>
              <rect x="-64" y="-25" width="128" height="122" rx="38" fill="#C2634E"/>
              <path id="s2ArmL" d="M-62,0 L-138,-75" stroke="#F4C7A1" stroke-width="22" stroke-linecap="round"/>
              <path id="s2ArmR" d="M62,0 L138,-75" stroke="#F4C7A1" stroke-width="22" stroke-linecap="round"/>
              <circle cx="0" cy="-95" r="70" fill="#F4C7A1"/>
              <path d="M-70,-105 Q0,-180 70,-105 Z" fill="#2A1E1A"/>
              <circle cx="-22" cy="-95" r="8" fill="#162436"/>
              <circle cx="22" cy="-95" r="8" fill="#162436"/>
              <path d="M-20,-68 Q0,-48 20,-68" stroke="#162436" stroke-width="6" stroke-linecap="round" fill="none"/>
            </g>
            <!-- 5 MIN badge -->
            <rect x="305" y="55" width="170" height="58" rx="29" fill="#E2A83E"/>
            <text x="390" y="93" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="28" font-weight="700" fill="#0B1B2E">5 MIN</text>
          </svg>
        </div>
        <div class="tip-card tip-card-light" id="s2Card">
          <div class="tip-pill">TIP 01</div>
          <div class="tip-title">Give a 5-Min Movement Break First</div>
          <div class="tip-desc">Jumping jacks, wall pushes, or a quick walk release extra energy before homework.</div>
        </div>
      </div>
    </div>

    <!-- SCENE 3: Tip 02 — One Step at a Time -->
    <div class="scene" id="scene3">
      <div class="wrap">
        <div class="serif-display headline-lg" style="color:#FAF6F0;">One Clear <span class="gold-italic">Step</span></div>
        <div class="clipart-stage stage-navy" id="s3Art">
          <svg width="780" height="680" viewBox="0 0 780 680">
            <!-- Visual Checklist Board Clip-Art -->
            <rect x="130" y="70" width="520" height="540" rx="40" fill="#FAF6F0" />
            <rect x="290" y="42" width="200" height="56" rx="20" fill="#E2A83E" />
            <text x="390" y="79" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="24" font-weight="700" fill="#0B1B2E">STEP BY STEP</text>
            <!-- Row 1 -->
            <g id="s3Row1" transform="translate(175, 145)">
              <rect width="430" height="110" rx="24" fill="#EEF2F6"/>
              <circle cx="58" cy="55" r="28" fill="#10B981"/>
              <path d="M44,55 L54,65 L74,43" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
              <text x="110" y="65" font-family="Inter, sans-serif" font-size="32" font-weight="700" fill="#162436">1. Put shoes on</text>
            </g>
            <!-- Row 2 -->
            <g id="s3Row2" transform="translate(175, 285)">
              <rect width="430" height="110" rx="24" fill="#EEF2F6"/>
              <circle cx="58" cy="55" r="28" fill="#E2A83E"/>
              <text x="58" y="65" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="26" font-weight="700" fill="#0B1B2E">2</text>
              <text x="110" y="65" font-family="Inter, sans-serif" font-size="32" font-weight="700" fill="#162436">2. Grab backpack</text>
            </g>
            <!-- Row 3 -->
            <g id="s3Row3" transform="translate(175, 425)">
              <rect width="430" height="110" rx="24" fill="#EEF2F6"/>
              <circle cx="58" cy="55" r="28" fill="#CBD5E1"/>
              <text x="58" y="65" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="26" font-weight="700" fill="#162436">3</text>
              <text x="110" y="65" font-family="Inter, sans-serif" font-size="32" font-weight="700" fill="#475569">3. Head to car</text>
            </g>
          </svg>
        </div>
        <div class="tip-card tip-card-light" id="s3Card">
          <div class="tip-pill">TIP 02</div>
          <div class="tip-title">Give One Instruction at a Time</div>
          <div class="tip-desc">Short, single-step prompts prevent overwhelm and help your child succeed.</div>
        </div>
      </div>
    </div>

    <!-- SCENE 4: Tip 03 — Co-Regulate, Don't Escalate -->
    <div class="scene" id="scene4">
      <div class="wrap">
        <div class="serif-display headline-lg" style="color:#162436;">Lend Your <span class="coral-italic">Calm</span></div>
        <div class="clipart-stage stage-cream" id="s4Art">
          <svg width="780" height="680" viewBox="0 0 780 680">
            <!-- Animated Breathing Halo -->
            <circle id="s4Halo2" cx="390" cy="340" r="240" fill="rgba(226, 168, 62, 0.16)"/>
            <circle id="s4Halo1" cx="390" cy="340" r="185" fill="rgba(194, 99, 78, 0.18)"/>
            <!-- Parent & Child Calm Clip-Art -->
            <g transform="translate(310, 350)">
              <!-- Parent -->
              <rect x="-60" y="-10" width="120" height="170" rx="45" fill="#162436"/>
              <circle cx="0" cy="-75" r="58" fill="#F4C7A1"/>
              <path d="M-58,-85 Q0,-150 58,-85 Z" fill="#2A1E1A"/>
              <path d="M-18,-55 Q0,-42 18,-55" stroke="#162436" stroke-width="5" stroke-linecap="round" fill="none"/>
            </g>
            <g transform="translate(475, 400)">
              <!-- Child -->
              <rect x="-46" y="-5" width="92" height="125" rx="34" fill="#E2A83E"/>
              <circle cx="0" cy="-58" r="46" fill="#F4C7A1"/>
              <path d="M-46,-65 Q0,-118 46,-65 Z" fill="#2A1E1A"/>
              <path d="M-14,-42 Q0,-32 14,-42" stroke="#162436" stroke-width="5" stroke-linecap="round" fill="none"/>
            </g>
            <!-- Heart floating above -->
            <path id="s4Heart" d="M390,175 C390,150 355,140 345,165 C335,190 390,220 390,220 C390,220 445,190 435,165 C425,140 390,150 390,175 Z" fill="#C2634E"/>
          </svg>
        </div>
        <div class="tip-card tip-card-dark" id="s4Card">
          <div class="tip-pill">TIP 03</div>
          <div class="tip-title">Lower Your Voice &amp; Slow Down</div>
          <div class="tip-desc">A calm parent regulates a racing nervous system faster than shouting ever can.</div>
        </div>
      </div>
    </div>

    <!-- SCENE 5: Website Link & Closing CTA -->
    <div class="scene" id="scene5">
      <div class="wrap">
        <div class="s5-card" id="s5Card">
          <div class="s5-avatar-row">
            <img class="s5-avatar" src="${profileImg}" />
            <div class="s5-logo-pill"><img src="${logoImg}" /></div>
          </div>
          <div class="serif-display" style="font-size:108px;color:#FAF6F0;line-height:1.0;">Support That <span class="gold-italic">Fits</span> Your Child.</div>
          <div class="sub-lg" style="color:rgba(250,246,240,0.88);max-width:820px;">
            Read the full Parent Guide &amp; book 1-on-1 Child Psychology support:
          </div>
          <div class="s5-cta" id="s5Cta">rabbiapsychologist.com</div>
          <div class="s5-link-note">/blog/understanding-adhd-and-hyperactivity-in-children</div>
        </div>
      </div>
    </div>

    <script>
      const TL = ${JSON.stringify(TL)};
      function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
      function cubicBezier(p1x, p1y, p2x, p2y) {
        return function(t) {
          if (t <= 0) return 0; if (t >= 1) return 1;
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
      function prog(t, t0, t1, easeFn) { return easeFn(clamp((t - t0) / Math.max(0.0001, t1 - t0), 0, 1)); }
      function sp(t, startSec, cfg) {
        const dt = t - startSec; if (dt <= 0) return 0;
        const { damping = 14, stiffness = 140, mass = 0.8 } = cfg;
        const w0 = Math.sqrt(stiffness / mass);
        const zeta = damping / (2 * Math.sqrt(stiffness * mass));
        if (zeta < 1) {
          const wd = w0 * Math.sqrt(1 - zeta * zeta);
          return 1 - Math.exp(-zeta * w0 * dt) * (Math.cos(wd * dt) + (zeta * w0 / wd) * Math.sin(wd * dt));
        }
        return 1 - Math.exp(-w0 * dt) * (1 + w0 * dt);
      }

      window.renderFrame = function(frameIdx) {
        const t = frameIdx / TL.fps;
        const dx = (t * 8) % 32, dy = (t * 6) % 32;
        document.getElementById('bgDots').style.transform = 'translate(' + dx.toFixed(2) + 'px,' + dy.toFixed(2) + 'px)';
        document.getElementById('navyDots').style.transform = 'translate(' + dx.toFixed(2) + 'px,' + dy.toFixed(2) + 'px)';

        // Navy curtain in Scene 2+3 (3.5..10.8) and Scene 5 (14.0..18.0)
        const navIn1 = prog(t, 3.45, 3.90, easeInOut);
        const navOut1 = prog(t, 10.45, 10.90, easeInOut);
        const navIn2 = prog(t, 13.95, 14.40, easeInOut);
        const navyAlpha = clamp(navIn1 * (1 - navOut1) + navIn2, 0, 1);
        document.getElementById('navyCurtain').style.opacity = navyAlpha.toFixed(3);
        document.getElementById('navyDots').style.opacity = (navyAlpha * 0.9).toFixed(3);

        document.getElementById('progressBar').style.width = ((t / TL.duration) * 100).toFixed(2) + '%';
        document.getElementById('hudLabel').style.color = navyAlpha > 0.5 ? '#FAF6F0' : '#162436';

        let active = 0, label = 'PARENT GUIDE · HYPERACTIVITY';
        if (t >= TL.s5.enter) { active = 4; label = 'RABBIA ASHRAF · PSYCHOLOGIST'; }
        else if (t >= TL.s4.enter) { active = 3; label = 'TIP 03 · CO-REGULATION'; }
        else if (t >= TL.s3.enter) { active = 2; label = 'TIP 02 · CLARITY'; }
        else if (t >= TL.s2.enter) { active = 1; label = 'TIP 01 · MOVEMENT'; }
        document.getElementById('hudText').textContent = label;
        for (let i = 0; i < 5; i++) document.getElementById('dot' + i).className = 'c-dot' + (i === active ? ' active' : '');

        // Scene 1
        const s1 = document.getElementById('scene1');
        if (t <= TL.s1.exitEnd) {
          const ex = prog(t, TL.s1.exitStart, TL.s1.exitEnd, easeIn);
          s1.style.opacity = (1 - ex).toFixed(3);
          s1.style.transform = 'translateY(' + (-ex * 50).toFixed(1) + 'px)';
          const bounce = Math.abs(Math.sin(t * 4.2)) * 28;
          document.getElementById('s1Kid').setAttribute('transform', 'translate(390, ' + (390 - bounce).toFixed(1) + ')');
          document.getElementById('s1Shadow').setAttribute('rx', (140 - bounce * 1.1).toFixed(1));
          const rot = Math.sin(t * 6.0) * 18;
          document.getElementById('s1Star1').setAttribute('transform', 'translate(150, 170) rotate(' + (t * 45).toFixed(1) + ')');
          document.getElementById('s1Star2').setAttribute('transform', 'translate(630, 210) rotate(' + (-t * 55).toFixed(1) + ')');
          document.getElementById('s1Star3').setAttribute('transform', 'translate(580, ' + (440 + rot).toFixed(1) + ')');
        } else { s1.style.opacity = '0'; }

        // Scene 2
        const s2 = document.getElementById('scene2');
        if (t >= TL.s2.enter && t <= TL.s2.exitEnd) {
          const ent = prog(t, TL.s2.enter, TL.s2.enter + 0.35, easeOut);
          const ex = prog(t, TL.s2.exitStart, TL.s2.exitEnd, easeIn);
          s2.style.opacity = (ent * (1 - ex)).toFixed(3);
          s2.style.transform = 'translateY(' + (-ex * 50).toFixed(1) + 'px)';
          const lt = t - TL.s2.enter;
          const jump = Math.abs(Math.sin(lt * 5.0)) * 24;
          document.getElementById('s2Kid').setAttribute('transform', 'translate(390, ' + (355 - jump).toFixed(1) + ')');
          const dash = 1540 * (1 - clamp(lt / 3.5, 0, 1));
          document.getElementById('s2Ring').setAttribute('stroke-dashoffset', dash.toFixed(1));
          const cSp = sp(t, TL.s2.card, { damping: 14, stiffness: 150, mass: 0.8 });
          document.getElementById('s2Card').style.transform = 'translateY(' + ((1 - cSp) * 40).toFixed(1) + 'px)';
        } else { s2.style.opacity = '0'; }

        // Scene 3
        const s3 = document.getElementById('scene3');
        if (t >= TL.s3.enter && t <= TL.s3.exitEnd) {
          const ent = prog(t, TL.s3.enter, TL.s3.enter + 0.35, easeOut);
          const ex = prog(t, TL.s3.exitStart, TL.s3.exitEnd, easeIn);
          s3.style.opacity = (ent * (1 - ex)).toFixed(3);
          s3.style.transform = 'translateY(' + (-ex * 50).toFixed(1) + 'px)';
          const r1 = sp(t, TL.s3.enter + 0.15, { damping: 12, stiffness: 190 });
          const r2 = sp(t, TL.s3.enter + 0.45, { damping: 12, stiffness: 190 });
          const r3 = sp(t, TL.s3.enter + 0.75, { damping: 12, stiffness: 190 });
          document.getElementById('s3Row1').setAttribute('transform', 'translate(' + (175 + (1 - r1) * 45).toFixed(1) + ', 145)');
          document.getElementById('s3Row2').setAttribute('transform', 'translate(' + (175 + (1 - r2) * 45).toFixed(1) + ', 285)');
          document.getElementById('s3Row3').setAttribute('transform', 'translate(' + (175 + (1 - r3) * 45).toFixed(1) + ', 425)');
          const cSp = sp(t, TL.s3.card, { damping: 14, stiffness: 150, mass: 0.8 });
          document.getElementById('s3Card').style.transform = 'translateY(' + ((1 - cSp) * 40).toFixed(1) + 'px)';
        } else { s3.style.opacity = '0'; }

        // Scene 4
        const s4 = document.getElementById('scene4');
        if (t >= TL.s4.enter && t <= TL.s4.exitEnd) {
          const ent = prog(t, TL.s4.enter, TL.s4.enter + 0.35, easeOut);
          const ex = prog(t, TL.s4.exitStart, TL.s4.exitEnd, easeIn);
          s4.style.opacity = (ent * (1 - ex)).toFixed(3);
          s4.style.transform = 'translateY(' + (-ex * 50).toFixed(1) + 'px)';
          const breath = Math.sin((t - TL.s4.enter) * 2.2) * 26;
          document.getElementById('s4Halo1').setAttribute('r', (185 + breath).toFixed(1));
          document.getElementById('s4Halo2').setAttribute('r', (240 + breath * 1.3).toFixed(1));
          const cSp = sp(t, TL.s4.card, { damping: 14, stiffness: 150, mass: 0.8 });
          document.getElementById('s4Card').style.transform = 'translateY(' + ((1 - cSp) * 40).toFixed(1) + 'px)';
        } else { s4.style.opacity = '0'; }

        // Scene 5
        const s5 = document.getElementById('scene5');
        if (t >= TL.s5.enter) {
          const ent = prog(t, TL.s5.enter, TL.s5.enter + 0.4, easeOut);
          s5.style.opacity = ent.toFixed(3);
          const ctaSp = sp(t, TL.s5.cta, { damping: 9, stiffness: 200, mass: 0.75 });
          document.getElementById('s5Cta').style.transform = 'scale(' + (0.88 + 0.12 * ctaSp).toFixed(4) + ')';
        } else { s5.style.opacity = '0'; }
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

  // Save 5 keyframe previews for user approval
  const checks = [
    { idx: 20,  name: 'hyper_check_s1.jpg' },
    { idx: 150, name: 'hyper_check_s2.jpg' },
    { idx: 255, name: 'hyper_check_s3.jpg' },
    { idx: 360, name: 'hyper_check_s4.jpg' },
    { idx: 480, name: 'hyper_check_s5.jpg' }
  ];
  for (const c of checks) {
    fs.copyFileSync(
      path.join(tempDir, `frame_${String(c.idx).padStart(4, '0')}.jpg`),
      path.join(artifactDir, 'scratch', c.name)
    );
  }

  await browser.close();

  const ffmpegPath = require('../social-media-automation-engine/node_modules/ffmpeg-static');
  const outMp4 = path.join(assetsDir, 'Hyperactivity_Parent_Tips_Reel.mp4');
  const webMp4 = path.join(assetsDir, 'Hyperactivity_Parent_Tips_Reel_web.mp4');
  const artifactMp4 = path.join(artifactDir, 'Hyperactivity_Parent_Tips_Reel.mp4');

  console.log('Compiling H.264 MP4 + web-optimized MP4...');
  execFileSync(ffmpegPath, [
    '-y', '-framerate', String(TL.fps),
    '-i', path.join(tempDir, 'frame_%04d.jpg'),
    '-i', wavPath,
    '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-level', '4.1',
    '-crf', '18', '-preset', 'medium', '-c:a', 'aac', '-b:a', '192k',
    '-shortest', '-movflags', '+faststart', outMp4
  ], { stdio: 'inherit' });

  execFileSync(ffmpegPath, [
    '-y', '-i', outMp4,
    '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '24', '-preset', 'fast',
    '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', webMp4
  ], { stdio: 'inherit' });

  fs.copyFileSync(outMp4, artifactMp4);
  console.log(`SUCCESS! Saved MP4s to assets & artifact dir.`);
  fs.rmSync(tempDir, { recursive: true, force: true });
})();
