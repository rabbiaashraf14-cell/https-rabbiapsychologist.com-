const { chromium } = require('../social-media-automation-engine/node_modules/playwright');
const { execFileSync } = require('child_process');
const path = require('path');
const fs = require('fs');

function toBase64(filePath) {
  if (!fs.existsSync(filePath)) throw new Error(`Missing image: ${filePath}`);
  const ext = path.extname(filePath).toLowerCase() === '.png' ? 'png' : 'jpeg';
  return `data:image/${ext};base64,${fs.readFileSync(filePath).toString('base64')}`;
}

// 7-scene timeline (21.0s @ 30fps = 630 frames)
const TL = {
  fps: 30,
  duration: 21.0,
  bpm: 120,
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

// Sensational 120 BPM Cinematic Emotional-Build Soundtrack
function generateSensationalAudioWav(outPath, tl) {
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

  const beatSec = 60 / tl.bpm; // 0.50s per beat
  // Emotional cinematic progression: Dm9 -> Bbmaj7 -> Fmaj7 -> Csus4 -> Dm9 -> Bbmaj7 -> Fmaj7
  const chords = [
    { start: 0.0,  end: 3.15,  bass: 73.42,  freqs: [146.83, 220.00, 261.63, 329.63] },
    { start: 2.95, end: 6.15,  bass: 58.27,  freqs: [116.54, 174.61, 220.00, 293.66] },
    { start: 5.95, end: 9.15,  bass: 87.31,  freqs: [174.61, 220.00, 261.63, 329.63] },
    { start: 8.95, end: 12.15, bass: 65.41,  freqs: [130.81, 196.00, 261.63, 349.23] },
    { start: 11.95, end: 15.15, bass: 73.42, freqs: [146.83, 220.00, 261.63, 329.63] },
    { start: 14.95, end: 18.15, bass: 58.27, freqs: [116.54, 174.61, 220.00, 293.66] },
    { start: 17.95, end: 21.0,  bass: 87.31, freqs: [174.61, 220.00, 261.63, 349.23] }
  ];

  // Soaring arpeggio notes (high shimmer)
  const arp = [587.33, 659.25, 880.00, 1046.50, 880.00, 659.25, 523.25, 783.99];

  let rng = 98765;
  function noise() {
    rng = (rng * 16807) % 2147483647;
    return (rng / 2147483647) * 2 - 1;
  }

  for (let i = 0; i < numSamples; i++) {
    const t = i / sampleRate;
    let masterEnv = 1.0;
    if (t < 0.25) masterEnv = t / 0.25;
    if (t > tl.duration - 1.0) masterEnv = Math.max(0, (tl.duration - t) / 1.0);

    const beatPos = t / beatSec;
    const beatIdx = Math.floor(beatPos);
    const bt = (beatPos - beatIdx) * beatSec;

    // Cinematic energy curve: builds up from 0s -> full drop at 6s & 18s
    const energy = 0.55 + 0.45 * Math.min(1, t / 6.0);
    const sidechain = 0.30 + 0.70 * Math.min(1, bt / 0.16);

    // 1. Rich Sidechained Supersaw Pad + Deep Sub-Bass
    let pad = 0, bass = 0;
    for (const c of chords) {
      if (t >= c.start && t <= c.end) {
        let env = 1.0;
        if (t - c.start < 0.28) env = (t - c.start) / 0.28;
        if (c.end - t < 0.28) env = Math.min(env, (c.end - t) / 0.28);
        for (const f of c.freqs) {
          pad += Math.sin(2 * Math.PI * f * t) * 0.065 * env * sidechain;
          pad += Math.sin(2 * Math.PI * (f * 1.0045) * t) * 0.04 * env * sidechain;
          pad += Math.sin(2 * Math.PI * (f * 2) * t) * 0.022 * env * sidechain * energy;
        }
        bass += Math.sin(2 * Math.PI * c.bass * t) * 0.24 * env * sidechain;
      }
    }

    // 2. Driving Kick + Cinematic Snare/Clap + 16th Hi-Hat
    let drums = 0;
    if (bt < 0.17) {
      const fKick = 140 * Math.exp(-bt * 26) + 45;
      drums += Math.sin(2 * Math.PI * fKick * bt) * Math.exp(-bt * 13) * 0.44 * energy;
    }
    if (beatIdx % 2 === 1 && bt < 0.14) {
      drums += (noise() * 0.8 + Math.sin(2 * Math.PI * 820 * bt) * 0.2) * Math.exp(-bt * 22) * 0.25 * energy;
    }
    const sixteenth = t / (beatSec / 4);
    const st16 = (sixteenth - Math.floor(sixteenth)) * (beatSec / 4);
    if (st16 < 0.03) {
      const hAmp = (Math.floor(sixteenth) % 2 === 1) ? 0.09 : 0.045;
      drums += noise() * Math.exp(-st16 * 100) * hAmp * energy;
    }

    // 3. Soaring Shimmer Arp + Scene Impact Hits
    const eighth = t / (beatSec / 2);
    const step8 = Math.floor(eighth);
    const et = (eighth - step8) * (beatSec / 2);
    const fA = arp[step8 % arp.length];
    const arpEnv = Math.exp(-et * 9.5) * Math.min(1, et / 0.004);
    const arpMain = (Math.sin(2 * Math.PI * fA * et) + 0.35 * Math.sin(4 * Math.PI * fA * et)) * arpEnv * 0.15;

    const prevF = arp[(step8 + arp.length - 1) % arp.length];
    const arpEcho = Math.sin(2 * Math.PI * prevF * et) * Math.exp(-et * 6.5) * 0.07;

    // Cinematic sub-boom + shimmer hit on each scene transition (0, 3, 6, 9, 12, 15, 18s)
    let impact = 0;
    for (const sc of tl.scenes) {
      const dt = t - sc.start;
      if (dt >= 0 && dt < 0.55) {
        impact += Math.sin(2 * Math.PI * (90 * Math.exp(-dt * 8) + 42) * dt) * Math.exp(-dt * 6) * 0.25;
        impact += noise() * Math.exp(-dt * 12) * 0.08;
      }
    }

    const mixL = (pad + bass + drums + arpMain + arpEcho * 0.4 + impact) * masterEnv * 0.72;
    const mixR = (pad + bass + drums * 0.96 + arpMain * 0.86 + arpEcho + impact) * masterEnv * 0.72;
    const lInt = Math.max(-32767, Math.min(32767, Math.floor(mixL * 32767)));
    const rInt = Math.max(-32767, Math.min(32767, Math.floor(mixR * 32767)));
    const off = 44 + i * 4;
    buffer.writeInt16LE(lInt, off);
    buffer.writeInt16LE(rInt, off + 2);
  }
  fs.writeFileSync(outPath, buffer);
}

// Website Color Schemes from src/styles/tokens.css
const THEMES = {
  navy: {
    name: 'Clinical Navy & Terracotta Gold',
    darkBg: 'radial-gradient(circle at 55% 42%, #13355B 0%, #0A233F 100%)',
    darkSolid: '#0A233F',
    creamBg: 'radial-gradient(circle at 50% 45%, #FAF7F2 0%, #F4EFEB 100%)',
    creamSolid: '#FAF7F2',
    inkLight: '#FAF7F2',
    inkDark: '#0A233F',
    accent: '#E29D62',
    accentDeep: '#C27850'
  },
  sage: {
    name: 'Botanical Green & Warm Ivory',
    darkBg: 'radial-gradient(circle at 55% 42%, #3C6E5A 0%, #1F473A 100%)',
    darkSolid: '#2F6352',
    creamBg: 'radial-gradient(circle at 50% 45%, #FAF7F2 0%, #EBF3EE 100%)',
    creamSolid: '#FAF7F2',
    inkLight: '#FAF7F2',
    inkDark: '#18222C',
    accent: '#E29D62',
    accentDeep: '#C27850'
  }
};

function buildReelHtml(logoImg, theme) {
  return `<!DOCTYPE html>
  <html>
  <head>
    <meta charset="utf-8">
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Plus+Jakarta+Sans:wght@500;600;700;800&family=JetBrains+Mono:wght@600;700&display=swap');
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body {
        width: 1080px; height: 1920px;
        font-family: 'Plus Jakarta Sans', sans-serif;
        overflow: hidden; position: relative;
        background: ${theme.darkSolid};
      }
      .slide {
        position: absolute; inset: 0;
        padding: 155px 64px 145px 64px;
        display: flex; flex-direction: column; justify-content: space-between;
        opacity: 0;
      }
      .theme-dark { background: ${theme.darkBg}; color: ${theme.inkLight}; }
      .theme-cream { background: ${theme.creamBg}; color: ${theme.inkDark}; }

      .header-row { display: flex; align-items: center; justify-content: space-between; }
      .brand-pill {
        background: rgba(250, 247, 242, 0.96);
        padding: 10px 18px; border-radius: 16px; display: inline-flex; align-items: center;
      }
      .brand-pill img { height: 48px; width: auto; }
      .slide-num-pill {
        background: rgba(0, 0, 0, 0.35); color: #FAF7F2;
        padding: 10px 20px; border-radius: 999px;
        font-family: 'JetBrains Mono', monospace; font-size: 21px; font-weight: 700;
      }
      .eyebrow {
        font-family: 'JetBrains Mono', monospace;
        font-size: 21px; font-weight: 700; letter-spacing: 0.22em;
        text-transform: uppercase; color: ${theme.accent};
      }
      .eyebrow-dark { color: ${theme.accentDeep}; }
      .h1 { font-size: 98px; font-weight: 800; line-height: 1.03; letter-spacing: -0.025em; }
      .serif-italic {
        font-family: 'Instrument Serif', serif; font-style: italic;
        font-weight: 400; font-size: 48px; line-height: 1.24;
      }
      .gold { color: ${theme.accent}; }
      .footer-row {
        display: flex; align-items: center; justify-content: space-between;
        font-family: 'JetBrains Mono', monospace; font-size: 21px; opacity: 0.82;
      }
      .progress-track {
        width: 78%; height: 8px; border-radius: 999px;
        background: rgba(255,255,255,0.18); overflow: hidden; margin-top: 14px;
      }
      .progress-fill { height: 100%; background: ${theme.accent}; border-radius: 999px; }

      .stat-badge {
        display: inline-flex; align-items: center; gap: 18px;
        background: rgba(255, 255, 255, 0.09);
        border: 1.5px solid rgba(226, 157, 98, 0.5);
        border-radius: 22px; padding: 20px 28px;
      }
      .stat-badge-light {
        display: inline-flex; align-items: center; gap: 18px;
        background: ${theme.darkSolid}; color: #FAF7F2;
        border-radius: 22px; padding: 20px 28px;
      }
      .stat-num { font-size: 54px; font-weight: 800; color: ${theme.accent}; line-height: 1; }
      .stat-label { font-size: 25px; font-weight: 600; line-height: 1.3; }

      .pill-row { display: flex; flex-wrap: wrap; gap: 14px; }
      .pill-solid { padding: 15px 28px; border-radius: 999px; font-size: 23px; font-weight: 700; }
      .pill-cream { background: #FAF7F2; color: ${theme.inkDark}; }
      .pill-navy { background: ${theme.darkSolid}; color: #FAF7F2; }
      .pill-outline {
        padding: 15px 28px; border-radius: 999px; font-size: 23px; font-weight: 600;
        border: 1.5px solid rgba(250,247,242,0.45); color: #FAF7F2;
      }

      .strike-box {
        background: rgba(0, 0, 0, 0.24);
        border: 1px solid rgba(255,255,255,0.14);
        border-radius: 26px; padding: 34px 36px;
        display: flex; flex-direction: column; gap: 22px;
      }
      .strike-row { position: relative; align-self: flex-start; }
      .strike-text { font-size: 36px; font-weight: 700; color: rgba(250, 247, 242, 0.55); }
      .strike-line {
        position: absolute; left: 0; top: 52%; height: 4px;
        background: ${theme.accent}; border-radius: 4px; width: 0%;
      }

      .cta-btn {
        align-self: flex-start; background: ${theme.accent}; color: #0A233F;
        padding: 24px 52px; border-radius: 999px; font-size: 32px; font-weight: 800;
        box-shadow: 0 18px 44px rgba(226, 157, 98, 0.4);
      }
      .two-cards { display: flex; gap: 20px; }
      .cream-card {
        flex: 1; background: #FAF7F2; color: #0A233F;
        border-radius: 24px; padding: 30px 26px;
        display: flex; flex-direction: column; gap: 10px;
      }
      .cream-card-title { font-size: 29px; font-weight: 800; line-height: 1.2; }
      .cream-card-sub { font-size: 22px; font-weight: 500; opacity: 0.8; line-height: 1.35; }
    </style>
  </head>
  <body>

    <!-- SLIDE 1: Hook + Live Orbital Rings & Progress -->
    <div class="slide theme-dark" id="s1">
      <div class="header-row">
        <div class="brand-pill"><img src="${logoImg}"/></div>
        <div class="slide-num-pill">1/7</div>
      </div>
      <div style="position:relative;display:flex;flex-direction:column;gap:24px;">
        <svg id="s1Rings" style="position:absolute;right:-60px;top:-40px;opacity:0.22;pointer-events:none;" width="540" height="540" viewBox="0 0 540 540">
          <circle cx="270" cy="270" r="245" fill="none" stroke="#FAF7F2" stroke-width="2" stroke-dasharray="8 10"/>
          <circle cx="270" cy="270" r="170" fill="none" stroke="${theme.accent}" stroke-width="2" stroke-dasharray="5 8"/>
        </svg>
        <div class="eyebrow">THE NEW YEAR STARTS NOW</div>
        <div class="h1">Don't wait for<br/>January.</div>
        <div id="s1Year" style="font-size:190px;font-weight:800;line-height:0.92;color:${theme.accent};letter-spacing:-0.03em;">2027</div>
        <div class="serif-italic">Enter the year as a calmer, more<br/>connected parent.</div>
        <div>
          <div class="eyebrow" style="font-size:18px;color:rgba(250,247,242,0.8);">UPDATING YOUR APPROACH · <span id="p1Pct">0%</span></div>
          <div class="progress-track"><div class="progress-fill" id="p1Bar" style="width:0%;"></div></div>
        </div>
      </div>
      <div class="footer-row"><span>rabbiapsychologist.com</span><span style="color:${theme.accent};">01 / 07 &rarr;</span></div>
    </div>

    <!-- SLIDE 2: Moving Orbital Loop + Real Stat -->
    <div class="slide theme-dark" id="s2">
      <div class="header-row">
        <div class="brand-pill"><img src="${logoImg}"/></div>
        <div class="slide-num-pill">2/7</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:24px;">
        <div class="h1">Every January,<br/>the same promise.</div>
        <div style="display:flex;justify-content:center;padding:8px 0;">
          <svg width="450" height="450" viewBox="0 0 450 450">
            <circle cx="225" cy="225" r="200" fill="none" stroke="rgba(250,247,242,0.24)" stroke-width="2"/>
            <circle id="s2Inner" cx="225" cy="225" r="150" fill="none" stroke="rgba(250,247,242,0.24)" stroke-width="1.5" stroke-dasharray="5 6"/>
            <text x="225" y="60" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="19" fill="rgba(250,247,242,0.75)" letter-spacing="4">JANUARY</text>
            <text x="225" y="172" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="17" fill="${theme.accent}" letter-spacing="3">ON REPEAT</text>
            <text x="225" y="226" text-anchor="middle" font-family="Instrument Serif, serif" font-style="italic" font-size="40" fill="#FAF7F2">same triggers</text>
            <text x="225" y="274" text-anchor="middle" font-family="Instrument Serif, serif" font-style="italic" font-size="40" fill="#FAF7F2">same reactions</text>
            <text x="225" y="402" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="19" fill="rgba(250,247,242,0.75)" letter-spacing="4">DECEMBER</text>
            <circle id="orbDot" cx="385" cy="110" r="16" fill="${theme.accent}"/>
          </svg>
        </div>
        <div class="stat-badge">
          <div class="stat-num" id="s2Stat">1 in 5</div>
          <div class="stat-label">children experience attention, emotional, or behavioral challenges that need tailored support.</div>
        </div>
      </div>
      <div class="footer-row"><span>rabbiapsychologist.com</span><span style="color:${theme.accent};">02 / 07</span></div>
    </div>

    <!-- SLIDE 3: Animated S-Curve + WHO Stat (Cream) -->
    <div class="slide theme-cream" id="s3">
      <div class="header-row">
        <div class="brand-pill" style="background:rgba(10,35,63,0.06);"><img src="${logoImg}"/></div>
        <div class="slide-num-pill">3/7</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:30px;">
        <div class="h1">The calendar<br/>changes by itself.</div>
        <div style="display:flex;align-items:center;gap:34px;">
          <div style="width:270px;height:270px;border-radius:36px;background:${theme.darkSolid};display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 24px 55px rgba(10,35,63,0.2);">
            <div style="font-family:'JetBrains Mono',monospace;font-size:20px;color:rgba(250,247,242,0.75);letter-spacing:0.2em;">JAN 2027</div>
            <div style="font-size:122px;font-weight:800;color:${theme.accent};line-height:1;">01</div>
          </div>
          <div style="flex:1;display:flex;flex-direction:column;gap:14px;">
            <div class="eyebrow eyebrow-dark" style="font-size:19px;">YOUR STRATEGY</div>
            <svg width="460" height="140" viewBox="0 0 460 140">
              <circle cx="16" cy="110" r="9" fill="${theme.inkDark}"/>
              <path id="s3Curve" d="M16,110 L210,110 C275,110 290,32 345,32 L445,32" fill="none" stroke="${theme.inkDark}" stroke-width="6" stroke-linecap="round" stroke-dasharray="520" stroke-dashoffset="520"/>
              <circle id="s3Tip" cx="16" cy="110" r="11" fill="${theme.accentDeep}"/>
            </svg>
            <div style="font-size:24px;font-weight:700;opacity:0.88;">Stays flat until you understand what drives behavior.</div>
          </div>
        </div>
        <div class="stat-badge-light">
          <div class="stat-num" id="s3Count">0%</div>
          <div class="stat-label">of lifelong mental health &amp; behavioral patterns emerge before age 14 (WHO).</div>
        </div>
      </div>
      <div class="footer-row" style="color:${theme.inkDark};"><span>rabbiapsychologist.com</span><span>03 / 07</span></div>
    </div>

    <!-- SLIDE 4: Animated Strikethrough + Progress + Stat (Dark) -->
    <div class="slide theme-dark" id="s4">
      <div class="header-row">
        <div class="brand-pill"><img src="${logoImg}"/></div>
        <div class="slide-num-pill">4/7</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:26px;">
        <div class="eyebrow">START THE UPDATE</div>
        <div class="h1">Behavior &amp;<br/>Parent Guidance</div>
        <div class="serif-italic">Evidence-based strategies for ADHD, meltdowns &amp; calm homes.</div>
        <div class="strike-box">
          <div class="strike-row">
            <div class="strike-text">Shouting just to be heard</div>
            <div class="strike-line" id="stLine1"></div>
          </div>
          <div class="strike-row">
            <div class="strike-text">Exhausting homework battles</div>
            <div class="strike-line" id="stLine2"></div>
          </div>
          <div class="progress-track" style="width:100%;margin-top:6px;"><div class="progress-fill" id="p4Bar" style="width:0%;"></div></div>
        </div>
        <div class="stat-badge">
          <div class="stat-num">80%+</div>
          <div class="stat-label">of families report calmer evenings with structured visual routines.</div>
        </div>
        <div class="pill-row">
          <div class="pill-solid pill-cream">1-on-1 Online</div>
          <div class="pill-solid pill-cream">Custom Home Plans</div>
          <div class="pill-outline">Global Telehealth</div>
        </div>
      </div>
      <div class="footer-row"><span>rabbiapsychologist.com</span><span style="color:${theme.accent};">04 / 07</span></div>
    </div>

    <!-- SLIDE 5: Moving Constellation Particles + Early Intervention Stat (Cream) -->
    <div class="slide theme-cream" id="s5">
      <div class="header-row">
        <div class="brand-pill" style="background:rgba(10,35,63,0.06);"><img src="${logoImg}"/></div>
        <div class="slide-num-pill">5/7</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:26px;">
        <div class="eyebrow eyebrow-dark">UNDERSTAND THEIR MIND</div>
        <div class="h1">Child ADHD &amp;<br/>Autism Clarity</div>
        <div class="serif-italic">Living Well with a Restless, Busy Mind</div>
        <div style="height:190px;border-radius:26px;background:${theme.darkSolid};position:relative;overflow:hidden;">
          <svg width="952" height="190" viewBox="0 0 952 190">
            <circle id="pt1" cx="130" cy="115" r="12" fill="${theme.accent}"/>
            <circle id="pt2" cx="240" cy="58" r="14" fill="#FAF7F2"/>
            <circle id="pt3" cx="420" cy="48" r="11" fill="#FAF7F2" opacity="0.8"/>
            <circle id="pt4" cx="570" cy="95" r="13" fill="${theme.accent}"/>
            <circle id="pt5" cx="710" cy="60" r="12" fill="#FAF7F2"/>
            <circle id="pt6" cx="835" cy="128" r="14" fill="${theme.accent}"/>
          </svg>
        </div>
        <div class="stat-badge-light">
          <div class="stat-num">2x</div>
          <div class="stat-label">faster school &amp; emotional progress when neurodevelopmental support starts early.</div>
        </div>
        <div class="pill-row">
          <div class="pill-solid pill-navy">ADOS-2 &amp; ADHD</div>
          <div class="pill-solid pill-navy">School &amp; IEP Support</div>
        </div>
      </div>
      <div class="footer-row" style="color:${theme.inkDark};"><span>rabbiapsychologist.com</span><span>05 / 07</span></div>
    </div>

    <!-- SLIDE 6: Breathing Halo + Qur'an 13:11 (Dark) -->
    <div class="slide theme-dark" id="s6">
      <div class="header-row">
        <div class="brand-pill"><img src="${logoImg}"/></div>
        <div class="slide-num-pill">6/7</div>
      </div>
      <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;position:relative;padding:60px 20px;gap:30px;">
        <svg style="position:absolute;inset:0;margin:auto;opacity:0.28;" width="700" height="700" viewBox="0 0 700 700">
          <circle id="s6HaloOut" cx="350" cy="350" r="320" fill="none" stroke="#FAF7F2" stroke-width="1.5"/>
          <circle id="s6HaloIn" cx="350" cy="350" r="230" fill="rgba(226,157,98,0.10)"/>
        </svg>
        <div style="font-size:50px;color:${theme.accent};font-weight:700;direction:rtl;">إِنَّ اللَّهَ لَا يُغَيِّرُ مَا بِقَوْمٍ حَتَّىٰ يُغَيِّرُوا مَا بِأَنفُسِهِمْ</div>
        <div class="serif-italic" style="font-size:54px;max-width:800px;">Allah does not change the condition of a people until they change what is within themselves.</div>
        <div class="eyebrow" style="font-size:21px;">QUR'AN 13:11</div>
      </div>
      <div class="footer-row"><span>rabbiapsychologist.com</span><span style="color:${theme.accent};">06 / 07</span></div>
    </div>

    <!-- SLIDE 7: Closing CTA with Parallax Watermark (Dark) -->
    <div class="slide theme-dark" id="s7">
      <div class="header-row">
        <div class="brand-pill"><img src="${logoImg}"/></div>
        <div class="slide-num-pill">7/7</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:28px;position:relative;">
        <div id="s7Wm" style="position:absolute;right:-30px;bottom:-40px;font-size:340px;font-weight:800;color:rgba(255,255,255,0.05);line-height:0.85;pointer-events:none;">2027</div>
        <div class="h1" style="font-size:112px;">Start now.</div>
        <div class="serif-italic gold" style="font-size:54px;">Enter 2027 already changed.</div>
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
        <div class="cta-btn" id="s7Cta">Book today</div>
        <div style="font-size:27px;font-weight:700;line-height:1.5;">
          www.rabbiapsychologist.com<br/>
          <span style="opacity:0.88;font-weight:600;">psychologistrabbia@gmail.com</span>
        </div>
      </div>
      <div class="footer-row"><span>Save &amp; share with a parent who needs this.</span><span style="color:${theme.accent};">07 / 07</span></div>
    </div>

    <script>
      const TL = ${JSON.stringify(TL)};
      function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
      function prog(t, t0, t1) { return clamp((t - t0) / Math.max(0.001, t1 - t0), 0, 1); }

      window.renderFrame = function(frameIdx) {
        const t = frameIdx / TL.fps;
        for (let i = 0; i < 7; i++) {
          const sc = TL.scenes[i];
          const el = document.getElementById('s' + (i + 1));
          if (t >= sc.start && t <= sc.end) {
            const ent = i === 0 ? 1 : prog(t, sc.start, sc.start + 0.35);
            const ex = i === 6 ? 0 : prog(t, sc.end - 0.30, sc.end);
            el.style.opacity = (ent * (1 - ex)).toFixed(3);
            const lt = t - sc.start;

            if (i === 0) {
              const p = Math.round(clamp(lt / 2.2, 0, 1) * 82);
              document.getElementById('p1Bar').style.width = p + '%';
              document.getElementById('p1Pct').textContent = p + '%';
              document.getElementById('s1Rings').style.transform = 'rotate(' + (lt * 16).toFixed(1) + 'deg)';
              document.getElementById('s1Year').style.transform = 'scale(' + (1 + 0.025 * Math.sin(lt * 2.5)).toFixed(4) + ')';
            } else if (i === 1) {
              const ang = lt * 1.45 - 0.6;
              document.getElementById('orbDot').setAttribute('cx', (225 + Math.cos(ang) * 200).toFixed(1));
              document.getElementById('orbDot').setAttribute('cy', (225 + Math.sin(ang) * 200).toFixed(1));
              document.getElementById('s2Inner').setAttribute('transform', 'rotate(' + (lt * 20).toFixed(1) + ' 225 225)');
            } else if (i === 2) {
              const draw = clamp(lt / 1.8, 0, 1);
              document.getElementById('s3Curve').setAttribute('stroke-dashoffset', (520 * (1 - draw)).toFixed(1));
              document.getElementById('s3Tip').setAttribute('cx', (16 + draw * 429).toFixed(1));
              document.getElementById('s3Tip').setAttribute('cy', (draw < 0.45 ? 110 : (draw > 0.72 ? 32 : 110 - ((draw - 0.45) / 0.27) * 78)).toFixed(1));
              document.getElementById('s3Count').textContent = Math.round(clamp(lt / 1.5, 0, 1) * 50) + '%';
            } else if (i === 3) {
              document.getElementById('stLine1').style.width = (clamp((lt - 0.35) / 0.6, 0, 1) * 100).toFixed(1) + '%';
              document.getElementById('stLine2').style.width = (clamp((lt - 0.75) / 0.6, 0, 1) * 100).toFixed(1) + '%';
              document.getElementById('p4Bar').style.width = (clamp(lt / 2.2, 0, 1) * 85).toFixed(1) + '%';
            } else if (i === 4) {
              document.getElementById('pt1').setAttribute('cy', (115 + Math.sin(lt * 3.1) * 18).toFixed(1));
              document.getElementById('pt2').setAttribute('cy', (58 + Math.cos(lt * 2.6) * 16).toFixed(1));
              document.getElementById('pt3').setAttribute('cy', (48 + Math.sin(lt * 3.8 + 1) * 15).toFixed(1));
              document.getElementById('pt4').setAttribute('cy', (95 + Math.cos(lt * 2.9 + 2) * 18).toFixed(1));
              document.getElementById('pt5').setAttribute('cy', (60 + Math.sin(lt * 3.4 + 3) * 15).toFixed(1));
              document.getElementById('pt6').setAttribute('cy', (128 + Math.cos(lt * 2.7 + 4) * 18).toFixed(1));
            } else if (i === 5) {
              const b = Math.sin(lt * 2.4) * 22;
              document.getElementById('s6HaloIn').setAttribute('r', (230 + b).toFixed(1));
              document.getElementById('s6HaloOut').setAttribute('r', (320 + b * 0.8).toFixed(1));
            } else if (i === 6) {
              document.getElementById('s7Wm').style.transform = 'translateX(' + (-lt * 14).toFixed(1) + 'px)';
              document.getElementById('s7Cta').style.transform = 'scale(' + (1 + 0.04 * Math.sin(lt * 4.5)).toFixed(4) + ')';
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

async function renderVariant(browser, ffmpeg, logoImg, wavPath, themeKey, outFilename) {
  const convId = '2970c83f-8514-4380-9711-0a2163902d1d';
  const artifactDir = `C:\\Users\\rabbi\\.gemini\\antigravity\\brain\\${convId}`;
  const assetsDir = path.resolve('social-media-automation-engine', 'assets');
  const tempDir = path.join(artifactDir, 'scratch', `ny_frames_${themeKey}`);
  fs.mkdirSync(tempDir, { recursive: true });

  const page = await browser.newPage();
  await page.setViewportSize({ width: 1080, height: 1920 });
  await page.setContent(buildReelHtml(logoImg, THEMES[themeKey]), { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);

  const totalFrames = Math.round(TL.fps * TL.duration);
  console.log(`Rendering ${themeKey} variant (${totalFrames} frames)...`);
  for (let f = 0; f < totalFrames; f++) {
    await page.evaluate((idx) => window.renderFrame(idx), f);
    await page.screenshot({ path: path.join(tempDir, `frame_${String(f).padStart(4, '0')}.jpg`), type: 'jpeg', quality: 92 });
  }

  // Save 3 keyframe checks for first variant
  if (themeKey === 'navy') {
    [45, 225, 340, 585].forEach((idx, k) => {
      fs.copyFileSync(
        path.join(tempDir, `frame_${String(idx).padStart(4, '0')}.jpg`),
        path.join(artifactDir, 'scratch', `ny_sensational_check_${k + 1}.jpg`)
      );
    });
  }

  await page.close();

  const outMp4 = path.join(assetsDir, outFilename);
  const webMp4 = path.join(assetsDir, outFilename.replace('.mp4', '_web.mp4'));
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

  fs.copyFileSync(outMp4, path.join(artifactDir, outFilename));
  fs.rmSync(tempDir, { recursive: true, force: true });
}

(async () => {
  const convId = '2970c83f-8514-4380-9711-0a2163902d1d';
  const artifactDir = `C:\\Users\\rabbi\\.gemini\\antigravity\\brain\\${convId}`;
  const assetsDir = path.resolve('social-media-automation-engine', 'assets');
  const logoImg = toBase64(path.join(assetsDir, 'official_logo.png'));
  const ffmpeg = require('../social-media-automation-engine/node_modules/ffmpeg-static');

  // Remove old versions first as requested
  ['New_Year_2027_Mindset_Reel.mp4', 'New_Year_2027_Mindset_Reel_web.mp4'].forEach(f => {
    const p = path.join(assetsDir, f);
    if (fs.existsSync(p)) fs.unlinkSync(p);
  });

  const wavPath = path.join(artifactDir, 'scratch', 'sensational_120bpm.wav');
  generateSensationalAudioWav(wavPath, TL);

  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  await renderVariant(browser, ffmpeg, logoImg, wavPath, 'navy', 'New_Year_2027_Mindset_Reel.mp4');
  await renderVariant(browser, ffmpeg, logoImg, wavPath, 'sage', 'New_Year_2027_Mindset_Reel_SageEdition.mp4');
  await browser.close();

  console.log('SUCCESS! Both website-themed moving Reels with sensational 120 BPM audio are ready.');
})();
