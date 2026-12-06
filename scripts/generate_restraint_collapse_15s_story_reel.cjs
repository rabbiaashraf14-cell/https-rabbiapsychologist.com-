const { chromium } = require('../social-media-automation-engine/node_modules/playwright');
const { execFileSync } = require('child_process');
const path = require('path');
const fs = require('fs');

function toDataUri(filePath) {
  if (!fs.existsSync(filePath)) throw new Error(`Missing asset: ${filePath}`);
  const ext = path.extname(filePath).toLowerCase() === '.png' ? 'png' : 'jpeg';
  return `data:image/${ext};base64,${fs.readFileSync(filePath).toString('base64')}`;
}

function loadClipFrames(dirPath, maxFrames = 90) {
  const files = fs.readdirSync(dirPath).filter(f => f.endsWith('.jpg')).sort().slice(0, maxFrames);
  return files.map(f => toDataUri(path.join(dirPath, f)));
}

(async () => {
  const rootDir = path.resolve(__dirname, '..');
  const assetsDir = path.join(rootDir, 'social-media-automation-engine', 'assets');
  const scratchDir = path.join(rootDir, 'scratch');
  const voiceDir = path.join(scratchDir, 'voice_15s');
  const framesDir = path.join(scratchDir, 'reel_frames_15s_story');
  const artifactDir = 'C:\\Users\\rabbi\\.gemini\\antigravity\\brain\\a6e9677e-88a5-42ce-bb2b-62cc83dd8e6c';
  const ffmpegPath = require('../social-media-automation-engine/node_modules/ffmpeg-static');

  fs.mkdirSync(framesDir, { recursive: true });
  fs.mkdirSync(artifactDir, { recursive: true });

  const voiceTimeline = JSON.parse(fs.readFileSync(path.join(voiceDir, 'voice_timeline.json'), 'utf8'));
  const audioMixWav = path.join(voiceDir, 'final_audio_mix_15s.wav');

  // Visual assets: logo + 2 daughter storybook illustrations + 3 moving video frame sequences
  const logoUri = toDataUri(path.join(assetsDir, 'official_logo.png'));
  const daughterSchoolUri = toDataUri(path.join(artifactDir, 'daughter_after_school_1796308078973.jpg'));
  const daughterHomeUri = toDataUri(path.join(artifactDir, 'daughter_cozy_corner_1796308930224.jpg'));

  const pip1Frames = loadClipFrames(path.join(scratchDir, 'story_assets', 'pip1'), 90);
  const pip2Frames = loadClipFrames(path.join(scratchDir, 'story_assets', 'pip2'), 90);
  // Use podium presentation (frames 0..44) + symposium group highlight (frames 105..154) from Every_Child_Matters_Symposium_Reel
  const allWorkshop = loadClipFrames(path.join(scratchDir, 'story_assets', 'pip3_workshop'), 195);
  const pip3Frames = [...allWorkshop.slice(0, 45), ...allWorkshop.slice(105, 155)];

  // Build 3-4 word karaoke subtitle chunks
  const subtitleChunks = [];
  for (const seg of voiceTimeline.timeline) {
    let chunk = [];
    for (let i = 0; i < seg.words.length; i++) {
      const w = seg.words[i];
      chunk.push(w);
      const isLast = i === seg.words.length - 1;
      const endsPunct = /[.?!,]$/.test(w.word);
      if (chunk.length >= 4 || (chunk.length >= 2 && endsPunct) || isLast) {
        subtitleChunks.push({
          start: chunk[0].start - 0.04,
          end: chunk[chunk.length - 1].end + 0.14,
          words: chunk
        });
        chunk = [];
      }
    }
  }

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
      @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&family=JetBrains+Mono:wght@600;700;800&display=swap');
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body {
        width: 1080px; height: 1920px;
        background: linear-gradient(155deg, #0E2B4C 0%, #134A63 45%, #1F2654 100%);
        font-family: 'Plus Jakarta Sans', sans-serif;
        color: #FFFDF9;
        overflow: hidden;
        position: relative;
      }

      /* Colorful Drifting Orbs & Grid */
      .orb {
        position: absolute;
        border-radius: 50%;
        filter: blur(85px);
        opacity: 0.45;
        z-index: 1;
        pointer-events: none;
      }
      .bg-grid {
        position: absolute; inset: -96px;
        background-image:
          linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px);
        background-size: 46px 46px;
        z-index: 2;
      }

      /* Top Chrome */
      .top-chrome {
        position: absolute; top: 48px; left: 48px; right: 48px; height: 78px;
        display: flex; align-items: center; justify-content: space-between;
        border-bottom: 1.5px solid rgba(255,255,255,0.18);
        padding-bottom: 14px; z-index: 60;
      }
      .story-pill {
        display: flex; align-items: center; gap: 10px;
        background: rgba(255,255,255,0.12);
        border: 1.5px solid rgba(255,255,255,0.28);
        padding: 8px 16px; border-radius: 999px;
        font-family: 'JetBrains Mono', monospace;
        font-size: 15px; font-weight: 800; letter-spacing: 0.12em;
        color: #FFF8EC;
      }
      .live-dot {
        width: 10px; height: 10px; border-radius: 50%;
        background: #FF6B5B; box-shadow: 0 0 12px #FF6B5B;
      }
      .brand-top { display: flex; align-items: center; gap: 12px; }
      .brand-circle {
        width: 52px; height: 52px; border-radius: 50%; background: #FFFFFF; padding: 3px;
        box-shadow: 0 6px 18px rgba(0,0,0,0.3);
      }
      .brand-circle img { width: 100%; height: 100%; border-radius: 50%; object-fit: cover; }

      /* Stage */
      .stage {
        position: absolute; top: 150px; bottom: 280px; left: 48px; right: 48px;
        z-index: 20;
      }
      .scene { position: absolute; inset: 0; display: none; flex-direction: column; }

      /* Story Child Frame */
      .child-stage-card {
        position: relative;
        border-radius: 24px;
        overflow: hidden;
        border: 3px solid rgba(255,255,255,0.35);
        box-shadow: 0 24px 55px rgba(0,0,0,0.45);
        background: #FFF7EB;
      }

      /* Floating Moving Video PiP Card */
      .pip-video-card {
        position: absolute;
        width: 240px; height: 390px;
        border-radius: 20px;
        overflow: hidden;
        border: 3px solid #FFD166;
        box-shadow: 0 20px 44px rgba(0,0,0,0.52);
        background: #0A1B2E;
        z-index: 40;
      }
      .pip-badge {
        position: absolute; top: 10px; left: 10px;
        background: #FF6B5B; color: #FFFFFF;
        font-family: 'JetBrains Mono', monospace; font-size: 11px; font-weight: 800;
        padding: 4px 10px; border-radius: 999px; letter-spacing: 0.08em;
        z-index: 5;
      }
      .pip-video-card img { width: 100%; height: 100%; object-fit: cover; display: block; }

      /* Echo & Highlight Typography */
      .hl-box { position: relative; display: inline-block; padding: 2px 12px 4px 12px; z-index: 1; }
      .hl-bg { position: absolute; inset: 0; z-index: -1; transform-origin: left center; border-radius: 6px; }
      .strike-wrap { position: relative; display: inline-block; }
      .strike-line {
        position: absolute; left: -4px; right: -4px; top: 53%; height: 7px;
        background: #FF5A4E; border-radius: 4px; transform-origin: left center;
      }
      .echo-container { position: relative; display: inline-block; line-height: 0.95; font-weight: 800; letter-spacing: -0.03em; }
      .echo-layer { position: absolute; top: 0; left: 0; color: transparent; white-space: nowrap; }
      .echo-front { position: relative; z-index: 10; white-space: nowrap; }

      /* Colorful Infographic Bars */
      .info-card {
        background: rgba(255, 250, 242, 0.96);
        color: #0F2742;
        border-radius: 22px;
        padding: 24px;
        box-shadow: 0 22px 48px rgba(0,0,0,0.4);
      }
      .bar-track {
        height: 14px; border-radius: 999px; background: #E2E8F0; overflow: hidden; margin-top: 6px;
      }
      .bar-fill { height: 100%; border-radius: 999px; }

      /* Diagonal Color Wipes */
      .diag-wipe {
        position: absolute; top: -150px; bottom: -150px; width: 1650px;
        z-index: 80; pointer-events: none;
        transform: translateX(-2200px) skewX(-15deg);
      }

      /* Synced Karaoke Captions */
      .captions-wrap {
        position: absolute; bottom: 174px; left: 40px; right: 40px;
        display: flex; justify-content: center; z-index: 65; pointer-events: none;
      }
      .captions-pill {
        background: rgba(11, 24, 42, 0.86);
        border: 2px solid rgba(255,255,255,0.18);
        border-radius: 16px; padding: 11px 22px;
        display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 6px 10px;
        box-shadow: 0 12px 32px rgba(0,0,0,0.45);
      }
      .cap-word { font-size: 33px; font-weight: 800; color: #FFFDF9; padding: 2px 6px; border-radius: 8px; }
      .cap-word.active { background: linear-gradient(90deg, #FF6B5B, #F4A261); color: #FFFFFF; padding: 2px 12px; }

      /* Colorful Ticker */
      .ticker-bar {
        position: absolute; bottom: 92px; left: 0; right: 0; height: 52px;
        display: flex; align-items: stretch; z-index: 60;
      }
      .ticker-badge {
        background: linear-gradient(90deg, #FF6B5B, #F4A261);
        color: #FFFFFF; font-family: 'JetBrains Mono', monospace; font-size: 15px; font-weight: 800;
        letter-spacing: 0.14em; padding: 0 22px; display: flex; align-items: center; flex-shrink: 0;
      }
      .ticker-track { background: #FFF8EC; flex: 1; overflow: hidden; display: flex; align-items: center; }
      .ticker-scroll {
        white-space: nowrap; font-family: 'JetBrains Mono', monospace; font-size: 15.5px; font-weight: 800;
        color: #0F2742; letter-spacing: 0.08em;
      }
      .ticker-scroll span.accent { color: #D94E3E; }
    </style>
  </head>
  <body>
    <!-- Vibrant Floating Orbs -->
    <div class="orb" id="orb1" style="width:620px;height:620px;background:#2EC4B6;top:-120px;left:-140px;"></div>
    <div class="orb" id="orb2" style="width:580px;height:580px;background:#FF6B5B;top:560px;right:-160px;"></div>
    <div class="orb" id="orb3" style="width:640px;height:640px;background:#FFB703;bottom:-120px;left:-100px;"></div>
    <div class="bg-grid" id="bgGrid"></div>

    <!-- Top Bar -->
    <header class="top-chrome">
      <div class="story-pill">
        <span class="live-dot" id="liveDot"></span>
        <span>STORY &bull; AFTER-SCHOOL COLLAPSE</span>
      </div>
      <div class="brand-top">
        <div class="brand-circle"><img src="${logoUri}" /></div>
        <div style="line-height:1.1;">
          <div style="font-size:20px;font-weight:800;letter-spacing:0.05em;">RABBIA PSYCHOLOGIST</div>
          <div style="font-family:'JetBrains Mono',monospace;font-size:10px;color:#A5E8DF;letter-spacing:0.14em;">CHILD DEVELOPMENT SERVICES</div>
        </div>
      </div>
    </header>

    <main class="stage">

      <!-- ACT 1: MOVING DAUGHTER WALKING HOME + MOVING CLOCK + DRAINING BATTERY + PIP VIDEO -->
      <section class="scene" id="sc1">
        <div id="s1_head" style="font-size:54px;font-weight:800;line-height:1.12;margin-bottom:20px;">
          Angel at school.<br/>
          <span class="hl-box"><span class="hl-bg" id="s1_hl" style="background:#FF6B5B;"></span><span>Meltdown at home.</span></span>
        </div>

        <div style="position:relative;flex:1;display:flex;align-items:flex-start;">
          <!-- Animated Daughter Story Card -->
          <div class="child-stage-card" id="s1_child_card" style="width:740px;height:1010px;">
            <img id="s1_daughter_img" src="${daughterSchoolUri}" style="width:100%;height:100%;object-fit:cover;transform-origin:center center;" />
            <!-- Floating Moving Battery Badge -->
            <div style="position:absolute;top:22px;left:22px;background:rgba(15,39,66,0.9);border:2px solid #FFD166;border-radius:16px;padding:14px 18px;display:flex;align-items:center;gap:14px;">
              <div style="width:68px;height:32px;border:3px solid #FFF;border-radius:7px;padding:3px;position:relative;">
                <div id="s1_bat_fill" style="height:100%;border-radius:3px;background:#2EC4B6;width:90%;"></div>
              </div>
              <div>
                <div style="font-family:'JetBrains Mono',monospace;font-size:12px;color:#FFD166;">BRAIN BATTERY</div>
                <div id="s1_bat_txt" style="font-size:24px;font-weight:800;color:#FFF;">100%</div>
              </div>
            </div>
            <!-- Moving Analog Clock Object -->
            <div id="s1_clock" style="position:absolute;bottom:24px;left:24px;background:rgba(255,248,236,0.95);color:#0F2742;border-radius:18px;padding:12px 18px;display:flex;align-items:center;gap:12px;box-shadow:0 12px 28px rgba(0,0,0,0.35);">
              <svg width="44" height="44" viewBox="0 0 44 44">
                <circle cx="22" cy="22" r="19" fill="#FFF" stroke="#0F2742" stroke-width="3"/>
                <line id="clockHour" x1="22" y1="22" x2="22" y2="11" stroke="#FF6B5B" stroke-width="3.2" stroke-linecap="round"/>
                <line id="clockMin" x1="22" y1="22" x2="31" y2="22" stroke="#0F2742" stroke-width="2.5" stroke-linecap="round"/>
                <circle cx="22" cy="22" r="3" fill="#0F2742"/>
              </svg>
              <div>
                <div style="font-family:'JetBrains Mono',monospace;font-size:12px;color:#D94E3E;font-weight:800;">7 HOURS MASKING</div>
                <div style="font-size:19px;font-weight:800;">3:30 PM HOME</div>
              </div>
            </div>
          </div>

          <!-- Moving Video Clip 1 PiP -->
          <div class="pip-video-card" id="s1_pip" style="right:-6px;bottom:40px;transform:rotate(2.5deg);">
            <div class="pip-badge">VIDEO &bull; SENSORY</div>
            <img id="pip1_img" src="${pip1Frames[0]}" />
          </div>
        </div>
      </section>

      <!-- ACT 2: COLORFUL ANIMATED INFOGRAPHIC + PIP VIDEO 2 + ECHO TYPOGRAPHY -->
      <section class="scene" id="sc2" style="padding-top:10px;">
        <div style="font-size:52px;font-weight:800;line-height:1.15;">
          Not <span class="strike-wrap"><span>defiance.</span><span class="strike-line" id="s2_strike"></span></span>
        </div>
        <div id="s2_echo" style="margin-top:14px;"></div>

        <!-- Colorful Live Infographic Card -->
        <div class="info-card" id="s2_info" style="margin-top:26px;border:3px solid #2EC4B6;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:18px;">
            <span style="background:#FF6B5B;color:#FFF;padding:6px 14px;border-radius:999px;font-family:'JetBrains Mono',monospace;font-size:14px;font-weight:800;">CLINICAL INFOGRAPHIC</span>
            <span style="font-family:'JetBrains Mono',monospace;font-size:14px;font-weight:800;color:#146C7E;">RABBIA PSYCHOLOGIST</span>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:18px;">
            <!-- Left School Column -->
            <div style="background:#FFF3E2;border:2px solid #F4A261;border-radius:16px;padding:18px;">
              <div style="font-family:'JetBrains Mono',monospace;font-size:13px;font-weight:800;color:#C2591C;">AT SCHOOL (7 HRS)</div>
              <div style="font-size:24px;font-weight:800;margin:6px 0 12px;">Constant Masking</div>
              <div style="font-size:14px;font-weight:700;">Noise Filtering</div>
              <div class="bar-track"><div class="bar-fill" id="bar1" style="background:#F4A261;width:0%;"></div></div>
              <div style="font-size:14px;font-weight:700;margin-top:10px;">Impulse Control</div>
              <div class="bar-track"><div class="bar-fill" id="bar2" style="background:#FF6B5B;width:0%;"></div></div>
              <div style="font-size:14px;font-weight:700;margin-top:10px;">Social Effort</div>
              <div class="bar-track"><div class="bar-fill" id="bar3" style="background:#E76F51;width:0%;"></div></div>
            </div>

            <!-- Right Home Column -->
            <div style="background:#E6F8F5;border:2px solid #2EC4B6;border-radius:16px;padding:18px;display:flex;flex-direction:column;justify-content:space-between;">
              <div>
                <div style="font-family:'JetBrains Mono',monospace;font-size:13px;font-weight:800;color:#0F766E;">AT HOME (SAFE HARBOR)</div>
                <div style="font-size:24px;font-weight:800;margin:6px 0 10px;">Mask Drops Off</div>
                <div style="font-size:18px;font-weight:700;color:#1E3A5F;line-height:1.35;">She collapses with YOU because you are her safest person.</div>
              </div>
              <div style="background:#0F2742;color:#FFD166;padding:10px 14px;border-radius:10px;font-family:'JetBrains Mono',monospace;font-size:15px;font-weight:800;text-align:center;">
                BATTERY: 0% LEFT
              </div>
            </div>
          </div>
        </div>

        <!-- Moving Video Clip 2 + Moving Brain Icon -->
        <div style="display:flex;align-items:center;gap:24px;margin-top:26px;">
          <div class="pip-video-card" style="position:relative;width:270px;height:390px;border-color:#2EC4B6;">
            <div class="pip-badge" style="background:#2EC4B6;color:#082032;">VIDEO &bull; INSIGHT</div>
            <img id="pip2_img" src="${pip2Frames[0]}" />
          </div>
          <div style="flex:1;background:rgba(255,255,255,0.12);border:2px solid rgba(255,255,255,0.26);border-radius:20px;padding:24px;">
            <div id="s2_float_icon" style="width:68px;height:68px;border-radius:50%;background:#FFD166;display:flex;align-items:center;justify-content:center;margin-bottom:14px;">
              <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#0F2742" stroke-width="2.4"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
            </div>
            <div style="font-size:32px;font-weight:800;line-height:1.2;">Executive tank empty.</div>
            <div style="font-size:22px;font-weight:600;color:#D8F3EF;margin-top:8px;">Needs nervous-system recharge, not lectures.</div>
          </div>
        </div>
      </section>

      <!-- ACT 3: DAUGHTER CALM AT HOME + 3-STEP COLORFUL RESET + PIP VIDEO 3 -->
      <section class="scene" id="sc3">
        <div style="font-size:50px;font-weight:800;line-height:1.12;margin-bottom:18px;">
          The <span class="hl-box"><span class="hl-bg" id="s3_hl" style="background:#2EC4B6;"></span><span style="color:#082032;">45-Min Reset</span></span>
        </div>

        <div style="display:grid;grid-template-columns:1.15fr 0.85fr;gap:20px;align-items:stretch;">
          <!-- Calm Daughter Cozy Corner Illustration -->
          <div class="child-stage-card" id="s3_child_card" style="height:680px;border-color:#2EC4B6;">
            <img id="s3_daughter_img" src="${daughterHomeUri}" style="width:100%;height:100%;object-fit:cover;transform-origin:center center;" />
            <!-- Moving Breathing Orb -->
            <div id="s3_breath_orb" style="position:absolute;top:18px;left:18px;background:rgba(15,39,66,0.88);border:2px solid #2EC4B6;border-radius:999px;padding:8px 16px;display:flex;align-items:center;gap:10px;">
              <span id="orbPulse" style="width:16px;height:16px;border-radius:50%;background:#2EC4B6;display:inline-block;"></span>
              <span style="font-family:'JetBrains Mono',monospace;font-size:13px;font-weight:800;color:#FFF;">CO-REGULATING</span>
            </div>
          </div>

          <!-- Moving Workshop Video Clip 3 PiP -->
          <div class="pip-video-card" style="position:relative;width:100%;height:680px;border-color:#FFB703;">
            <div class="pip-badge" style="background:#FFB703;color:#0F2742;">VIDEO &bull; WORKSHOP</div>
            <img id="pip3_img" src="${pip3Frames[0]}" />
          </div>
        </div>

        <!-- 3 Colorful Step Cards -->
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:24px;">
          <div id="step1" style="background:#FF6B5B;border-radius:16px;padding:20px 14px;text-align:center;box-shadow:0 12px 26px rgba(0,0,0,0.35);">
            <div style="font-family:'JetBrains Mono',monospace;font-size:14px;font-weight:800;opacity:0.9;">STEP 1</div>
            <div style="font-size:25px;font-weight:800;margin-top:6px;">No Quiz</div>
            <div style="font-size:16px;font-weight:600;margin-top:4px;">Silent drive</div>
          </div>
          <div id="step2" style="background:#F4A261;color:#0F2742;border-radius:16px;padding:20px 14px;text-align:center;box-shadow:0 12px 26px rgba(0,0,0,0.35);">
            <div style="font-family:'JetBrains Mono',monospace;font-size:14px;font-weight:800;">STEP 2</div>
            <div style="font-size:25px;font-weight:800;margin-top:6px;">Snack</div>
            <div style="font-size:16px;font-weight:700;margin-top:4px;">Glucose reset</div>
          </div>
          <div id="step3" style="background:#2EC4B6;color:#082032;border-radius:16px;padding:20px 14px;text-align:center;box-shadow:0 12px 26px rgba(0,0,0,0.35);">
            <div style="font-family:'JetBrains Mono',monospace;font-size:14px;font-weight:800;">STEP 3</div>
            <div style="font-size:25px;font-weight:800;margin-top:6px;">45 Mins</div>
            <div style="font-size:16px;font-weight:700;margin-top:4px;">Quiet buffer</div>
          </div>
        </div>
      </section>

      <!-- ACT 4: COLORFUL CTA + BRAND PAYOFF -->
      <section class="scene" id="sc4" style="padding-top:26px;">
        <div id="s4_brand" style="display:flex;align-items:center;gap:24px;">
          <div style="width:120px;height:120px;border-radius:50%;background:#FFFFFF;padding:5px;box-shadow:0 16px 36px rgba(0,0,0,0.4);">
            <img src="${logoUri}" style="width:100%;height:100%;border-radius:50%;object-fit:cover;" />
          </div>
          <div>
            <div style="font-size:46px;font-weight:800;letter-spacing:0.03em;line-height:1.05;">RABBIA PSYCHOLOGIST</div>
            <div style="font-family:'JetBrains Mono',monospace;font-size:18px;font-weight:700;color:#A5E8DF;letter-spacing:0.14em;margin-top:6px;">CHILD DEVELOPMENT SERVICES</div>
          </div>
        </div>

        <div style="font-size:66px;font-weight:800;line-height:1.12;margin-top:36px;">
          Be her<br/>
          <span class="hl-box" style="margin-top:6px;"><span class="hl-bg" id="s4_hl" style="background:#FF6B5B;"></span><span>safe harbor.</span></span>
        </div>

        <div id="s4_cta" style="margin-top:42px;background:rgba(255,250,242,0.96);color:#0F2742;border:3px solid #2EC4B6;border-radius:22px;padding:30px 32px;box-shadow:0 24px 54px rgba(0,0,0,0.45);">
          <div style="font-family:'JetBrains Mono',monospace;font-size:16px;font-weight:800;color:#146C7E;letter-spacing:0.14em;">BOOK ONLINE PARENT GUIDANCE</div>
          <div style="font-size:48px;font-weight:800;margin-top:8px;">rabbiapsychologist.com/book</div>
          <div style="font-family:'JetBrains Mono',monospace;font-size:22px;font-weight:800;color:#D94E3E;margin-top:12px;">WHATSAPP: +92 336 4114002</div>
        </div>

        <div style="display:flex;align-items:center;gap:20px;margin-top:34px;">
          <div class="pip-video-card" style="position:relative;width:190px;height:290px;border-color:#2EC4B6;">
            <img id="pip4_img" src="${pip1Frames[0]}" />
          </div>
          <div style="flex:1;font-family:'JetBrains Mono',monospace;font-size:18px;font-weight:700;line-height:1.6;color:#FFF8EC;">
            48-HOUR CONSULTATIONS<br/>
            24-HOUR ACTION PLAN<br/>
            PAKISTAN &bull; UK &bull; GULF &bull; US
          </div>
        </div>
      </section>

    </main>

    <div class="diag-wipe" id="wipeCoral" style="background:linear-gradient(135deg,#FF6B5B,#F4A261);"></div>
    <div class="diag-wipe" id="wipeTeal" style="background:linear-gradient(135deg,#2EC4B6,#48CAE4);"></div>

    <div class="captions-wrap" id="captionsWrap"><div class="captions-pill" id="captionsPill"></div></div>

    <footer class="ticker-bar">
      <div class="ticker-badge">STORY</div>
      <div class="ticker-track">
        <div class="ticker-scroll" id="tickerScroll">
          AFTER-SCHOOL RESTRAINT COLLAPSE &nbsp;&bull;&nbsp; <span class="accent">7 HRS SCHOOL MASKING = 0% BATTERY</span> &nbsp;&bull;&nbsp; SKIP QUESTIONS &nbsp;&bull;&nbsp; <span class="accent">SNACK + 45-MIN QUIET BUFFER</span> &nbsp;&bull;&nbsp; RABBIAPSYCHOLOGIST.COM/BOOK &nbsp;&bull;&nbsp;
          AFTER-SCHOOL RESTRAINT COLLAPSE &nbsp;&bull;&nbsp; <span class="accent">7 HRS SCHOOL MASKING = 0% BATTERY</span> &nbsp;&bull;&nbsp; SKIP QUESTIONS &nbsp;&bull;&nbsp; <span class="accent">SNACK + 45-MIN QUIET BUFFER</span> &nbsp;&bull;&nbsp; RABBIAPSYCHOLOGIST.COM/BOOK &nbsp;&bull;&nbsp;
        </div>
      </div>
    </footer>

    <script>
      const SUBS = ${JSON.stringify(subtitleChunks)};
      const SEGS = ${JSON.stringify(segs)};
      const PIP1 = ${JSON.stringify(pip1Frames)};
      const PIP2 = ${JSON.stringify(pip2Frames)};
      const PIP3 = ${JSON.stringify(pip3Frames)};

      function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
      function easeOut(x) { const c = clamp(x, 0, 1); return 1 - Math.pow(1 - c, 3); }
      function easeInOut(x) { const c = clamp(x, 0, 1); return c < 0.5 ? 4*c*c*c : 1 - Math.pow(-2*c + 2, 3)/2; }
      function prog(t, t0, t1, fn = easeOut) { return fn(clamp((t - t0) / Math.max(0.001, t1 - t0), 0, 1)); }
      function popSpring(t, t0, dur = 0.35) {
        const x = clamp((t - t0) / dur, 0, 1);
        if (x <= 0) return 0; if (x >= 1) return 1;
        return 1 - Math.exp(-7 * x) * Math.cos(10 * x);
      }

      // Build echo typography for Act 2
      (function buildEcho() {
        const el = document.getElementById('s2_echo');
        const wrap = document.createElement('div');
        wrap.className = 'echo-container';
        wrap.style.fontSize = '88px';
        for (let k = 5; k >= 1; k--) {
          const l = document.createElement('div');
          l.className = 'echo-layer';
          l.textContent = 'COLLAPSE';
          l.style.webkitTextStroke = '2px rgba(255, 209, 102, ' + (0.55 - k * 0.08).toFixed(2) + ')';
          l.style.transform = 'translate(' + (k * 7) + 'px,' + (k * 7) + 'px)';
          wrap.appendChild(l);
        }
        const f = document.createElement('div');
        f.className = 'echo-front';
        f.style.color = '#FFD166';
        f.textContent = 'COLLAPSE';
        wrap.appendChild(f);
        el.appendChild(wrap);
      })();

      function animWipe(elId, t, tStart, dur = 0.44) {
        const el = document.getElementById(elId);
        if (t < tStart || t > tStart + dur) { el.style.display = 'none'; return; }
        el.style.display = 'block';
        const p = easeInOut((t - tStart) / dur);
        el.style.transform = 'translateX(' + (-2200 + p * 4400).toFixed(1) + 'px) skewX(-15deg)';
      }

      const T = {
        s1End: SEGS.truth.start - 0.02,
        s2End: SEGS.reset.start - 0.02,
        s3End: SEGS.cta.start - 0.02
      };

      window.renderFrame = function(frameIdx) {
        const t = frameIdx / ${fps};

        // Background orbs & grid drift
        document.getElementById('bgGrid').style.transform = 'translate(' + ((t * 14) % 46).toFixed(1) + 'px,' + ((t * 10) % 46).toFixed(1) + 'px)';
        document.getElementById('orb1').style.transform = 'translate(' + (Math.sin(t * 0.8) * 35).toFixed(1) + 'px,' + (Math.cos(t * 0.7) * 28).toFixed(1) + 'px)';
        document.getElementById('orb2').style.transform = 'translate(' + (Math.cos(t * 0.9) * -32).toFixed(1) + 'px,' + (Math.sin(t * 0.6) * 36).toFixed(1) + 'px)';
        document.getElementById('liveDot').style.opacity = (0.55 + 0.45 * Math.sin(t * 6)).toFixed(2);
        document.getElementById('tickerScroll').style.transform = 'translateX(' + (-((t * 165) % 1850)).toFixed(1) + 'px)';

        // Synced karaoke captions
        const capWrap = document.getElementById('captionsWrap');
        const capPill = document.getElementById('captionsPill');
        const activeChunk = SUBS.find(c => t >= c.start && t <= c.end);
        if (activeChunk) {
          capWrap.style.display = 'flex';
          capPill.innerHTML = activeChunk.words.map(w => {
            const act = t >= w.start - 0.03 && t <= w.end + 0.08;
            return '<span class="cap-word' + (act ? ' active' : '') + '">' + w.word + '</span>';
          }).join('');
        } else {
          capWrap.style.display = 'none';
        }

        // Update moving PiP video frames deterministically
        const idx15 = Math.floor(t * 15);
        document.getElementById('pip1_img').src = PIP1[idx15 % PIP1.length];
        document.getElementById('pip2_img').src = PIP2[idx15 % PIP2.length];
        document.getElementById('pip3_img').src = PIP3[idx15 % PIP3.length];
        document.getElementById('pip4_img').src = PIP1[(idx15 + 30) % PIP1.length];

        ['sc1','sc2','sc3','sc4'].forEach(id => { document.getElementById(id).style.display = 'none'; });

        if (t < T.s1End) {
          document.getElementById('sc1').style.display = 'flex';
          document.getElementById('s1_hl').style.transform = 'scaleX(' + prog(t, 1.4, 2.2) + ')';

          // Moving walking child: gentle rhythmic step bob + smooth zoom + drift
          const walkBob = Math.sin(t * 7.5) * 7;
          const zoom = 1.03 + 0.08 * prog(t, 0, T.s1End);
          const panX = -10 + 20 * prog(t, 0, T.s1End);
          document.getElementById('s1_daughter_img').style.transform = 'translate(' + panX.toFixed(1) + 'px,' + walkBob.toFixed(1) + 'px) scale(' + zoom.toFixed(4) + ')';

          // Draining brain battery 100% -> 4%
          const drain = prog(t, 0.2, T.s1End - 0.3);
          const pct = Math.max(4, Math.round(100 - drain * 96));
          const batFill = document.getElementById('s1_bat_fill');
          batFill.style.width = pct + '%';
          batFill.style.background = pct > 50 ? '#2EC4B6' : (pct > 20 ? '#FFB703' : '#FF5A4E');
          document.getElementById('s1_bat_txt').textContent = pct + '%';

          // Spinning clock hands
          const angle = t * 140;
          document.getElementById('clockMin').setAttribute('transform', 'rotate(' + (angle * 3).toFixed(1) + ' 22 22)');
          document.getElementById('clockHour').setAttribute('transform', 'rotate(' + (angle * 0.4).toFixed(1) + ' 22 22)');

          // Gentle PiP float
          document.getElementById('s1_pip').style.transform = 'rotate(2.5deg) translateY(' + (Math.sin(t * 3.5) * 8).toFixed(1) + 'px)';
        } else if (t < T.s2End) {
          document.getElementById('sc2').style.display = 'flex';
          const t0 = SEGS.truth.start;
          document.getElementById('s2_strike').style.transform = 'scaleX(' + prog(t, t0 + 0.35, t0 + 0.75) + ')';
          const ep = prog(t, t0 + 0.9, t0 + 1.45);
          const echoEl = document.getElementById('s2_echo');
          echoEl.style.opacity = ep;
          echoEl.style.transform = 'translateY(' + ((1 - ep) * 20).toFixed(1) + 'px)';

          // Animate infographic bars smoothly
          document.getElementById('bar1').style.width = Math.round(94 * prog(t, t0 + 0.4, t0 + 1.6)) + '%';
          document.getElementById('bar2').style.width = Math.round(88 * prog(t, t0 + 0.7, t0 + 1.9)) + '%';
          document.getElementById('bar3').style.width = Math.round(96 * prog(t, t0 + 1.0, t0 + 2.2)) + '%';

          // Pulsing floating lightning icon
          const sc = 1 + 0.08 * Math.sin((t - t0) * 6);
          document.getElementById('s2_float_icon').style.transform = 'scale(' + sc.toFixed(3) + ')';
        } else if (t < T.s3End) {
          document.getElementById('sc3').style.display = 'flex';
          const t0 = SEGS.reset.start;
          document.getElementById('s3_hl').style.transform = 'scaleX(' + prog(t, t0 + 0.15, t0 + 0.85) + ')';

          // Calm breathing motion on daughter in cozy corner
          const calmZoom = 1.02 + 0.06 * prog(t, t0, T.s3End);
          const breathY = Math.sin((t - t0) * 2.4) * 5;
          document.getElementById('s3_daughter_img').style.transform = 'translateY(' + breathY.toFixed(1) + 'px) scale(' + calmZoom.toFixed(4) + ')';
          const orbScale = 0.85 + 0.35 * (0.5 + 0.5 * Math.sin((t - t0) * 3.5));
          document.getElementById('orbPulse').style.transform = 'scale(' + orbScale.toFixed(3) + ')';

          // Pop 3 colorful reset steps on beat
          const p1 = popSpring(t, t0 + 0.1);
          const p2 = popSpring(t, t0 + 0.9);
          const p3 = popSpring(t, t0 + 1.75);
          ['step1','step2','step3'].forEach((id, idx) => {
            const p = [p1,p2,p3][idx];
            const el = document.getElementById(id);
            el.style.opacity = clamp(p, 0, 1);
            el.style.transform = 'translateY(' + ((1 - p) * 26).toFixed(1) + 'px) scale(' + (0.9 + 0.1 * p).toFixed(3) + ')';
          });
        } else {
          document.getElementById('sc4').style.display = 'flex';
          const t0 = SEGS.cta.start;
          document.getElementById('s4_hl').style.transform = 'scaleX(' + prog(t, t0 + 0.1, t0 + 0.75) + ')';
          const cp = popSpring(t, t0 + 0.35);
          const cta = document.getElementById('s4_cta');
          cta.style.opacity = clamp(cp, 0, 1);
          cta.style.transform = 'translateY(' + ((1 - cp) * 24).toFixed(1) + 'px)';
        }

        // Diagonal color wipes across acts
        animWipe('wipeCoral', t, SEGS.truth.start - 0.24, 0.44);
        animWipe('wipeTeal', t, SEGS.reset.start - 0.24, 0.44);
        animWipe('wipeCoral', t, SEGS.cta.start - 0.24, 0.44);
      };
    </script>
  </body>
  </html>`;

  await page.setContent(html, { waitUntil: 'networkidle' });

  console.log(`Rendering ${totalFrames} frames (${duration}s @ ${fps}fps)...`);
  for (let f = 0; f < totalFrames; f++) {
    await page.evaluate(idx => window.renderFrame(idx), f);
    await page.screenshot({ path: path.join(framesDir, `frame_${String(f).padStart(4, '0')}.jpg`), type: 'jpeg', quality: 92 });
  }

  // Save 4 verification keyframes
  const checks = [
    { name: 'story15_01_hook.jpg', t: 2.2 },
    { name: 'story15_02_infographic.jpg', t: segs.truth.start + 2.4 },
    { name: 'story15_03_reset.jpg', t: segs.reset.start + 2.4 },
    { name: 'story15_04_cta.jpg', t: segs.cta.start + 1.5 }
  ];
  for (const c of checks) {
    const fIdx = Math.min(totalFrames - 1, Math.max(0, Math.round(c.t * fps)));
    fs.copyFileSync(path.join(framesDir, `frame_${String(fIdx).padStart(4, '0')}.jpg`), path.join(artifactDir, c.name));
  }

  await browser.close();

  const outMp4 = path.join(assetsDir, 'Restraint_Collapse_15s_Story_Reel.mp4');
  const artifactMp4 = path.join(artifactDir, 'Restraint_Collapse_15s_Story_Reel.mp4');

  console.log('Muxing 15s colorful story reel...');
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
  console.log(`SUCCESS! Exported:\n  - ${outMp4}\n  - ${artifactMp4}`);
  fs.rmSync(framesDir, { recursive: true, force: true });
})();
