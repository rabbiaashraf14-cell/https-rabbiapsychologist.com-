const { chromium } = require('../social-media-automation-engine/node_modules/playwright');
const { execFileSync } = require('child_process');
const path = require('path');
const fs = require('fs');

function toBase64(filePath) {
  if (!fs.existsSync(filePath)) throw new Error(`Missing image: ${filePath}`);
  const ext = path.extname(filePath).toLowerCase() === '.png' ? 'png' : 'jpeg';
  return `data:image/${ext};base64,${fs.readFileSync(filePath).toString('base64')}`;
}

const TL = {
  fps: 30,
  duration: 18.0,
  bpm: 120,
  scenes: [
    { start: 0.0,  end: 3.75 },
    { start: 3.55, end: 7.35 },
    { start: 7.15, end: 10.95 },
    { start: 10.75, end: 14.55 },
    { start: 14.35, end: 18.0 }
  ]
};

function generateAudioWav(outPath, tl) {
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

  const beatSec = 60 / tl.bpm;
  const chords = [
    { start: 0.0,   end: 3.75,  bass: 73.42, freqs: [146.83, 220.00, 261.63, 329.63] },
    { start: 3.55,  end: 7.35,  bass: 58.27, freqs: [116.54, 174.61, 220.00, 293.66] },
    { start: 7.15,  end: 10.95, bass: 87.31, freqs: [174.61, 220.00, 261.63, 329.63] },
    { start: 10.75, end: 14.55, bass: 65.41, freqs: [130.81, 196.00, 261.63, 349.23] },
    { start: 14.35, end: 18.0,  bass: 87.31, freqs: [174.61, 220.00, 261.63, 349.23] }
  ];
  const arp = [587.33, 659.25, 880.00, 1046.50, 880.00, 659.25, 523.25, 783.99];

  let rng = 42424;
  function noise() {
    rng = (rng * 16807) % 2147483647;
    return (rng / 2147483647) * 2 - 1;
  }

  for (let i = 0; i < numSamples; i++) {
    const t = i / sampleRate;
    let masterEnv = 1.0;
    if (t < 0.25) masterEnv = t / 0.25;
    if (t > tl.duration - 0.9) masterEnv = Math.max(0, (tl.duration - t) / 0.9);

    const beatPos = t / beatSec;
    const beatIdx = Math.floor(beatPos);
    const bt = (beatPos - beatIdx) * beatSec;
    const energy = 0.55 + 0.45 * Math.min(1, t / 5.0);
    const sidechain = 0.30 + 0.70 * Math.min(1, bt / 0.16);

    let pad = 0, bass = 0;
    for (const c of chords) {
      if (t >= c.start && t <= c.end) {
        let env = 1.0;
        if (t - c.start < 0.28) env = (t - c.start) / 0.28;
        if (c.end - t < 0.28) env = Math.min(env, (c.end - t) / 0.28);
        for (const f of c.freqs) {
          pad += Math.sin(2 * Math.PI * f * t) * 0.065 * env * sidechain;
          pad += Math.sin(2 * Math.PI * (f * 1.004) * t) * 0.035 * env * sidechain;
        }
        bass += Math.sin(2 * Math.PI * c.bass * t) * 0.22 * env * sidechain;
      }
    }

    let drums = 0;
    if (bt < 0.16) {
      const fKick = 135 * Math.exp(-bt * 26) + 45;
      drums += Math.sin(2 * Math.PI * fKick * bt) * Math.exp(-bt * 14) * 0.42 * energy;
    }
    if (beatIdx % 2 === 1 && bt < 0.13) {
      drums += (noise() * 0.8 + Math.sin(2 * Math.PI * 820 * bt) * 0.2) * Math.exp(-bt * 24) * 0.23 * energy;
    }

    const eighth = t / (beatSec / 2);
    const step8 = Math.floor(eighth);
    const et = (eighth - step8) * (beatSec / 2);
    const fA = arp[step8 % arp.length];
    const arpMain = (Math.sin(2 * Math.PI * fA * et) + 0.3 * Math.sin(4 * Math.PI * fA * et)) * Math.exp(-et * 9.5) * 0.14;

    const mixL = (pad + bass + drums + arpMain) * masterEnv * 0.7;
    const mixR = (pad + bass + drums * 0.96 + arpMain * 0.88) * masterEnv * 0.7;
    const off = 44 + i * 4;
    buffer.writeInt16LE(Math.max(-32767, Math.min(32767, Math.floor(mixL * 32767))), off);
    buffer.writeInt16LE(Math.max(-32767, Math.min(32767, Math.floor(mixR * 32767))), off + 2);
  }
  fs.writeFileSync(outPath, buffer);
}

