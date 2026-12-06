const { chromium } = require('../social-media-automation-engine/node_modules/playwright');
const { execFileSync } = require('child_process');
const path = require('path');
const fs = require('fs');

function toBase64(filePath) {
  if (!fs.existsSync(filePath)) throw new Error(`Missing asset: ${filePath}`);
  const ext = path.extname(filePath).toLowerCase() === '.png' ? 'png' : 'jpeg';
  return `data:image/${ext};base64,${fs.readFileSync(filePath).toString('base64')}`;
}

(async () => {
  const rootDir = path.resolve(__dirname, '..');
  const assetsDir = path.join(rootDir, 'social-media-automation-engine', 'assets');
  const scratchDir = path.join(rootDir, 'scratch');
  const voiceDir = path.join(scratchDir, 'voice_segments');
  const framesDir = path.join(scratchDir, 'reel_frames_tantrum_meltdown');
  const artifactDir = 'C:\\Users\\rabbi\\.gemini\\antigravity\\brain\\a6e9677e-88a5-42ce-bb2b-62cc83dd8e6c';
  const ffmpegPath = require('../social-media-automation-engine/node_modules/ffmpeg-static');

  fs.mkdirSync(framesDir, { recursive: true });
  fs.mkdirSync(artifactDir, { recursive: true });

  const voiceTimeline = JSON.parse(fs.readFileSync(path.join(voiceDir, 'voice_timeline.json'), 'utf8'));
  const audioMixWav = path.join(voiceDir, 'final_audio_mix.wav');
  const logoBase64 = toBase64(path.join(assetsDir, 'official_logo.png'));

  // Build flat word list & 3-5 word karaoke subtitle chunks
  const allWords = [];
  const subtitleChunks = [];
  for (const seg of voiceTimeline.timeline) {
    let chunk = [];
    for (let i = 0; i < seg.words.length; i++) {
      const w = seg.words[i];
      allWords.push(w);
      chunk.push(w);
      const isLastInSeg = i === seg.words.length - 1;
      const endsSentence = /[.?!,]$/.test(w.word);
      if (chunk.length >= 4 || (chunk.length >= 2 && endsSentence) || isLastInSeg) {
        subtitleChunks.push({
          start: chunk[0].start - 0.04,
          end: chunk[chunk.length - 1].end + 0.16,
          words: chunk
        });
        chunk = [];
      }
    }
  }

  // Extract segment start/end times for exact visual beat locking
  const segs = Object.fromEntries(voiceTimeline.timeline.map(s => [s.id, s]));
  const fps = 30;
  const duration = voiceTimeline.totalDuration;
  const totalFrames = Math.ceil(duration * fps);

  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1080, height: 1920 });

  const html = `<!DOCTYPE html>
  <html>
  <head>
    <meta charset="utf-8">
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&family=JetBrains+Mono:wght@500;700;800&display=swap');
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body {
        width: 1080px;
        height: 1920px;
        background: #071525;
        font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
        color: #F4F1EA;
        overflow: hidden;
        position: relative;
      }

      /* Subtle Blueprint Grid & Vignette */
      .bg-vignette {
        position: absolute;
        inset: 0;
        background: radial-gradient(circle at 50% 42%, #0F2744 0%, #071525 75%, #040D18 100%);
        z-index: 1;
      }
      .bg-grid {
        position: absolute;
        inset: -96px;
        background-image:
          linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px);
        background-size: 48px 48px;
        z-index: 2;
      }
      .bg-grain {
        position: absolute;
        inset: 0;
        opacity: 0.045;
        background-image: radial-gradient(rgba(255,255,255,0.8) 0.7px, transparent 0.7px);
        background-size: 6px 6px;
        z-index: 3;
        pointer-events: none;
      }

      /* Persistent Top Bar */
      .top-chrome {
        position: absolute;
        top: 52px;
        left: 52px;
        right: 52px;
        height: 82px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        border-bottom: 1px solid rgba(255,255,255,0.14);
        padding-bottom: 16px;
        z-index: 60;
      }
      .live-tag {
        display: flex;
        align-items: center;
        gap: 12px;
        font-family: 'JetBrains Mono', monospace;
        font-size: 17px;
        font-weight: 700;
        letter-spacing: 0.14em;
        color: #CBD5E1;
        text-transform: uppercase;
      }
      .live-dot {
        width: 11px;
        height: 11px;
        border-radius: 50%;
        background: #DE5944;
        box-shadow: 0 0 12px rgba(222,89,68,0.85);
      }
      .brand-lockup-top {
        display: flex;
        align-items: center;
        gap: 14px;
      }
      .brand-circle {
        width: 52px;
        height: 52px;
        border-radius: 50%;
        background: #FFFFFF;
        padding: 3px;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 4px 14px rgba(0,0,0,0.35);
      }
      .brand-circle img {
        width: 100%;
        height: 100%;
        border-radius: 50%;
        object-fit: cover;
      }
      .brand-text-top {
        display: flex;
        flex-direction: column;
        line-height: 1.05;
      }
      .brand-text-top .b-main {
        font-size: 21px;
        font-weight: 800;
        letter-spacing: 0.08em;
        color: #FFFFFF;
      }
      .brand-text-top .b-sub {
        font-family: 'JetBrains Mono', monospace;
        font-size: 10.5px;
        font-weight: 600;
        letter-spacing: 0.16em;
        color: #8BA3BC;
        margin-top: 3px;
      }

      /* Main Stage */
      .stage {
        position: absolute;
        top: 168px;
        bottom: 315px;
        left: 56px;
        right: 56px;
        z-index: 20;
      }
      .scene {
        position: absolute;
        inset: 0;
        display: none;
        flex-direction: column;
        justify-content: flex-start;
      }

      /* Signature Typography & Effects */
      .eyebrow-pill {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        padding: 9px 18px;
        border-radius: 4px;
        font-family: 'JetBrains Mono', monospace;
        font-size: 17px;
        font-weight: 800;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        width: fit-content;
      }
      .eyebrow-coral {
        background: rgba(222, 89, 68, 0.18);
        border: 1.5px solid #DE5944;
        color: #FF8C7A;
      }
      .eyebrow-teal {
        background: rgba(47, 155, 176, 0.2);
        border: 1.5px solid #35AFC6;
        color: #7EE0F2;
      }
      .eyebrow-gold {
        background: rgba(226, 180, 106, 0.2);
        border: 1.5px solid #E2B46A;
        color: #F6D89C;
      }

      .hero-headline {
        font-size: 62px;
        font-weight: 800;
        line-height: 1.12;
        letter-spacing: -0.025em;
        color: #F4F1EA;
      }
      .sub-headline {
        font-size: 46px;
        font-weight: 700;
        line-height: 1.18;
        letter-spacing: -0.02em;
        color: #E2E8F0;
      }

      /* Highlight Sweep behind key words */
      .hl-box {
        position: relative;
        display: inline-block;
        padding: 2px 12px 4px 12px;
        z-index: 1;
      }
      .hl-bg {
        position: absolute;
        inset: 0;
        z-index: -1;
        transform-origin: left center;
        border-radius: 4px;
      }

      /* Animated Red Strikethrough */
      .strike-wrap {
        position: relative;
        display: inline-block;
      }
      .strike-line {
        position: absolute;
        left: -4px;
        right: -4px;
        top: 53%;
        height: 7px;
        background: #DE5944;
        border-radius: 4px;
        transform-origin: left center;
        box-shadow: 0 2px 8px rgba(222,89,68,0.5);
      }

      /* Echo / Ghost Trail Typography */
      .echo-container {
        position: relative;
        display: inline-block;
        line-height: 0.96;
        font-weight: 800;
        letter-spacing: -0.03em;
      }
      .echo-layer {
        position: absolute;
        top: 0;
        left: 0;
        color: transparent;
        pointer-events: none;
        user-select: none;
        white-space: nowrap;
      }
      .echo-front {
        position: relative;
        z-index: 10;
        white-space: nowrap;
      }

      /* Specimen Card (Scene 1) */
      .specimen-card {
        width: 100%;
        background: #F4F0E6;
        border-radius: 18px;
        overflow: hidden;
        box-shadow: 0 28px 65px rgba(0,0,0,0.55);
        border: 2px solid rgba(255,255,255,0.22);
        position: relative;
        color: #0E2238;
      }
      .specimen-header {
        background: #102B48;
        color: #FFFFFF;
        padding: 18px 26px;
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .specimen-body {
        padding: 26px 28px 24px 28px;
        display: grid;
        grid-template-columns: 190px 1fr;
        gap: 24px;
        align-items: center;
        position: relative;
      }
      .specimen-watermark {
        position: absolute;
        top: 52%;
        left: 50%;
        transform: translate(-50%, -50%) rotate(-12deg);
        font-family: 'JetBrains Mono', monospace;
        font-size: 64px;
        font-weight: 800;
        letter-spacing: 0.16em;
        color: rgba(222, 89, 68, 0.24);
        pointer-events: none;
        white-space: nowrap;
      }

      /* Chat Bubble Popups (Scene 1) */
      .chat-bubble {
        background: #FFFFFF;
        color: #0F172A;
        border-radius: 22px;
        padding: 18px 24px;
        display: flex;
        align-items: center;
        gap: 16px;
        box-shadow: 0 18px 40px rgba(0,0,0,0.42);
        width: fit-content;
        max-width: 92%;
      }
      .chat-avatar {
        width: 48px;
        height: 48px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 800;
        font-size: 20px;
        color: #FFFFFF;
        flex-shrink: 0;
      }

      /* Split Comparison Cards (Scene 4) */
      .split-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 24px;
        margin-top: 34px;
        height: 670px;
      }
      .state-card {
        border-radius: 14px;
        padding: 32px 26px;
        display: flex;
        flex-direction: column;
        position: relative;
        overflow: hidden;
      }
      .state-tag {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        padding: 11px 22px;
        font-family: 'JetBrains Mono', monospace;
        font-size: 16px;
        font-weight: 800;
        letter-spacing: 0.14em;
        text-transform: uppercase;
      }
      .stamp-badge {
        display: inline-block;
        padding: 8px 14px;
        border: 3px solid #DE5944;
        color: #DE5944;
        font-family: 'JetBrains Mono', monospace;
        font-size: 17px;
        font-weight: 800;
        letter-spacing: 0.08em;
        border-radius: 6px;
        transform: rotate(-6deg);
        width: fit-content;
        background: rgba(222, 89, 68, 0.06);
      }

      /* Trigger Grid Cards (Scene 5) */
      .trigger-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 18px;
        margin-top: 34px;
      }
      .trigger-box {
        background: #0E233A;
        border: 2px solid #2A8C9E;
        border-radius: 12px;
        padding: 28px 12px;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 16px;
        text-align: center;
      }

      /* Calendar Card (Scene 7) */
      .cal-card {
        width: 390px;
        background: #F6F3EC;
        border-radius: 14px;
        overflow: hidden;
        box-shadow: 0 24px 55px rgba(0,0,0,0.45);
        color: #0E2238;
      }
      .cal-header {
        background: #DE5944;
        color: #FFFFFF;
        font-family: 'JetBrains Mono', monospace;
        font-size: 20px;
        font-weight: 800;
        letter-spacing: 0.12em;
        padding: 14px 24px;
      }

      /* Diagonal Transition Wipe */
      .diag-wipe {
        position: absolute;
        top: -150px;
        bottom: -150px;
        width: 1650px;
        z-index: 80;
        pointer-events: none;
        transform: translateX(-2200px) skewX(-15deg);
        box-shadow: 0 0 80px rgba(0,0,0,0.45);
      }

      /* Karaoke Captions */
      .captions-wrap {
        position: absolute;
        bottom: 204px;
        left: 48px;
        right: 48px;
        display: flex;
        justify-content: center;
        z-index: 65;
        pointer-events: none;
      }
      .captions-pill {
        background: rgba(4, 10, 20, 0.84);
        border: 1px solid rgba(255,255,255,0.12);
        border-radius: 14px;
        padding: 12px 24px;
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        align-items: center;
        gap: 8px 10px;
        box-shadow: 0 12px 32px rgba(0,0,0,0.5);
        max-width: 960px;
      }
      .cap-word {
        font-size: 35px;
        font-weight: 800;
        color: #F8FAFC;
        padding: 2px 6px;
        border-radius: 8px;
        line-height: 1.2;
      }
      .cap-word.active {
        background: #2797AC;
        color: #FFFFFF;
        padding: 2px 12px;
        box-shadow: 0 2px 12px rgba(39, 151, 172, 0.5);
      }

      /* Bottom News Ticker */
      .ticker-bar {
        position: absolute;
        bottom: 108px;
        left: 0;
        right: 0;
        height: 54px;
        display: flex;
        align-items: stretch;
        z-index: 60;
        box-shadow: 0 -4px 20px rgba(0,0,0,0.35);
      }
      .ticker-badge {
        background: #DE5944;
        color: #FFFFFF;
        font-family: 'JetBrains Mono', monospace;
        font-size: 16px;
        font-weight: 800;
        letter-spacing: 0.14em;
        padding: 0 24px;
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 2;
        flex-shrink: 0;
      }
      .ticker-track {
        background: #F4EFE6;
        flex: 1;
        overflow: hidden;
        display: flex;
        align-items: center;
        position: relative;
      }
      .ticker-scroll {
        white-space: nowrap;
        font-family: 'JetBrains Mono', monospace;
        font-size: 16.5px;
        font-weight: 800;
        letter-spacing: 0.08em;
        color: #10243A;
        will-change: transform;
      }
      .ticker-scroll span.accent {
        color: #B83A27;
      }
    </style>
  </head>
  <body>
    <div class="bg-vignette"></div>
    <div class="bg-grid" id="bgGrid"></div>
    <div class="bg-grain" id="bgGrain"></div>

    <!-- Top Chrome -->
    <header class="top-chrome">
      <div class="live-tag">
        <span class="live-dot" id="liveDot"></span>
        <span>GUIDE &bull; TANTRUM VS MELTDOWN</span>
      </div>
      <div class="brand-lockup-top">
        <div class="brand-circle">
          <img src="${logoBase64}" alt="Rabbia Psychologist Logo" />
        </div>
        <div class="brand-text-top">
          <span class="b-main">RABBIA</span>
          <span class="b-sub">PSYCHOLOGIST</span>
        </div>
      </div>
    </header>

    <!-- Main Stage -->
    <main class="stage">

      <!-- SCENE 1: HOOK -->
      <section class="scene" id="sc1">
        <div class="eyebrow-pill eyebrow-coral" id="s1_pill" style="margin-bottom: 24px;">
          <span class="live-dot" style="width:9px;height:9px;"></span>
          MELTDOWN &bull; THE REAL CAUSE
        </div>

        <div class="specimen-card" id="s1_card">
          <div class="specimen-header">
            <div>
              <div style="font-family:'JetBrains Mono',monospace;font-size:13px;letter-spacing:0.14em;color:#7EE0F2;">CLINICAL OBSERVATION NOTE</div>
              <div style="font-size:24px;font-weight:800;margin-top:2px;">CHILD REGULATION PROFILE</div>
            </div>
            <div style="text-align:right;font-family:'JetBrains Mono',monospace;font-size:13px;color:#CBD5E1;">
              <div>NICE CG128</div>
              <div>POLYVAGAL MODEL</div>
            </div>
          </div>
          <div class="specimen-body">
            <div class="specimen-watermark">OBSERVATION</div>
            <div style="background:#DFE8F0;border-radius:12px;height:190px;display:flex;flex-direction:column;align-items:center;justify-content:center;border:1px solid #C2D0DF;">
              <svg width="86" height="86" viewBox="0 0 24 24" fill="none" stroke="#102B48" stroke-width="1.6">
                <path d="M12 2a7 7 0 0 0-7 7c0 2.5 1.3 4.7 3.2 6l.8 4h6l.8-4A7 7 0 0 0 12 2Z"/>
                <path d="M9 9h.01M15 9h.01M9.5 13c1 .8 4 .8 5 0"/>
              </svg>
              <div style="font-family:'JetBrains Mono',monospace;font-size:12px;font-weight:800;margin-top:8px;color:#102B48;">BEHAVIOR = SIGNAL</div>
            </div>
            <div style="display:flex;flex-direction:column;gap:12px;">
              <div>
                <div style="font-family:'JetBrains Mono',monospace;font-size:12px;color:#64748B;">PRESENTING SIGN</div>
                <div style="font-size:26px;font-weight:800;color:#0E2238;">SCREAMING &bull; OVERWHELM</div>
              </div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;">
                <div>
                  <div style="font-family:'JetBrains Mono',monospace;font-size:11px;color:#64748B;">COMMON LABEL</div>
                  <div style="font-size:19px;font-weight:700;color:#B83A27;">"Bad Attitude"</div>
                </div>
                <div>
                  <div style="font-family:'JetBrains Mono',monospace;font-size:11px;color:#64748B;">ACTUAL DRIVER</div>
                  <div style="font-size:19px;font-weight:700;color:#146C7E;">Sensory Bucket Full</div>
                </div>
              </div>
              <div style="font-family:'JetBrains Mono',monospace;font-size:12px;color:#475569;border-top:1px solid #DCE3EA;padding-top:8px;">
                BEHAVIOR IS COMMUNICATION &bull; RABBIAPSYCHOLOGIST.COM
              </div>
            </div>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:18px;margin-top:34px;">
          <div class="chat-bubble" id="s1_chat1">
            <div class="chat-avatar" style="background:#2A8C9E;">S</div>
            <div style="flex:1;">
              <div style="font-size:15px;font-weight:700;color:#64748B;">Somebody</div>
              <div style="font-size:29px;font-weight:800;color:#0F172A;">"They're just being manipulative."</div>
            </div>
            <div style="font-size:24px;">&#10084;&#65039;</div>
          </div>

          <div class="chat-bubble" id="s1_chat2" style="margin-left:70px;">
            <div class="chat-avatar" style="background:#3B82F6;">S</div>
            <div style="flex:1;">
              <div style="font-size:15px;font-weight:700;color:#64748B;">Someone else</div>
              <div style="font-size:29px;font-weight:800;color:#0F172A;">"Just give stricter discipline!"</div>
            </div>
            <div style="font-size:24px;">&#10084;&#65039;</div>
          </div>
        </div>

        <div id="s1_echo" style="margin-top:46px;"></div>
      </section>

      <!-- SCENE 2: REVEAL -->
      <section class="scene" id="sc2" style="padding-top:40px;">
        <div class="hero-headline" id="s2_h1" style="font-size:74px;">It is NOT defiance.</div>
        <div id="s2_echo" style="margin-top:34px;"></div>

        <div id="s2_badge" style="margin-top:54px;background:#F4F0E6;border-radius:14px;padding:24px 28px;display:inline-flex;align-items:center;gap:22px;width:fit-content;box-shadow:0 20px 44px rgba(0,0,0,0.4);">
          <img src="${logoBase64}" style="width:76px;height:76px;border-radius:50%;object-fit:cover;border:2px solid #0E2238;" />
          <div>
            <div style="font-family:'JetBrains Mono',monospace;font-size:14px;font-weight:800;color:#146C7E;letter-spacing:0.12em;">NEUROBIOLOGY OF DYSREGULATION</div>
            <div style="font-size:27px;font-weight:800;color:#0E2238;margin-top:3px;">Nervous System Hijack</div>
          </div>
        </div>

        <div class="sub-headline" id="s2_sub" style="margin-top:58px;font-size:52px;line-height:1.28;">
          It has been communication<br/>
          <span class="hl-box" style="margin-top:10px;">
            <span class="hl-bg" id="s2_hl" style="background:#268C9F;"></span>
            <span>the whole time.</span>
          </span>
        </div>
      </section>

      <!-- SCENE 3: SPLIT INTRO -->
      <section class="scene" id="sc3" style="padding-top:44px;">
        <div class="hero-headline" id="s3_h1" style="font-size:66px;line-height:1.2;">
          Let me explain,<br/>
          <span class="hl-box" style="margin-top:8px;">
            <span class="hl-bg" id="s3_hl" style="background:#D9A75A;"></span>
            <span style="color:#081725;">properly. Slowly.</span>
          </span>
        </div>

        <div class="sub-headline" id="s3_sub1" style="margin-top:70px;font-size:50px;">
          You're not seeing<br/>
          <span class="strike-wrap" style="margin-top:6px;">
            <span>one behavior.</span>
            <span class="strike-line" id="s3_strike"></span>
          </span>
        </div>

        <div class="sub-headline" id="s3_sub2" style="margin-top:62px;font-size:50px;">
          You're looking at
        </div>
        <div id="s3_echo" style="margin-top:20px;"></div>
      </section>

      <!-- SCENE 4: TWO BRAIN STATES -->
      <section class="scene" id="sc4" style="padding-top:12px;">
        <div class="hero-headline" id="s4_header" style="font-size:56px;line-height:1.22;">
          <span id="s4_line1">Two brain states.</span><br/>
          <span class="hl-box" style="margin-top:6px;">
            <span class="hl-bg" id="s4_hl" style="background:#268C9F;"></span>
            <span id="s4_line2">Two different responses.</span>
          </span>
        </div>

        <div class="split-grid">
          <!-- CARD 1: TANTRUM -->
          <div class="state-card" id="s4_card1" style="background:#F4F1EA;color:#0E2238;">
            <div class="state-tag" style="background:#102B48;color:#FFFFFF;">STATE 1</div>
            <div style="margin-top:34px;font-size:44px;font-weight:800;line-height:1.1;">Temper<br/>Tantrum</div>
            <div style="margin-top:24px;display:flex;align-items:center;gap:12px;">
              <div style="width:54px;height:54px;border-radius:12px;background:#DCEBF0;display:flex;align-items:center;justify-content:center;">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#146C7E" stroke-width="2.2">
                  <circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/>
                </svg>
              </div>
              <div style="font-family:'JetBrains Mono',monospace;font-size:15px;font-weight:800;color:#146C7E;">GOAL-DRIVEN</div>
            </div>
            <div style="margin-top:26px;font-size:24px;font-weight:700;line-height:1.4;color:#283C52;">
              &bull; Checks if you're watching<br/>
              &bull; Stops if demand is met<br/>
              &bull; Prefrontal cortex online
            </div>
            <div class="stamp-badge" id="s4_stamp1" style="margin-top:auto;border-color:#146C7E;color:#146C7E;background:rgba(20,108,126,0.08);">
              BOUNDARY HELPS
            </div>
          </div>

          <!-- CARD 2: SENSORY MELTDOWN -->
          <div class="state-card" id="s4_card2" style="background:#162D47;color:#F4F1EA;border:2px solid rgba(255,255,255,0.12);">
            <div class="state-tag" id="s4_tag2" style="background:#213C5B;color:#94A3B8;">STATE 2</div>
            <div id="s4_qmark" style="margin:auto;font-size:110px;font-weight:800;color:rgba(255,255,255,0.22);">?</div>
            <div id="s4_c2_body" style="display:none;flex-direction:column;height:100%;">
              <div style="margin-top:34px;font-size:44px;font-weight:800;line-height:1.1;color:#0E2238;">Sensory<br/>Meltdown</div>
              <div style="margin-top:24px;display:flex;align-items:center;gap:12px;">
                <div style="width:54px;height:54px;border-radius:12px;background:#FCE7E3;display:flex;align-items:center;justify-content:center;">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#DE5944" stroke-width="2.2">
                    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
                  </svg>
                </div>
                <div style="font-family:'JetBrains Mono',monospace;font-size:15px;font-weight:800;color:#B83A27;">AMYGDALA HIJACK</div>
              </div>
              <div style="margin-top:26px;font-size:24px;font-weight:700;line-height:1.4;color:#283C52;">
                &bull; No audience needed<br/>
                &bull; Toy changes nothing<br/>
                &bull; Fight-or-flight crisis
              </div>
              <div class="stamp-badge" id="s4_stamp2" style="margin-top:auto;">
                THE REAL CAUSE
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- SCENE 5: TRIGGERS & EXCEPTION -->
      <section class="scene" id="sc5" style="padding-top:22px;">
        <div class="hero-headline" id="s5_h1" style="font-size:58px;line-height:1.18;">
          Every meltdown has a<br/>
          <span class="hl-box" style="margin-top:8px;">
            <span class="hl-bg" id="s5_hl" style="background:#268C9F;"></span>
            <span>sensory trigger.</span>
          </span>
        </div>

        <div class="trigger-grid">
          <div class="trigger-box" id="s5_t1">
            <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#7EE0F2" stroke-width="2"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
            <div style="font-family:'JetBrains Mono',monospace;font-size:16px;font-weight:800;color:#F4F1EA;">LOUD<br/>NOISE</div>
          </div>
          <div class="trigger-box" id="s5_t2">
            <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#7EE0F2" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>
            <div style="font-family:'JetBrains Mono',monospace;font-size:16px;font-weight:800;color:#F4F1EA;">BRIGHT<br/>LIGHTS</div>
          </div>
          <div class="trigger-box" id="s5_t3">
            <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#7EE0F2" stroke-width="2"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/></svg>
            <div style="font-family:'JetBrains Mono',monospace;font-size:16px;font-weight:800;color:#F4F1EA;">FAST<br/>SHIFTS</div>
          </div>
          <div class="trigger-box" id="s5_t4">
            <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#7EE0F2" stroke-width="2"><path d="M12 9v4M12 17h.01"/><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/></svg>
            <div style="font-family:'JetBrains Mono',monospace;font-size:16px;font-weight:800;color:#F4F1EA;">CONSTANT<br/>DEMANDS</div>
          </div>
        </div>

        <div class="sub-headline" id="s5_sub" style="margin-top:64px;font-size:46px;">
          Except during a meltdown:
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:22px;margin-top:28px;">
          <div id="s5_e1" style="background:#0E233A;border:2px solid #DE5944;border-radius:12px;padding:30px 24px;display:flex;align-items:center;gap:18px;">
            <div style="font-size:38px;color:#DE5944;font-weight:800;">&#10005;</div>
            <div style="font-size:28px;font-weight:800;line-height:1.2;">Cannot just<br/>"choose to stop"</div>
          </div>
          <div id="s5_e2" style="background:#0E233A;border:2px solid #DE5944;border-radius:12px;padding:30px 24px;display:flex;align-items:center;gap:18px;">
            <div style="font-size:38px;color:#DE5944;font-weight:800;">&#10005;</div>
            <div style="font-size:28px;font-weight:800;line-height:1.2;">Never willful<br/>disrespect</div>
          </div>
        </div>
      </section>

      <!-- SCENE 6: RESPONSE NUMBERS -->
      <section class="scene" id="sc6" style="padding-top:16px;">
        <div class="eyebrow-pill eyebrow-coral" id="s6_pill">
          <span class="live-dot" style="width:9px;height:9px;"></span>
          PUNISHMENT VS LOW-AROUSAL RESET
        </div>

        <div id="s6_echo" style="margin-top:42px;"></div>
        <div id="s6_sub1" style="font-family:'JetBrains Mono',monospace;font-size:22px;font-weight:700;letter-spacing:0.12em;color:#CBD5E1;margin-top:26px;">
          OF CORTISOL SPIKE &bull; LECTURING &amp; TIMEOUTS ESCALATE PANIC
        </div>

        <div id="s6_box2" style="margin-top:64px;background:linear-gradient(135deg,#0E364D 0%,#0A223A 100%);border:2px solid #35AFC6;border-radius:14px;padding:42px 36px;box-shadow:0 24px 50px rgba(0,0,0,0.45);">
          <div style="font-family:'JetBrains Mono',monospace;font-size:18px;font-weight:700;color:#7EE0F2;letter-spacing:0.14em;">OR USE A</div>
          <div style="font-size:66px;font-weight:800;color:#FFFFFF;margin-top:8px;letter-spacing:-0.02em;">LOW-AROUSAL RESET</div>
          <div style="font-family:'JetBrains Mono',monospace;font-size:21px;font-weight:700;color:#CBD5E1;margin-top:18px;letter-spacing:0.08em;">
            SILENCE &bull; DIM LIGHTS &bull; SAFE SPACE
          </div>
        </div>
      </section>

      <!-- SCENE 7: WAITLIST VS 48-HOUR BRIDGE -->
      <section class="scene" id="sc7" style="padding-top:14px;">
        <div class="hero-headline" id="s7_h1" style="font-size:54px;line-height:1.2;">
          Hospital queues take<br/>
          <span class="hl-box" style="margin-top:6px;">
            <span class="hl-bg" id="s7_hl" style="background:#DE5944;"></span>
            <span>18 to 36 months.</span>
          </span>
        </div>

        <div style="display:flex;align-items:center;gap:28px;margin-top:34px;">
          <div class="cal-card" id="s7_cal">
            <div class="cal-header">PUBLIC WAITLIST</div>
            <div style="padding:26px 28px;">
              <div style="font-size:88px;font-weight:800;line-height:1;color:#0E2238;">18–36</div>
              <div style="font-family:'JetBrains Mono',monospace;font-size:18px;font-weight:800;color:#64748B;margin-top:8px;letter-spacing:0.1em;">MONTHS OF WAITING</div>
            </div>
          </div>
          <div class="stamp-badge" id="s7_stamp" style="font-size:22px;padding:12px 18px;">
            NO HELP IN BETWEEN
          </div>
        </div>

        <div id="s7_bridge" style="margin-top:52px;">
          <div style="font-size:38px;font-weight:700;color:#CBD5E1;margin-bottom:10px;">Parent-First Guidance:</div>
          <div id="s7_echo"></div>
          <div id="s7_plan" style="margin-top:26px;display:inline-flex;align-items:center;gap:14px;background:rgba(226,180,106,0.16);border:1.5px solid #E2B46A;border-radius:10px;padding:14px 22px;">
            <span style="font-family:'JetBrains Mono',monospace;font-size:22px;font-weight:800;color:#F6D89C;">+ 24-HR WRITTEN ACTION PLAN</span>
          </div>
        </div>
      </section>

      <!-- SCENE 8: PAYOFF ("SAME CHILD, SAME HOME, NEW LENS") -->
      <section class="scene" id="sc8" style="padding-top:16px;">
        <div class="hero-headline" id="s8_h1" style="font-size:56px;">Next time it happens:</div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:28px;">
          <div id="s8_c1" style="background:#0F2742;border:1.5px solid rgba(255,255,255,0.18);border-radius:12px;padding:28px 16px;text-align:center;">
            <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#7EE0F2" stroke-width="1.9"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>
            <div style="font-family:'JetBrains Mono',monospace;font-size:19px;font-weight:800;margin-top:14px;">SAME CHILD</div>
          </div>
          <div id="s8_c2" style="background:#0F2742;border:1.5px solid rgba(255,255,255,0.18);border-radius:12px;padding:28px 16px;text-align:center;">
            <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#7EE0F2" stroke-width="1.9"><path d="M3 10l9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V10z"/><path d="M9 21V12h6v9"/></svg>
            <div style="font-family:'JetBrains Mono',monospace;font-size:19px;font-weight:800;margin-top:14px;">SAME HOME</div>
          </div>
          <div id="s8_c3" style="background:#15384B;border:2px solid #E2B46A;border-radius:12px;padding:28px 16px;text-align:center;">
            <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#E2B46A" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"/></svg>
            <div style="font-family:'JetBrains Mono',monospace;font-size:19px;font-weight:800;margin-top:14px;color:#F6D89C;">NEW LENS</div>
          </div>
        </div>

        <div id="s8_mythbox" style="margin-top:40px;background:#F4F1EA;color:#0E2238;border-radius:10px;padding:26px 32px;font-size:44px;font-weight:800;box-shadow:0 18px 40px rgba(0,0,0,0.4);">
          "<span class="strike-wrap"><span>Bad Parenting</span><span class="strike-line" id="s8_strike"></span></span> = Meltdown"
        </div>

        <div id="s8_word_echo" style="margin-top:34px;"></div>

        <div id="s8_verdict" style="margin-top:44px;">
          <div style="font-family:'JetBrains Mono',monospace;font-size:24px;font-weight:700;letter-spacing:0.14em;color:#CBD5E1;">THAT PART IS</div>
          <div style="font-size:88px;font-weight:800;color:#DE5944;line-height:1.02;margin-top:6px;">Not a myth.</div>
          <div style="font-family:'JetBrains Mono',monospace;font-size:13.5px;color:#8BA3BC;margin-top:26px;line-height:1.5;">
            SOURCES: NICE CLINICAL GUIDELINE CG128 &bull; PORGES POLYVAGAL MODEL &bull; BEERY ET AL. (2013)<br/>
            CHILD-OFF-SCREEN PARENT CONSULTATION &bull; RABBIAPSYCHOLOGIST.COM
          </div>
        </div>
      </section>

      <!-- SCENE 9: BRAND OUTRO & CTA -->
      <section class="scene" id="sc9" style="padding-top:30px;">
        <div id="s9_brand" style="display:flex;align-items:center;gap:28px;">
          <div style="width:128px;height:128px;border-radius:50%;background:#FFFFFF;padding:5px;box-shadow:0 16px 36px rgba(0,0,0,0.45);flex-shrink:0;">
            <img src="${logoBase64}" style="width:100%;height:100%;border-radius:50%;object-fit:cover;" />
          </div>
          <div>
            <div style="font-size:58px;font-weight:800;letter-spacing:0.06em;line-height:1;">RABBIA</div>
            <div style="font-family:'JetBrains Mono',monospace;font-size:21px;font-weight:700;letter-spacing:0.16em;color:#CBD5E1;margin-top:8px;">PSYCHOLOGIST &bull; CHILD DEVELOPMENT</div>
          </div>
        </div>

        <div class="hero-headline" id="s9_hook" style="font-size:74px;line-height:1.12;margin-top:52px;">
          Your clear<br/>
          <span class="hl-box" style="margin-top:10px;">
            <span class="hl-bg" id="s9_hl" style="background:#268C9F;"></span>
            <span>next step.</span>
          </span>
        </div>

        <div id="s9_cta" style="margin-top:56px;background:linear-gradient(135deg,#103352 0%,#0B2239 100%);border:2px solid #2A8C9E;border-radius:14px;padding:34px 36px;box-shadow:0 24px 54px rgba(0,0,0,0.45);">
          <div style="font-family:'JetBrains Mono',monospace;font-size:17px;font-weight:700;letter-spacing:0.14em;color:#7EE0F2;">BOOK ONLINE CONSULTATION</div>
          <div style="font-size:50px;font-weight:800;color:#FFFFFF;margin-top:10px;letter-spacing:-0.01em;">rabbiapsychologist.com/book</div>
          <div style="font-family:'JetBrains Mono',monospace;font-size:24px;font-weight:700;color:#E2B46A;margin-top:14px;">
            WHATSAPP: +92 336 4114002
          </div>
        </div>

        <div id="s9_locs" style="font-family:'JetBrains Mono',monospace;font-size:21px;font-weight:700;letter-spacing:0.15em;color:#CBD5E1;margin-top:34px;">
          PAKISTAN &bull; UK &bull; GULF &bull; USA &bull; GLOBAL
        </div>

        <div id="s9_note" style="font-family:'JetBrains Mono',monospace;font-size:13px;color:#7D95AE;margin-top:36px;line-height:1.5;">
          ONLINE PARENT GUIDANCE, ADHD/ASD SUPPORT, REPORT REVIEW &amp; SCHOOL PLANNING.<br/>
          EDUCATIONAL &amp; CLINICAL CONSULTATION &bull; NOT EMERGENCY MEDICAL CARE.
        </div>
      </section>

    </main>

    <!-- Diagonal Wipes -->
    <div class="diag-wipe" id="wipeGold" style="background:#DFB46A;"></div>
    <div class="diag-wipe" id="wipeTeal" style="background:#2494A8;"></div>

    <!-- Synced Karaoke Captions -->
    <div class="captions-wrap" id="captionsWrap">
      <div class="captions-pill" id="captionsPill"></div>
    </div>

    <!-- Persistent Bottom Ticker -->
    <footer class="ticker-bar">
      <div class="ticker-badge">CLINICAL</div>
      <div class="ticker-track">
        <div class="ticker-scroll" id="tickerScroll">
          TANTRUM: GOAL-DRIVEN BEHAVIOR &nbsp;&bull;&nbsp; <span class="accent">MELTDOWN: SENSORY OVERLOAD</span> &nbsp;&bull;&nbsp; PUNISHMENT SPIKES CORTISOL 45+ MINS &nbsp;&bull;&nbsp; <span class="accent">LOW-AROUSAL RESET HELPS</span> &nbsp;&bull;&nbsp; 48-HOUR PARENT CONSULTATION &nbsp;&bull;&nbsp; WRITTEN ACTION PLAN IN 24 HOURS &nbsp;&bull;&nbsp; <span class="accent">RABBIAPSYCHOLOGIST.COM/BOOK</span> &nbsp;&bull;&nbsp;
          TANTRUM: GOAL-DRIVEN BEHAVIOR &nbsp;&bull;&nbsp; <span class="accent">MELTDOWN: SENSORY OVERLOAD</span> &nbsp;&bull;&nbsp; PUNISHMENT SPIKES CORTISOL 45+ MINS &nbsp;&bull;&nbsp; <span class="accent">LOW-AROUSAL RESET HELPS</span> &nbsp;&bull;&nbsp; 48-HOUR PARENT CONSULTATION &nbsp;&bull;&nbsp; WRITTEN ACTION PLAN IN 24 HOURS &nbsp;&bull;&nbsp; <span class="accent">RABBIAPSYCHOLOGIST.COM/BOOK</span> &nbsp;&bull;&nbsp;
        </div>
      </div>
    </footer>

    <script>
      const SUBS = ${JSON.stringify(subtitleChunks)};
      const SEGS = ${JSON.stringify(segs)};

      function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
      function easeOut(x) { const c = clamp(x, 0, 1); return 1 - Math.pow(1 - c, 3); }
      function easeInOut(x) { const c = clamp(x, 0, 1); return c < 0.5 ? 4*c*c*c : 1 - Math.pow(-2*c + 2, 3)/2; }
      function prog(t, t0, t1, fn = easeOut) { return fn(clamp((t - t0) / Math.max(0.001, t1 - t0), 0, 1)); }
      function popSpring(t, t0, dur = 0.42) {
        const x = clamp((t - t0) / dur, 0, 1);
        if (x <= 0) return 0;
        if (x >= 1) return 1;
        return 1 - Math.exp(-7 * x) * Math.cos(10 * x);
      }

      // Build echo typography blocks once
      function buildEcho(containerId, text, fontSize, mainColor, strokeRgb, layers = 6, stepPx = 8) {
        const el = document.getElementById(containerId);
        el.innerHTML = '';
        const wrap = document.createElement('div');
        wrap.className = 'echo-container';
        wrap.style.fontSize = fontSize + 'px';
        for (let k = layers; k >= 1; k--) {
          const l = document.createElement('div');
          l.className = 'echo-layer';
          l.textContent = text;
          l.dataset.layer = k;
          l.style.webkitTextStroke = '2px rgba(' + strokeRgb + ',' + (0.55 - k * 0.075).toFixed(2) + ')';
          l.style.transform = 'translate(' + (k * stepPx) + 'px,' + (k * stepPx) + 'px)';
          wrap.appendChild(l);
        }
        const f = document.createElement('div');
        f.className = 'echo-front';
        f.style.color = mainColor;
        f.textContent = text;
        wrap.appendChild(f);
        el.appendChild(wrap);
      }

      buildEcho('s1_echo', 'BAD BEHAVIOR?', 102, '#DE5944', '222,89,68', 6, 8);
      buildEcho('s2_echo', 'OVERLOAD', 132, '#2DA3B8', '45,163,184', 6, 9);
      buildEcho('s3_echo', 'TWO.', 198, '#E2B46A', '226,180,106', 7, 10);
      buildEcho('s6_echo', '45+ MINS', 142, '#DE5944', '222,89,68', 6, 9);
      buildEcho('s7_echo', '48 HOURS', 130, '#2DA3B8', '45,163,184', 6, 8);
      buildEcho('s8_word_echo', 'WRONG WORD.', 110, '#DE5944', '222,89,68', 6, 8);

      function animEcho(id, t, t0) {
        const el = document.getElementById(id);
        const p = prog(t, t0, t0 + 0.45);
        el.style.opacity = p;
        el.style.transform = 'translateY(' + ((1 - p) * 28).toFixed(1) + 'px)';
        const layers = el.querySelectorAll('.echo-layer');
        layers.forEach(l => {
          const k = Number(l.dataset.layer);
          const lp = prog(t, t0 + k * 0.035, t0 + 0.35 + k * 0.035);
          l.style.opacity = lp;
        });
      }

      function animFadeUp(elId, t, t0, dist = 28, dur = 0.4) {
        const el = document.getElementById(elId);
        const p = prog(t, t0, t0 + dur);
        el.style.opacity = p;
        el.style.transform = 'translateY(' + ((1 - p) * dist).toFixed(1) + 'px)';
      }

      function animWipe(elId, t, tStart, dur = 0.56) {
        const el = document.getElementById(elId);
        if (t < tStart || t > tStart + dur) {
          el.style.display = 'none';
          return;
        }
        el.style.display = 'block';
        const p = easeInOut((t - tStart) / dur);
        const x = -2200 + p * 4400;
        el.style.transform = 'translateX(' + x.toFixed(1) + 'px) skewX(-15deg)';
      }

      // Scene transition midpoints locked to voice segments
      const T = {
        s1End: SEGS.reveal.start - 0.05,
        s2End: SEGS.split_intro.start - 0.02,
        s3End: SEGS.two_states.start + 0.02,
        s4End: SEGS.triggers.start - 0.05,
        s5End: SEGS.response.start + 0.02,
        s6End: SEGS.waitlist.start - 0.05,
        s7End: SEGS.payoff.start + 0.02,
        s8End: SEGS.outro.start - 0.05
      };

      window.renderFrame = function(frameIdx) {
        const t = frameIdx / ${fps};

        // 1. Subtle alive background drift & live dot pulse
        const gridShift = (t * 8) % 48;
        document.getElementById('bgGrid').style.transform = 'translate(' + gridShift.toFixed(2) + 'px,' + (gridShift * 0.6).toFixed(2) + 'px)';
        const pulse = 0.55 + 0.45 * Math.sin(t * 4.5);
        document.getElementById('liveDot').style.opacity = pulse.toFixed(2);

        // 2. Continuous ticker marquee
        const tickX = -((t * 145) % 2100);
        document.getElementById('tickerScroll').style.transform = 'translateX(' + tickX.toFixed(1) + 'px)';

        // 3. Synced karaoke captions
        const capWrap = document.getElementById('captionsWrap');
        const capPill = document.getElementById('captionsPill');
        const activeChunk = SUBS.find(c => t >= c.start && t <= c.end);
        if (activeChunk) {
          capWrap.style.display = 'flex';
          capPill.innerHTML = activeChunk.words.map(w => {
            const isActive = t >= w.start - 0.03 && t <= w.end + 0.09;
            return '<span class="cap-word' + (isActive ? ' active' : '') + '">' + w.word + '</span>';
          }).join('');
        } else {
          capWrap.style.display = 'none';
        }

        // 4. Hide all scenes first
        const ids = ['sc1','sc2','sc3','sc4','sc5','sc6','sc7','sc8','sc9'];
        ids.forEach(id => { document.getElementById(id).style.display = 'none'; });

        // 5. Render active scene
        if (t < T.s1End) {
          document.getElementById('sc1').style.display = 'flex';
          animFadeUp('s1_pill', t, 0.0, 14, 0.3);
          // Card settles gently
          const cp = prog(t, 0.0, 0.55);
          const tilt = -2.2 + 2.2 * cp;
          const cardEl = document.getElementById('s1_card');
          cardEl.style.opacity = 0.85 + 0.15 * cp;
          cardEl.style.transform = 'rotate(' + tilt.toFixed(2) + 'deg) scale(' + (0.97 + 0.03 * cp).toFixed(4) + ')';

          const b1 = popSpring(t, SEGS.hook.start + 0.15);
          const c1 = document.getElementById('s1_chat1');
          c1.style.opacity = clamp(b1, 0, 1);
          c1.style.transform = 'translateY(' + ((1 - b1) * 32).toFixed(1) + 'px) scale(' + (0.9 + 0.1 * b1).toFixed(4) + ')';

          const b2 = popSpring(t, SEGS.hook.start + 2.65);
          const c2 = document.getElementById('s1_chat2');
          c2.style.opacity = clamp(b2, 0, 1);
          c2.style.transform = 'translateY(' + ((1 - b2) * 32).toFixed(1) + 'px) scale(' + (0.9 + 0.1 * b2).toFixed(4) + ')';

          animEcho('s1_echo', t, SEGS.hook.start + 3.6);
        } else if (t < T.s2End) {
          document.getElementById('sc2').style.display = 'flex';
          const t0 = SEGS.reveal.start;
          animFadeUp('s2_h1', t, t0, 26, 0.35);
          animEcho('s2_echo', t, t0 + 1.05);
          animFadeUp('s2_badge', t, t0 + 1.45, 22, 0.4);
          animFadeUp('s2_sub', t, t0 + 2.45, 24, 0.4);
          document.getElementById('s2_hl').style.transform = 'scaleX(' + prog(t, t0 + 3.6, t0 + 4.15) + ')';
        } else if (t < T.s3End) {
          document.getElementById('sc3').style.display = 'flex';
          const t0 = SEGS.split_intro.start;
          animFadeUp('s3_h1', t, t0, 24, 0.35);
          document.getElementById('s3_hl').style.transform = 'scaleX(' + prog(t, t0 + 0.9, t0 + 1.65) + ')';
          animFadeUp('s3_sub1', t, t0 + 2.15, 22, 0.35);
          document.getElementById('s3_strike').style.transform = 'scaleX(' + prog(t, t0 + 3.1, t0 + 3.55) + ')';
          animFadeUp('s3_sub2', t, t0 + 3.75, 20, 0.3);
          animEcho('s3_echo', t, t0 + 4.25);
        } else if (t < T.s4End) {
          document.getElementById('sc4').style.display = 'flex';
          const t2s = SEGS.two_states.start;
          const tS1 = SEGS.state1.start;
          const tS2 = SEGS.state2.start;

          animFadeUp('s4_header', t, t2s, 20, 0.32);
          document.getElementById('s4_hl').style.transform = 'scaleX(' + prog(t, t2s + 1.0, t2s + 1.55) + ')';

          if (t < tS1) {
            document.getElementById('s4_line1').textContent = 'Two brain states.';
            document.getElementById('s4_line2').textContent = 'Two different responses.';
          } else if (t < tS2) {
            document.getElementById('s4_line1').textContent = 'State one:';
            document.getElementById('s4_line2').textContent = 'the temper tantrum.';
          } else {
            document.getElementById('s4_line1').textContent = 'State two:';
            document.getElementById('s4_line2').textContent = 'the sensory meltdown.';
          }

          // Card 1 animation
          const c1 = document.getElementById('s4_card1');
          const c1In = prog(t, tS1 - 0.1, tS1 + 0.35);
          c1.style.opacity = t < tS2 ? (0.35 + 0.65 * c1In) : (1 - 0.55 * prog(t, tS2, tS2 + 0.35));
          c1.style.transform = 'translateY(' + ((1 - c1In) * 24).toFixed(1) + 'px)';
          const st1 = popSpring(t, tS1 + 3.2, 0.38);
          document.getElementById('s4_stamp1').style.opacity = clamp(st1, 0, 1);
          document.getElementById('s4_stamp1').style.transform = 'rotate(-6deg) scale(' + (1.35 - 0.35 * st1).toFixed(3) + ')';

          // Card 2 reveal at State 2
          const c2 = document.getElementById('s4_card2');
          const qm = document.getElementById('s4_qmark');
          const c2Body = document.getElementById('s4_c2_body');
          const tag2 = document.getElementById('s4_tag2');
          if (t < tS2) {
            c2.style.background = '#162D47';
            c2.style.borderColor = 'rgba(255,255,255,0.12)';
            tag2.style.background = '#213C5B';
            tag2.style.color = '#94A3B8';
            qm.style.display = 'block';
            c2Body.style.display = 'none';
          } else {
            const c2In = prog(t, tS2, tS2 + 0.38);
            c2.style.background = '#F4F1EA';
            c2.style.borderColor = '#DE5944';
            tag2.style.background = '#DE5944';
            tag2.style.color = '#FFFFFF';
            qm.style.display = 'none';
            c2Body.style.display = 'flex';
            c2Body.style.opacity = c2In;
            const st2 = popSpring(t, tS2 + 3.6, 0.38);
            document.getElementById('s4_stamp2').style.opacity = clamp(st2, 0, 1);
            document.getElementById('s4_stamp2').style.transform = 'rotate(-6deg) scale(' + (1.35 - 0.35 * st2).toFixed(3) + ')';
          }
        } else if (t < T.s5End) {
          document.getElementById('sc5').style.display = 'flex';
          const t0 = SEGS.triggers.start;
          animFadeUp('s5_h1', t, t0, 22, 0.35);
          document.getElementById('s5_hl').style.transform = 'scaleX(' + prog(t, t0 + 0.25, t0 + 0.9) + ')';
          animFadeUp('s5_t1', t, t0 + 0.15, 22, 0.32);
          animFadeUp('s5_t2', t, t0 + 0.85, 22, 0.32);
          animFadeUp('s5_t3', t, t0 + 1.55, 22, 0.32);
          animFadeUp('s5_t4', t, t0 + 2.35, 22, 0.32);
          animFadeUp('s5_sub', t, t0 + 3.25, 20, 0.32);
          animFadeUp('s5_e1', t, t0 + 3.75, 22, 0.35);
          animFadeUp('s5_e2', t, t0 + 4.35, 22, 0.35);
        } else if (t < T.s6End) {
          document.getElementById('sc6').style.display = 'flex';
          const t0 = SEGS.response.start;
          animFadeUp('s6_pill', t, t0, 16, 0.3);
          animEcho('s6_echo', t, t0 + 1.25);
          animFadeUp('s6_sub1', t, t0 + 1.75, 18, 0.35);
          animFadeUp('s6_box2', t, t0 + 3.55, 30, 0.45);
        } else if (t < T.s7End) {
          document.getElementById('sc7').style.display = 'flex';
          const t0 = SEGS.waitlist.start;
          animFadeUp('s7_h1', t, t0, 20, 0.35);
          document.getElementById('s7_hl').style.transform = 'scaleX(' + prog(t, t0 + 0.75, t0 + 1.55) + ')';
          animFadeUp('s7_cal', t, t0 + 0.55, 26, 0.4);
          const stW = popSpring(t, t0 + 2.0, 0.38);
          document.getElementById('s7_stamp').style.opacity = clamp(stW, 0, 1);
          document.getElementById('s7_stamp').style.transform = 'rotate(-6deg) scale(' + (1.3 - 0.3 * stW).toFixed(3) + ')';

          animFadeUp('s7_bridge', t, t0 + 2.9, 26, 0.4);
          animEcho('s7_echo', t, t0 + 4.45);
          animFadeUp('s7_plan', t, t0 + 5.85, 22, 0.38);
        } else if (t < T.s8End) {
          document.getElementById('sc8').style.display = 'flex';
          const t0 = SEGS.payoff.start;
          const showVerdict = t >= t0 + 6.15;
          document.getElementById('s8_h1').style.display = showVerdict ? 'none' : 'block';
          document.getElementById('s8_c1').parentElement.style.display = showVerdict ? 'none' : 'grid';
          document.getElementById('s8_mythbox').style.display = showVerdict ? 'none' : 'block';
          document.getElementById('s8_word_echo').style.display = showVerdict ? 'none' : 'block';
          document.getElementById('s8_verdict').style.display = showVerdict ? 'block' : 'none';

          if (!showVerdict) {
            animFadeUp('s8_h1', t, t0, 20, 0.3);
            animFadeUp('s8_c1', t, t0 + 0.08, 24, 0.32);
            animFadeUp('s8_c2', t, t0 + 0.95, 24, 0.32);
            animFadeUp('s8_c3', t, t0 + 1.80, 24, 0.32);
            animFadeUp('s8_mythbox', t, t0 + 2.70, 24, 0.35);
            document.getElementById('s8_strike').style.transform = 'scaleX(' + prog(t, t0 + 3.15, t0 + 3.65) + ')';
            animEcho('s8_word_echo', t, t0 + 5.05);
          } else {
            animFadeUp('s8_verdict', t, t0 + 6.15, 26, 0.38);
          }
        } else {
          document.getElementById('sc9').style.display = 'flex';
          const t0 = SEGS.outro.start;
          animFadeUp('s9_brand', t, t0, 24, 0.38);
          animFadeUp('s9_hook', t, t0 + 0.75, 26, 0.42);
          document.getElementById('s9_hl').style.transform = 'scaleX(' + prog(t, t0 + 1.35, t0 + 1.95) + ')';
          animFadeUp('s9_cta', t, t0 + 1.65, 28, 0.45);
          animFadeUp('s9_locs', t, t0 + 2.15, 20, 0.4);
          animFadeUp('s9_note', t, t0 + 2.35, 16, 0.4);
        }

        // 6. Diagonal Color Wipes across key act changes
        animWipe('wipeGold', t, SEGS.split_intro.start - 0.30, 0.56);
        if (t > SEGS.response.start - 0.35 && t < SEGS.response.start + 0.4) {
          animWipe('wipeGold', t, SEGS.response.start - 0.26, 0.56);
        }
        if (t > SEGS.payoff.start - 0.35 && t < SEGS.payoff.start + 0.4) {
          animWipe('wipeGold', t, SEGS.payoff.start - 0.26, 0.56);
        }
        animWipe('wipeTeal', t, SEGS.two_states.start - 0.26, 0.56);
      };
    </script>
  </body>
  </html>`;

  await page.setContent(html, { waitUntil: 'networkidle' });

  console.log(`Rendering ${totalFrames} frames (${duration.toFixed(2)}s @ ${fps}fps) to JPEG...`);
  for (let f = 0; f < totalFrames; f++) {
    await page.evaluate((idx) => window.renderFrame(idx), f);
    const framePath = path.join(framesDir, `frame_${String(f).padStart(4, '0')}.jpg`);
    await page.screenshot({ path: framePath, type: 'jpeg', quality: 92 });
    if (f % 150 === 0 || f === totalFrames - 1) {
      console.log(`Rendered frame ${f + 1}/${totalFrames}`);
    }
  }

  // Save verification keyframe contact sheet points
  const verifyPoints = [
    { name: 'check_01_hook.jpg', t: segs.hook.start + 4.1 },
    { name: 'check_02_reveal.jpg', t: segs.reveal.start + 4.3 },
    { name: 'check_03_split_two.jpg', t: segs.split_intro.start + 4.8 },
    { name: 'check_04_two_states.jpg', t: segs.state2.start + 4.2 },
    { name: 'check_05_triggers.jpg', t: segs.triggers.start + 4.8 },
    { name: 'check_06_response.jpg', t: segs.response.start + 4.5 },
    { name: 'check_07_waitlist.jpg', t: segs.waitlist.start + 5.0 },
    { name: 'check_08_payoff.jpg', t: segs.payoff.start + 5.7 },
    { name: 'check_08b_verdict.jpg', t: segs.payoff.start + 7.1 },
    { name: 'check_09_outro.jpg', t: segs.outro.start + 2.7 }
  ];
  for (const vp of verifyPoints) {
    const fIdx = Math.min(totalFrames - 1, Math.max(0, Math.round(vp.t * fps)));
    fs.copyFileSync(
      path.join(framesDir, `frame_${String(fIdx).padStart(4, '0')}.jpg`),
      path.join(artifactDir, vp.name)
    );
  }

  await browser.close();

  const outMp4 = path.join(assetsDir, 'Tantrum_vs_Meltdown_Motion_Reel.mp4');
  const artifactMp4 = path.join(artifactDir, 'Tantrum_vs_Meltdown_Motion_Reel.mp4');

  console.log('Muxing H.264 1080x1920 + AI Voiceover + Soft Ducked Background Mix...');
  execFileSync(ffmpegPath, [
    '-y',
    '-framerate', String(fps),
    '-i', path.join(framesDir, 'frame_%04d.jpg'),
    '-i', audioMixWav,
    '-c:v', 'libx264',
    '-pix_fmt', 'yuv420p',
    '-profile:v', 'high',
    '-level', '4.1',
    '-crf', '18',
    '-preset', 'medium',
    '-c:a', 'aac',
    '-b:a', '192k',
    '-shortest',
    '-movflags', '+faststart',
    outMp4
  ], { stdio: 'inherit' });

  fs.copyFileSync(outMp4, artifactMp4);
  console.log(`SUCCESS! Video exported to:\n  - ${outMp4}\n  - ${artifactMp4}`);

  // Clean up heavy temporary JPEG frames
  fs.rmSync(framesDir, { recursive: true, force: true });
})();