const THEMES = {
  navy: {
    darkBg: 'radial-gradient(circle at 55% 42%, #13355B 0%, #0A233F 100%)',
    darkSolid: '#0A233F',
    creamBg: 'radial-gradient(circle at 50% 45%, #FAF7F2 0%, #F4EFEB 100%)',
    inkLight: '#FAF7F2',
    inkDark: '#0A233F',
    accent: '#E29D62',
    accentDeep: '#C27850'
  },
  sage: {
    darkBg: 'radial-gradient(circle at 55% 42%, #3C6E5A 0%, #1F473A 100%)',
    darkSolid: '#2F6352',
    creamBg: 'radial-gradient(circle at 50% 45%, #FAF7F2 0%, #EBF3EE 100%)',
    inkLight: '#FAF7F2',
    inkDark: '#18222C',
    accent: '#E29D62',
    accentDeep: '#C27850'
  }
};

function buildReelHtml(logoImg, profileImg, cfg) {
  const theme = THEMES[cfg.theme || 'navy'];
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
        overflow: hidden; position: relative; background: ${theme.darkSolid};
      }
      .slide {
        position: absolute; inset: 0;
        padding: 72px 56px 68px 56px;
        display: flex; flex-direction: column; justify-content: space-between;
        gap: 24px;
        opacity: 0;
      }
      .theme-dark { background: ${theme.darkBg}; color: ${theme.inkLight}; }
      .theme-cream { background: ${theme.creamBg}; color: ${theme.inkDark}; }
      .header-row { display: flex; align-items: center; justify-content: space-between; }
      .brand-pill { background: rgba(250, 247, 242, 0.96); padding: 10px 18px; border-radius: 16px; display: inline-flex; }
      .brand-pill img { height: 50px; width: auto; }
      .slide-num-pill {
        background: rgba(0, 0, 0, 0.35); color: #FAF7F2;
        padding: 10px 22px; border-radius: 999px;
        font-family: 'JetBrains Mono', monospace; font-size: 23px; font-weight: 700;
      }
      .eyebrow {
        font-family: 'JetBrains Mono', monospace; font-size: 24px; font-weight: 700;
        letter-spacing: 0.2em; text-transform: uppercase; color: ${theme.accent};
      }
      .eyebrow-dark { color: ${theme.accentDeep}; }
      .h1 { font-size: 112px; font-weight: 800; line-height: 1.0; letter-spacing: -0.025em; }
      .serif-italic { font-family: 'Instrument Serif', serif; font-style: italic; font-size: 54px; line-height: 1.2; }
      .footer-row {
        display: flex; align-items: center; justify-content: space-between;
        font-family: 'JetBrains Mono', monospace; font-size: 23px; opacity: 0.85;
      }
      .stat-card {
        background: rgba(255,255,255,0.08); border: 1.5px solid rgba(226,157,98,0.45);
        border-radius: 26px; padding: 34px 36px; display: flex; flex-direction: column; gap: 14px;
      }
      .stat-card-dark {
        background: ${theme.darkSolid}; color: #FAF7F2;
        border-radius: 26px; padding: 36px 38px; display: flex; flex-direction: column; gap: 14px;
      }
      .stat-big { font-size: 92px; font-weight: 800; color: ${theme.accent}; line-height: 1; }
      .stat-desc { font-size: 34px; font-weight: 600; line-height: 1.32; }
      .tip-box {
        border-radius: 28px; padding: 36px 38px;
        background: #FAF7F2; color: ${theme.inkDark};
        display: flex; flex-direction: column; gap: 14px;
        box-shadow: 0 20px 50px rgba(0,0,0,0.22);
      }
      .pictorial-stage {
        flex: 1; min-height: 480px; border-radius: 32px;
        display: flex; align-items: center; justify-content: center;
        overflow: hidden; position: relative;
      }
      .stage-dark { background: rgba(255,255,255,0.06); border: 1.5px solid rgba(226,157,98,0.32); }
      .stage-light { background: #FFFFFF; border: 1.5px solid rgba(10,35,63,0.10); box-shadow: 0 18px 45px rgba(10,35,63,0.08); }
      .tip-title { font-size: 44px; font-weight: 800; line-height: 1.18; }
      .tip-body { font-size: 34px; font-weight: 500; line-height: 1.32; opacity: 0.9; }
      .cta-btn {
        align-self: flex-start; background: ${theme.accent}; color: #0A233F;
        padding: 26px 56px; border-radius: 999px; font-size: 36px; font-weight: 800;
      }
      .avatar { width: 140px; height: 140px; border-radius: 50%; object-fit: cover; border: 4px solid ${theme.accent}; }
    </style>
  </head>
  <body>
    <!-- 1/5: Hook -->
    <div class="slide theme-dark" id="s1">
      <div class="header-row"><div class="brand-pill"><img src="${logoImg}"/></div><div class="slide-num-pill">1/5</div></div>
      <div style="display:flex;flex-direction:column;gap:22px;flex:1;justify-content:center;">
        <div class="eyebrow">${cfg.eyebrow}</div>
        <div class="h1">${cfg.hookTitle}</div>
        <div class="serif-italic" style="color:${theme.accent};">${cfg.hookSub}</div>
        <div class="pictorial-stage stage-dark">${cfg.art1}</div>
        <div class="stat-card" style="padding:28px 32px;">
          <div style="display:flex;align-items:baseline;gap:20px;">
            <div class="stat-big" style="font-size:74px;flex-shrink:0;" id="s1Stat">${cfg.statNum}</div>
            <div class="stat-desc" style="font-size:32px;">${cfg.statDesc}</div>
          </div>
        </div>
      </div>
      <div class="footer-row"><span>rabbiapsychologist.com</span><span style="color:${theme.accent};">01 / 05 &rarr;</span></div>
    </div>

    <!-- 2/5: Why It Happens (Cream) -->
    <div class="slide theme-cream" id="s2">
      <div class="header-row"><div class="brand-pill" style="background:rgba(10,35,63,0.06);"><img src="${logoImg}"/></div><div class="slide-num-pill">2/5</div></div>
      <div style="display:flex;flex-direction:column;gap:24px;flex:1;justify-content:center;">
        <div class="eyebrow eyebrow-dark">WHAT'S REALLY HAPPENING</div>
        <div class="h1">${cfg.whyTitle}</div>
        <div class="pictorial-stage stage-light">${cfg.art2}</div>
        <div class="stat-card-dark" style="padding:30px 34px;">
          <div class="eyebrow" style="font-size:20px;">CLINICAL INSIGHT</div>
          <div class="stat-desc" style="font-size:34px;">${cfg.whyInsight}</div>
        </div>
      </div>
      <div class="footer-row" style="color:${theme.inkDark};"><span>rabbiapsychologist.com</span><span>02 / 05</span></div>
    </div>

    <!-- 3/5: Actionable Tip 1 (Dark) -->
    <div class="slide theme-dark" id="s3">
      <div class="header-row"><div class="brand-pill"><img src="${logoImg}"/></div><div class="slide-num-pill">3/5</div></div>
      <div style="display:flex;flex-direction:column;gap:24px;flex:1;justify-content:center;">
        <div class="eyebrow">PRACTICAL SHIFT · 01</div>
        <div class="h1">${cfg.tip1Head}</div>
        <div class="pictorial-stage stage-dark">${cfg.art3}</div>
        <div class="tip-box">
          <div class="tip-title">${cfg.tip1Title}</div>
          <div class="tip-body">${cfg.tip1Body}</div>
        </div>
      </div>
      <div class="footer-row"><span>rabbiapsychologist.com</span><span style="color:${theme.accent};">03 / 05</span></div>
    </div>

    <!-- 4/5: Actionable Tip 2 (Cream) -->
    <div class="slide theme-cream" id="s4">
      <div class="header-row"><div class="brand-pill" style="background:rgba(10,35,63,0.06);"><img src="${logoImg}"/></div><div class="slide-num-pill">4/5</div></div>
      <div style="display:flex;flex-direction:column;gap:24px;flex:1;justify-content:center;">
        <div class="eyebrow eyebrow-dark">PRACTICAL SHIFT · 02</div>
        <div class="h1">${cfg.tip2Head}</div>
        <div class="pictorial-stage stage-light">${cfg.art4}</div>
        <div class="stat-card-dark" style="padding:32px 36px;">
          <div class="tip-title" style="color:${theme.accent};">${cfg.tip2Title}</div>
          <div class="stat-desc" style="font-size:34px;">${cfg.tip2Body}</div>
        </div>
      </div>
      <div class="footer-row" style="color:${theme.inkDark};"><span>rabbiapsychologist.com</span><span>04 / 05</span></div>
    </div>

    <!-- 5/5: Website CTA (Dark) -->
    <div class="slide theme-dark" id="s5">
      <div class="header-row"><div class="brand-pill"><img src="${logoImg}"/></div><div class="slide-num-pill">5/5</div></div>
      <div style="display:flex;flex-direction:column;gap:28px;">
        <img class="avatar" src="${profileImg}"/>
        <div class="h1">Read the Full<br/>Parent Guide.</div>
        <div class="serif-italic" style="color:${theme.accent};">Evidence-based child psychology, tailored to your home.</div>
        <div class="cta-btn" id="s5Cta">rabbiapsychologist.com</div>
        <div style="font-family:'JetBrains Mono',monospace;font-size:22px;opacity:0.85;">${cfg.blogPath}</div>
      </div>
      <div class="footer-row"><span>Save &amp; share with a parent who needs this.</span><span style="color:${theme.accent};">05 / 05</span></div>
    </div>

    <script>
      const TL = ${JSON.stringify(TL)};
      function clamp(x,a,b){return Math.max(a,Math.min(b,x));}
      function prog(t,t0,t1){return clamp((t-t0)/Math.max(0.001,t1-t0),0,1);}
      window.renderFrame = function(frameIdx) {
        const t = frameIdx / TL.fps;
        for (let i = 0; i < 5; i++) {
          const sc = TL.scenes[i];
          const el = document.getElementById('s' + (i + 1));
          if (t >= sc.start && t <= sc.end) {
            const ent = i === 0 ? 1 : prog(t, sc.start, sc.start + 0.35);
            const ex = i === 4 ? 0 : prog(t, sc.end - 0.30, sc.end);
            el.style.opacity = (ent * (1 - ex)).toFixed(3);
            const lt = t - sc.start;
            // Drive universal movable pictorial elements by class/id if present
            const bob = document.getElementById('mvBob' + (i + 1));
            if (bob) bob.setAttribute('transform', 'translate(0, ' + (Math.sin(lt * 4.2) * 14).toFixed(1) + ')');
            const spin = document.getElementById('mvSpin' + (i + 1));
            if (spin) spin.setAttribute('transform', 'rotate(' + (lt * 38).toFixed(1) + ' 450 205)');
            const bar = document.getElementById('mvBar' + (i + 1));
            if (bar) bar.setAttribute('width', (clamp(lt / 2.2, 0, 1) * 420).toFixed(1));
            const ring = document.getElementById('mvRing' + (i + 1));
            if (ring) ring.setAttribute('stroke-dashoffset', (628 * (1 - clamp(lt / 2.6, 0, 1))).toFixed(1));
            if (i === 4) document.getElementById('s5Cta').style.transform = 'scale(' + (1 + 0.035 * Math.sin(lt * 4.5)).toFixed(4) + ')';
          } else { el.style.opacity = '0'; }
        }
      };
    </script>
  </body>
  </html>`;
}

const SAMPLES = [
  {
    id: 'sample_sensory_vs_adhd',
    outName: 'Sample_01_Sensory_vs_ADHD_Reel.mp4',
    theme: 'navy',
    eyebrow: 'SENSORY OR ADHD?',
    hookTitle: "Can't Sit Still?",
    hookSub: 'Is it sensory seeking—or ADHD hyperactivity?',
    statNum: '1 in 6',
    statDesc: 'children show sensory processing differences that look like "bad behavior" on the surface.',
    art1: `<svg width="900" height="410" viewBox="0 0 900 410">
      <rect x="130" y="250" width="210" height="22" rx="10" fill="#E29D62" opacity="0.7"/>
      <rect x="155" y="272" width="16" height="90" fill="#FAF7F2" opacity="0.5"/>
      <rect x="295" y="272" width="16" height="90" fill="#FAF7F2" opacity="0.5"/>
      <g id="mvBob1"><g transform="translate(560,210)">
        <circle cx="0" cy="-75" r="46" fill="#F4C7A1"/><path d="M-46,-82 Q0,-135 46,-82 Z" fill="#2A1E1A"/>
        <rect x="-42" y="-24" width="84" height="96" rx="28" fill="#E29D62"/>
        <path d="M-42,-8 L-95,-58" stroke="#F4C7A1" stroke-width="18" stroke-linecap="round"/>
        <path d="M42,-8 L95,-58" stroke="#F4C7A1" stroke-width="18" stroke-linecap="round"/>
        <path d="M-22,72 L-38,135" stroke="#FAF7F2" stroke-width="18" stroke-linecap="round"/>
        <path d="M22,72 L45,128" stroke="#FAF7F2" stroke-width="18" stroke-linecap="round"/>
      </g></g>
      <g id="mvSpin1"><circle cx="450" cy="205" r="155" fill="none" stroke="#E29D62" stroke-width="2" stroke-dasharray="8 12" opacity="0.45"/></g>
    </svg>`,
    whyTitle: 'Movement Is<br/>Information.',
    whySub: 'Their nervous system is looking for input to feel grounded.',
    whyInsight: 'Sensory seekers crave heavy work & pressure; ADHD hyperactivity reflects fast dopamine-seeking.',
    art2: `<svg width="900" height="410" viewBox="0 0 900 410">
      <text x="120" y="125" font-family="JetBrains Mono" font-size="22" font-weight="700" fill="#0A233F">SENSORY INPUT NEED</text>
      <rect x="120" y="145" width="660" height="36" rx="18" fill="#E6DFD3"/>
      <rect id="mvBar2" x="120" y="145" width="120" height="36" rx="18" fill="#C27850"/>
      <text x="120" y="255" font-family="JetBrains Mono" font-size="22" font-weight="700" fill="#0A233F">DOPAMINE / MOVEMENT DRIVE</text>
      <rect x="120" y="275" width="660" height="36" rx="18" fill="#E6DFD3"/>
      <rect x="120" y="275" width="520" height="36" rx="18" fill="#0A233F"/>
    </svg>`,
    tip1Head: 'Offer Heavy<br/>Work First',
    tip1Title: 'Wall Pushes & Carrying Books',
    tip1Body: 'Proprioceptive input calms a restless body in 3 minutes flat.',
    art3: `<svg width="900" height="410" viewBox="0 0 900 410">
      <rect x="650" y="55" width="44" height="300" rx="12" fill="#E29D62" opacity="0.85"/>
      <g id="mvBob3"><g transform="translate(480,220)">
        <circle cx="0" cy="-68" r="44" fill="#F4C7A1"/><path d="M-44,-75 Q0,-125 44,-75 Z" fill="#2A1E1A"/>
        <rect x="-38" y="-20" width="76" height="94" rx="26" fill="#C27850"/>
        <path d="M38,0 L165,-12" stroke="#F4C7A1" stroke-width="18" stroke-linecap="round"/>
        <path d="M-18,74 L-58,140" stroke="#FAF7F2" stroke-width="18" stroke-linecap="round"/>
        <path d="M18,74 L35,140" stroke="#FAF7F2" stroke-width="18" stroke-linecap="round"/>
      </g></g>
      <rect x="150" y="255" width="140" height="32" rx="8" fill="#FAF7F2"/>
      <rect x="165" y="218" width="120" height="32" rx="8" fill="#E29D62"/>
    </svg>`,
    tip2Head: 'Swap Lectures<br/>for Visuals',
    tip2Title: 'Show, Don’t Repeat',
    tip2Body: 'A 2-step visual cue reduces overwhelm and builds independence.',
    art4: `<svg width="900" height="410" viewBox="0 0 900 410">
      <rect x="160" y="75" width="580" height="115" rx="24" fill="#FAF7F2" stroke="#0A233F" stroke-width="3"/>
      <circle cx="230" cy="132" r="28" fill="#10B981"/><path d="M216,132 L226,142 L246,120" stroke="#FFF" stroke-width="7" fill="none" stroke-linecap="round"/>
      <text x="285" y="142" font-family="Plus Jakarta Sans" font-size="32" font-weight="700" fill="#0A233F">1. 3-Min Wall Push Break</text>
      <g id="mvBob4"><rect x="160" y="220" width="580" height="115" rx="24" fill="#0A233F"/>
      <circle cx="230" cy="277" r="28" fill="#E29D62"/><text x="230" y="287" text-anchor="middle" font-family="JetBrains Mono" font-size="26" font-weight="700" fill="#0A233F">2</text>
      <text x="285" y="287" font-family="Plus Jakarta Sans" font-size="32" font-weight="700" fill="#FAF7F2">2. Start 10-Min Task</text></g>
    </svg>`,
    blogPath: '/blog/sensory-seeking-vs-adhd-hyperactivity-cant-sit-still'
  },
  {
    id: 'sample_restraint_collapse',
    outName: 'Sample_02_After_School_Collapse_Reel.mp4',
    theme: 'sage',
    eyebrow: 'AFTER-SCHOOL MELTDOWNS',
    hookTitle: 'Angel at School,<br/>Meltdown at Home?',
    hookSub: 'This has a clinical name: Restraint Collapse.',
    statNum: '6+ hrs',
    statDesc: 'of masking, sitting still, and following rules drains a child’s emotional battery.',
    art1: `<svg width="900" height="410" viewBox="0 0 900 410">
      <rect x="140" y="120" width="240" height="170" rx="24" fill="#FAF7F2" opacity="0.9"/>
      <polygon points="120,125 260,45 400,125" fill="#E29D62"/>
      <text x="260" y="218" text-anchor="middle" font-family="JetBrains Mono" font-size="26" font-weight="700" fill="#1F473A">SCHOOL</text>
      <rect x="460" y="135" width="300" height="130" rx="24" fill="none" stroke="#FAF7F2" stroke-width="8"/>
      <rect x="760" y="175" width="22" height="50" rx="6" fill="#FAF7F2"/>
      <g id="mvBob1"><rect x="476" y="151" width="65" height="98" rx="12" fill="#C27850"/></g>
      <text x="610" y="310" text-anchor="middle" font-family="JetBrains Mono" font-size="24" font-weight="700" fill="#E29D62">BATTERY: 12%</text>
    </svg>`,
    whyTitle: 'Home Is Their<br/>Safe Harbor.',
    whySub: 'They release all day’s held-in stress where they feel safest.',
    whyInsight: 'It is not disrespect—it is an exhausted nervous system finally exhaling.',
    art2: `<svg width="900" height="410" viewBox="0 0 900 410">
      <g id="mvBob2"><circle cx="450" cy="205" r="145" fill="#EBF3EE"/>
      <polygon points="290,200 450,75 610,200" fill="#2F6352"/>
      <rect x="330" y="200" width="240" height="145" rx="16" fill="#FAF7F2" stroke="#2F6352" stroke-width="6"/>
      <path d="M450,245 C450,225 420,218 412,238 C404,258 450,285 450,285 C450,285 496,258 488,238 C480,218 450,225 450,245 Z" fill="#C27850"/></g>
    </svg>`,
    tip1Head: 'Create a 15-Min<br/>Decompression Zone',
    tip1Title: 'No Questions, Just Snack & Quiet',
    tip1Body: 'Wait 15–20 minutes before asking "How was school?" or starting homework.',
    art3: `<svg width="900" height="410" viewBox="0 0 900 410">
      <circle cx="450" cy="205" r="145" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="18"/>
      <circle id="mvRing3" cx="450" cy="205" r="100" fill="none" stroke="#E29D62" stroke-width="18" stroke-linecap="round" stroke-dasharray="628" stroke-dashoffset="150" transform="rotate(-90 450 205)"/>
      <text x="450" y="218" text-anchor="middle" font-family="JetBrains Mono" font-size="38" font-weight="700" fill="#FAF7F2">15 MIN</text>
    </svg>`,
    tip2Head: 'Lower Sensory<br/>Demands',
    tip2Title: 'Dim Lights + Water + Movement',
    tip2Body: 'Refill their sensory tank before expecting cooperation.',
    art4: `<svg width="900" height="410" viewBox="0 0 900 410">
      <rect x="180" y="130" width="540" height="120" rx="28" fill="#EBF3EE" stroke="#2F6352" stroke-width="6"/>
      <rect id="mvBar4" x="195" y="145" width="140" height="90" rx="20" fill="#2F6352"/>
      <text x="450" y="310" text-anchor="middle" font-family="JetBrains Mono" font-size="24" font-weight="700" fill="#2F6352">RECHARGING CALM...</text>
    </svg>`,
    blogPath: '/blog/after-school-restraint-collapse-masking-meltdowns'
  },
  {
    id: 'sample_screen_transitions',
    outName: 'Sample_03_Screen_Transitions_Reel.mp4',
    theme: 'navy',
    eyebrow: 'SCREEN TIME MELTDOWNS',
    hookTitle: 'Tears When the<br/>Screen Turns Off?',
    hookSub: 'Why transitions feel like a crash for ADHD & Autistic brains.',
    statNum: '3x harder',
    statDesc: 'to shift attention when dopamine drops suddenly from a fast-paced screen.',
    art1: `<svg width="900" height="410" viewBox="0 0 900 410">
      <rect x="290" y="65" width="320" height="240" rx="28" fill="#FAF7F2" stroke="#E29D62" stroke-width="6"/>
      <rect x="315" y="90" width="270" height="175" rx="14" fill="#0A233F"/>
      <g id="mvBob1"><polygon points="430,145 430,210 485,177" fill="#E29D62"/></g>
      <text x="450" y="355" text-anchor="middle" font-family="JetBrains Mono" font-size="24" font-weight="700" fill="#E29D62">SUDDEN STOP = CRASH</text>
    </svg>`,
    whyTitle: 'Bridge the<br/>Dopamine Drop.',
    whySub: 'Abruptly snatching the tablet triggers a threat response.',
    whyInsight: 'Predictable warnings + a bridge activity prevent 80% of screen-off battles.',
    art2: `<svg width="900" height="410" viewBox="0 0 900 410">
      <path d="M120,280 Q280,95 450,205 T780,155" fill="none" stroke="#0A233F" stroke-width="10" stroke-linecap="round"/>
      <g id="mvBob2"><circle cx="450" cy="205" r="24" fill="#C27850"/></g>
      <text x="450" y="345" text-anchor="middle" font-family="JetBrains Mono" font-size="24" font-weight="700" fill="#0A233F">SMOOTH TRANSITION BRIDGE</text>
    </svg>`,
    tip1Head: 'Use a Visual<br/>2-Min Warning',
    tip1Title: 'Let Them Finish the Level',
    tip1Body: 'Say: "2 minutes left, then we’re moving to snack." Respecting closure lowers resistance.',
    art3: `<svg width="900" height="410" viewBox="0 0 900 410">
      <circle cx="450" cy="205" r="145" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="18"/>
      <circle id="mvRing3" cx="450" cy="205" r="100" fill="none" stroke="#E29D62" stroke-width="18" stroke-linecap="round" stroke-dasharray="628" stroke-dashoffset="150" transform="rotate(-90 450 205)"/>
      <text x="450" y="218" text-anchor="middle" font-family="JetBrains Mono" font-size="38" font-weight="700" fill="#FAF7F2">2 MIN</text>
    </svg>`,
    tip2Head: 'Offer a Physical<br/>Bridge Activity',
    tip2Title: 'Never Transition to "Nothing"',
    tip2Body: 'Pair screen-off with something tangible: LEGOs, trampoline, or helping cook.',
    art4: `<svg width="900" height="410" viewBox="0 0 900 410">
      <rect x="240" y="210" width="180" height="80" rx="14" fill="#C27850"/>
      <rect x="460" y="210" width="180" height="80" rx="14" fill="#0A233F"/>
      <g id="mvBob4"><rect x="340" y="115" width="200" height="80" rx="14" fill="#E29D62"/>
      <rect x="370" y="95" width="44" height="22" rx="6" fill="#E29D62"/>
      <rect x="466" y="95" width="44" height="22" rx="6" fill="#E29D62"/></g>
      <text x="450" y="345" text-anchor="middle" font-family="JetBrains Mono" font-size="24" font-weight="700" fill="#0A233F">HANDS-ON BRIDGE</text>
    </svg>`,
    blogPath: '/blog/screen-time-transitions-without-tears-adhd-autism'
  }
];

(async () => {
  const convId = '2970c83f-8514-4380-9711-0a2163902d1d';
  const artifactDir = `C:\\Users\\rabbi\\.gemini\\antigravity\\brain\\${convId}`;
  const assetsDir = path.resolve('social-media-automation-engine', 'assets');
  const samplesDir = path.join(assetsDir, 'sample_reels');
  fs.mkdirSync(samplesDir, { recursive: true });

  const logoImg = toBase64(path.join(assetsDir, 'official_logo.png'));
  const profileImg = toBase64(path.join(assetsDir, 'rabbia_ashraf_profile.png'));
  const ffmpeg = require('../social-media-automation-engine/node_modules/ffmpeg-static');

  const wavPath = path.join(artifactDir, 'scratch', 'sample_template_120bpm.wav');
  generateAudioWav(wavPath, TL);

  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const totalFrames = Math.round(TL.fps * TL.duration);

  for (const cfg of SAMPLES) {
    const tempDir = path.join(artifactDir, 'scratch', cfg.id);
    fs.mkdirSync(tempDir, { recursive: true });

    const page = await browser.newPage();
    await page.setViewportSize({ width: 1080, height: 1920 });
    await page.setContent(buildReelHtml(logoImg, profileImg, cfg), { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);

    console.log(`Rendering ${cfg.outName} (${totalFrames} frames)...`);
    for (let f = 0; f < totalFrames; f++) {
      await page.evaluate((idx) => window.renderFrame(idx), f);
      await page.screenshot({ path: path.join(tempDir, `frame_${String(f).padStart(4, '0')}.jpg`), type: 'jpeg', quality: 92 });
    }
    await page.close();

    const outMp4 = path.join(samplesDir, cfg.outName);
    execFileSync(ffmpeg, [
      '-y', '-framerate', String(TL.fps),
      '-i', path.join(tempDir, 'frame_%04d.jpg'), '-i', wavPath,
      '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '21', '-preset', 'fast',
      '-c:a', 'aac', '-b:a', '128k', '-shortest', '-movflags', '+faststart', outMp4
    ], { stdio: 'inherit' });

    fs.copyFileSync(outMp4, path.join(artifactDir, cfg.outName));
    fs.rmSync(tempDir, { recursive: true, force: true });
  }

  await browser.close();
  console.log('SUCCESS! Rendered all 3 sample Reels in social-media-automation-engine/assets/sample_reels/');
})();
