const { chromium } = require('../social-media-automation-engine/node_modules/playwright');
const { execFileSync } = require('child_process');
const path = require('path');
const fs = require('fs');

function toBase64(filePath) {
  if (!fs.existsSync(filePath)) throw new Error(`Missing file: ${filePath}`);
  const ext = path.extname(filePath).toLowerCase() === '.png' ? 'png' : 'jpeg';
  return `data:image/${ext};base64,${fs.readFileSync(filePath).toString('base64')}`;
}

(async () => {
  const artifactDir = 'C:\\Users\\rabbi\\.gemini\\antigravity\\brain\\0dd652e6-70e0-45a2-aeef-000ae5badc08';
  const assetsDir = path.resolve('social-media-automation-engine', 'assets');
  const tempDir = path.join(assetsDir, 'sensory_motion_frames_temp');
  fs.mkdirSync(tempDir, { recursive: true });

  const logoBase64 = toBase64(path.join(assetsDir, 'official_logo.png'));
  const wavPath = path.join(assetsDir, 'sensory_reset_lullaby_music.wav');

  if (!fs.existsSync(wavPath)) {
    console.log('Generating audio first...');
    require('./generate_music_track.cjs');
  }

  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1080, height: 1920 });

  // 15s Timeline beats:
  // s1: Hook (0.0s - 3.6s) - When Big Feelings Overflow
  // s2: Step 1 (3.6s - 7.4s) - Stop Explaining (Pause All Words)
  // s3: Step 2 (7.4s - 11.2s) - Dim The Noise (Lower Sensory Volume)
  // s4: Step 3 & Outro (11.2s - 15.0s) - Lend Your Calm (Be The Anchor)
  const html = `<!DOCTYPE html>
  <html>
  <head>
    <meta charset="utf-8">
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@600;700&display=swap');
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body {
        width: 1080px;
        height: 1920px;
        background: #FFF9F2;
        font-family: 'Plus Jakarta Sans', sans-serif;
        color: #0A233F;
        overflow: hidden;
        position: relative;
      }

      /* Designer Background: Warm Organic Texture & Grid */
      .bg-texture {
        position: absolute;
        inset: 0;
        background-image: 
          radial-gradient(#2F8F8A 0.9px, transparent 0.9px),
          radial-gradient(#C27850 0.9px, #FFF9F2 0.9px);
        background-size: 36px 36px;
        background-position: 0 0, 18px 18px;
        opacity: 0.12;
        z-index: 1;
      }
      .bg-ambient-glow {
        position: absolute;
        top: 250px;
        left: 50%;
        transform: translateX(-50%);
        width: 800px;
        height: 800px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(47, 143, 138, 0.14) 0%, rgba(194, 120, 80, 0.08) 50%, transparent 70%);
        filter: blur(80px);
        z-index: 2;
      }

      /* Top Safe Zone Header (Platform Safe: 110px+) */
      .header-container {
        position: absolute;
        top: 110px;
        left: 64px;
        right: 64px;
        z-index: 50;
        display: flex;
        flex-direction: column;
        gap: 16px;
      }
      .top-meta-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .pill-badge {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 8px 18px;
        background: #0A233F;
        color: #FFF9F2;
        border-radius: 999px;
        font-size: 15px;
        font-weight: 700;
        letter-spacing: 0.08em;
        text-transform: uppercase;
      }
      .pill-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: #2F8F8A;
      }
      .category-label {
        font-family: 'JetBrains Mono', monospace;
        font-size: 14px;
        font-weight: 700;
        letter-spacing: 0.15em;
        color: #C27850;
        text-transform: uppercase;
      }
      .progress-bar-track {
        width: 100%;
        height: 6px;
        background: rgba(10, 35, 63, 0.08);
        border-radius: 999px;
        overflow: hidden;
      }
      .progress-bar-fill {
        height: 100%;
        width: 0%;
        background: linear-gradient(90deg, #2F8F8A, #C27850);
        border-radius: 999px;
      }

      /* Main Stage Container */
      .stage {
        position: absolute;
        top: 220px;
        bottom: 220px;
        left: 64px;
        right: 64px;
        z-index: 20;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
      }

      .scene {
        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        opacity: 0;
        transform: translateY(20px);
        transition: none;
      }

      /* Typography */
      .title-hero {
        font-family: 'Playfair Display', Georgia, serif;
        font-size: 64px;
        line-height: 1.12;
        text-align: center;
        color: #0A233F;
        font-weight: 800;
        margin-bottom: 24px;
        max-width: 900px;
      }
      .title-hero em {
        color: #2F8F8A;
        font-style: italic;
      }
      .title-hero em.terracotta {
        color: #C27850;
      }
      .caption-hero {
        font-size: 26px;
        line-height: 1.45;
        text-align: center;
        color: #384A5C;
        font-weight: 500;
        max-width: 780px;
        background: rgba(255, 255, 255, 0.7);
        padding: 14px 28px;
        border-radius: 18px;
        border: 1px solid rgba(10, 35, 63, 0.06);
        box-shadow: 0 4px 16px rgba(10, 35, 63, 0.04);
      }

      /* Visual Clip Art Showcase Card */
      .art-frame {
        width: 540px;
        height: 540px;
        background: #FFFFFF;
        border-radius: 40px;
        box-shadow: 0 24px 60px rgba(10, 35, 63, 0.08), 0 4px 12px rgba(10, 35, 63, 0.04);
        border: 2px solid rgba(47, 143, 138, 0.15);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        position: relative;
        margin-bottom: 40px;
      }
      .step-chip {
        position: absolute;
        top: -18px;
        background: #C27850;
        color: #FFF;
        font-family: 'JetBrains Mono', monospace;
        font-size: 14px;
        font-weight: 800;
        letter-spacing: 0.12em;
        padding: 6px 20px;
        border-radius: 999px;
        box-shadow: 0 6px 14px rgba(194, 120, 80, 0.35);
      }

      /* Bottom Persistent Safe Zone Dock */
      .bottom-dock {
        position: absolute;
        bottom: 85px;
        left: 64px;
        right: 64px;
        height: 90px;
        background: #FFFFFF;
        border-radius: 999px;
        border: 1.5px solid rgba(10, 35, 63, 0.1);
        box-shadow: 0 16px 40px rgba(10, 35, 63, 0.08);
        z-index: 50;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 10px 24px 10px 14px;
      }
      .dock-branding {
        display: flex;
        align-items: center;
        gap: 16px;
      }
      .dock-logo {
        width: 64px;
        height: 64px;
        border-radius: 50%;
        object-fit: contain;
      }
      .dock-text {
        display: flex;
        flex-direction: column;
      }
      .dock-name {
        font-size: 18px;
        font-weight: 800;
        color: #0A233F;
        line-height: 1.2;
      }
      .dock-sub {
        font-size: 13px;
        font-weight: 600;
        color: #2F8F8A;
      }
      .dock-cta {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 10px 20px;
        background: #0A233F;
        color: #FFF;
        border-radius: 999px;
        font-size: 14px;
        font-weight: 700;
        letter-spacing: 0.04em;
      }

      /* Floating Decorative Particles */
      .deco-star {
        position: absolute;
        width: 24px;
        height: 24px;
        color: #C27850;
        opacity: 0.7;
      }
    </style>
  </head>
  <body>
    <div class="bg-texture"></div>
    <div class="bg-ambient-glow" id="ambientGlow"></div>

    <!-- Header HUD -->
    <div class="header-container">
      <div class="top-meta-row">
        <div class="pill-badge">
          <div class="pill-dot"></div>
          <span>Pediatric De-escalation</span>
        </div>
        <div class="category-label" id="stepTag">Protocol Overview</div>
      </div>
      <div class="progress-bar-track">
        <div class="progress-bar-fill" id="progressBar"></div>
      </div>
    </div>

    <!-- Stage Scenes -->
    <div class="stage">
      <!-- Scene 1: The Problem (0 - 3.6s) -->
      <div class="scene" id="scene1">
        <div class="art-frame">
          <div class="step-chip">THE CHALLENGE</div>
          <!-- Vector Clip Art: The Depleted Energy Tank with Sparks & Brain -->
          <svg width="340" height="340" viewBox="0 0 340 340" fill="none">
            <!-- Gentle Brain Outline with Leaves -->
            <path d="M170 50 C120 50 80 90 80 140 C80 170 100 195 125 210 C120 230 135 250 160 250 C185 250 200 230 195 210 C220 195 240 170 240 140 C240 90 200 50 170 50 Z" 
                  fill="#FFF3E8" stroke="#0A233F" stroke-width="6" stroke-linejoin="round"/>
            <path d="M170 50 C170 110 150 160 170 250" stroke="#0A233F" stroke-width="5" stroke-linecap="round"/>
            <!-- Battery Outline inside Brain -->
            <rect x="130" y="115" width="80" height="42" rx="8" fill="#FFFFFF" stroke="#0A233F" stroke-width="5"/>
            <rect x="210" y="127" width="8" height="18" rx="3" fill="#0A233F"/>
            <!-- Depleted Red Level -->
            <rect x="136" y="121" width="18" height="30" rx="4" fill="#C27850"/>
            <!-- Sparks / Little Flash -->
            <path id="spark1" d="M100 90 L115 105 M95 105 L110 90" stroke="#C27850" stroke-width="4" stroke-linecap="round"/>
            <path id="spark2" d="M235 90 L220 105 M240 105 L225 90" stroke="#C27850" stroke-width="4" stroke-linecap="round"/>
            <!-- Resting Eyes -->
            <path d="M145 190 Q155 198 165 190" stroke="#0A233F" stroke-width="4" stroke-linecap="round" fill="none"/>
            <path d="M175 190 Q185 198 195 190" stroke="#0A233F" stroke-width="4" stroke-linecap="round" fill="none"/>
            <!-- Little Gentle Teardrop / Sweatdrop -->
            <path d="M205 175 C205 182 200 186 197 186 C194 186 192 182 195 177 Q197 173 205 175 Z" fill="#2F8F8A"/>
          </svg>
        </div>
        <h1 class="title-hero">When Big Feelings <em>Overflow</em></h1>
        <p class="caption-hero">During a sensory meltdown, your child's verbal processing brain is temporarily offline.</p>
      </div>

      <!-- Scene 2: Step 1 - Pause All Words (3.6s - 7.4s) -->
      <div class="scene" id="scene2">
        <div class="art-frame">
          <div class="step-chip">STEP 01</div>
          <!-- Vector Clip Art: Quiet Speech Bubble turning into Sleeping Moon -->
          <svg width="340" height="340" viewBox="0 0 340 340" fill="none">
            <!-- Soft Circular Background Wave -->
            <circle cx="170" cy="170" r="130" fill="#E8F4F3" opacity="0.7"/>
            <circle id="wave1" cx="170" cy="170" r="145" stroke="#2F8F8A" stroke-width="3" stroke-dasharray="6 6" opacity="0.5"/>
            <!-- Big Speech Bubble -->
            <path d="M80 140 C80 90 120 60 170 60 C220 60 260 90 260 140 C260 185 220 215 170 215 C150 215 130 210 115 200 L80 215 L90 185 C83 172 80 156 80 140 Z"
                  fill="#FFFFFF" stroke="#0A233F" stroke-width="6" stroke-linejoin="round"/>
            <!-- Cute Peaceful Sleeping Moon / Cloud inside -->
            <path d="M150 115 C135 125 135 155 155 165 C145 165 130 155 130 140 C130 125 142 115 150 115 Z" fill="#C27850"/>
            <!-- Soft Z Z Z -->
            <text x="180" y="130" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="28" fill="#2F8F8A">Z</text>
            <text x="202" y="112" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="20" fill="#2F8F8A">z</text>
            <text x="218" y="98" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="16" fill="#C27850">z</text>
            <!-- Mute Line / Shhh -->
            <line x1="120" y1="180" x2="220" y2="180" stroke="#0A233F" stroke-width="5" stroke-linecap="round"/>
          </svg>
        </div>
        <h1 class="title-hero">Pause All <em>Words</em></h1>
        <p class="caption-hero">No interrogations or lectures. Questions overload an already drained cognitive buffer.</p>
      </div>

      <!-- Scene 3: Step 2 - Dim The Sensory Noise (7.4s - 11.2s) -->
      <div class="scene" id="scene3">
        <div class="art-frame">
          <div class="step-chip">STEP 02</div>
          <!-- Vector Clip Art: Sensory Noise-Cancelling Headphones on Cozy Cloud -->
          <svg width="340" height="340" viewBox="0 0 340 340" fill="none">
            <!-- Cozy Cloud -->
            <path d="M110 200 C90 200 75 185 75 165 C75 148 88 135 105 132 C110 105 135 85 165 85 C190 85 212 100 220 122 C235 125 245 138 245 155 C245 175 230 190 210 190 L110 200 Z"
                  fill="#FFF3E8" stroke="#0A233F" stroke-width="5" stroke-linejoin="round"/>
            <!-- Modern Noise-Cancelling Headphones Arc -->
            <path d="M95 180 C90 100 130 65 170 65 C210 65 250 100 245 180" stroke="#0A233F" stroke-width="8" stroke-linecap="round" fill="none"/>
            <!-- Left Ear Cup -->
            <rect x="75" y="150" width="30" height="55" rx="14" fill="#2F8F8A" stroke="#0A233F" stroke-width="5"/>
            <!-- Right Ear Cup -->
            <rect x="235" y="150" width="30" height="55" rx="14" fill="#2F8F8A" stroke="#0A233F" stroke-width="5"/>
            <!-- Soft Sound Ripple Waves dying down into Calm -->
            <path id="soundWave1" d="M60 160 Q50 177 60 195" stroke="#C27850" stroke-width="4" stroke-linecap="round" fill="none"/>
            <path id="soundWave2" d="M280 160 Q290 177 280 195" stroke="#C27850" stroke-width="4" stroke-linecap="round" fill="none"/>
            <!-- Happy Calm Eyes on Cloud -->
            <path d="M140 150 Q150 156 160 150" stroke="#0A233F" stroke-width="4" stroke-linecap="round" fill="none"/>
            <path d="M180 150 Q190 156 200 150" stroke="#0A233F" stroke-width="4" stroke-linecap="round" fill="none"/>
            <circle cx="132" cy="160" r="5" fill="#F5A67C" opacity="0.6"/>
            <circle cx="208" cy="160" r="5" fill="#F5A67C" opacity="0.6"/>
          </svg>
        </div>
        <h1 class="title-hero">Dim the <em class="terracotta">Sensory Noise</em></h1>
        <p class="caption-hero">Lower the lights. Offer deep pressure or a quiet nook. Remove auditory triggers.</p>
      </div>

      <!-- Scene 4: Step 3 & Outro (11.2s - 15.0s) -->
      <div class="scene" id="scene4">
        <div class="art-frame">
          <div class="step-chip">STEP 03</div>
          <!-- Vector Clip Art: Gentle Caring Hands Holding Glowing Heart & Breath Ring -->
          <svg width="340" height="340" viewBox="0 0 340 340" fill="none">
            <!-- Concentric Breathing Circles -->
            <circle id="breathRing" cx="170" cy="155" r="95" stroke="#2F8F8A" stroke-width="3" opacity="0.4" stroke-dasharray="4 6"/>
            <circle cx="170" cy="155" r="75" fill="#E8F4F3" opacity="0.5"/>
            <!-- Glowing Heart -->
            <path d="M170 135 C160 115 130 115 130 140 C130 165 160 185 170 195 C180 185 210 165 210 140 C210 115 180 115 170 135 Z"
                  fill="#C27850" stroke="#0A233F" stroke-width="5"/>
            <!-- Caring Left Hand -->
            <path d="M95 230 C120 215 145 220 160 205 C155 215 140 230 115 245 Z" fill="#FFF9F2" stroke="#0A233F" stroke-width="5" stroke-linejoin="round"/>
            <!-- Caring Right Hand -->
            <path d="M245 230 C220 215 195 220 180 205 C185 215 200 230 225 245 Z" fill="#FFF9F2" stroke="#0A233F" stroke-width="5" stroke-linejoin="round"/>
            <!-- Little Gentle Stars -->
            <polygon points="170,75 174,85 185,86 177,93 180,104 170,98 160,104 163,93 155,86 166,85" fill="#2F8F8A"/>
          </svg>
        </div>
        <h1 class="title-hero">Lend Your <em>Calm</em></h1>
        <p class="caption-hero">Children cannot borrow regulation from an anxious parent. Breathe first. Be the anchor.</p>
      </div>
    </div>

    <!-- Bottom Persistent Dock -->
    <div class="bottom-dock">
      <div class="dock-branding">
        <img class="dock-logo" src="${logoBase64}" alt="Rabbia Psychologist Circular Logo" />
        <div class="dock-text">
          <div class="dock-name">Rabbia Psychologist</div>
          <div class="dock-sub">Child Development & Neurodiversity Practice</div>
        </div>
      </div>
      <div class="dock-cta">
        <span>Save Guide</span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
      </div>
    </div>

    <script>
      // Cubic bezier easing helper
      function easeInOut(t) {
        return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
      }
      function easeOutBack(t) {
        const c1 = 1.70158;
        const c3 = c1 + 1;
        return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
      }

      window.renderFrame = function(frameIdx) {
        const fps = 30;
        const t = frameIdx / fps; // Current time in seconds (0.0 to 15.0)

        // Progress bar (0% to 100%)
        const progressPct = Math.min(100, (t / 15.0) * 100);
        document.getElementById('progressBar').style.width = progressPct.toFixed(2) + '%';

        const s1 = document.getElementById('scene1');
        const s2 = document.getElementById('scene2');
        const s3 = document.getElementById('scene3');
        const s4 = document.getElementById('scene4');
        const stepTag = document.getElementById('stepTag');
        const glow = document.getElementById('ambientGlow');

        // Reset all scenes
        [s1, s2, s3, s4].forEach(el => {
          el.style.opacity = '0';
          el.style.transform = 'translateY(25px) scale(0.96)';
          el.style.display = 'none';
        });

        if (t < 3.6) {
          // Scene 1: 0.0 - 3.6s
          s1.style.display = 'flex';
          stepTag.innerText = 'THE CHALLENGE';
          let enterP = Math.min(1, t / 0.55);
          let exitP = t > 3.1 ? (t - 3.1) / 0.5 : 0;
          let op = easeInOut(enterP) * (1 - easeInOut(exitP));
          let y = (1 - easeInOut(enterP)) * 25 - exitP * 25;
          let sc = 0.96 + 0.04 * easeOutBack(enterP) - exitP * 0.03;
          s1.style.opacity = Math.max(0, op).toFixed(4);
          s1.style.transform = 'translateY(' + y.toFixed(2) + 'px) scale(' + sc.toFixed(4) + ')';

          // Floating sparks animation
          const pulse = Math.sin(t * 8) * 0.2 + 0.8;
          const spark1 = document.getElementById('spark1');
          const spark2 = document.getElementById('spark2');
          if (spark1) spark1.style.opacity = pulse.toFixed(3);
          if (spark2) spark2.style.opacity = pulse.toFixed(3);

        } else if (t < 7.4) {
          // Scene 2: 3.6 - 7.4s
          s2.style.display = 'flex';
          stepTag.innerText = 'STEP 01 • PAUSE';
          let localT = t - 3.6;
          let enterP = Math.min(1, localT / 0.55);
          let exitP = localT > 3.3 ? (localT - 3.3) / 0.5 : 0;
          let op = easeInOut(enterP) * (1 - easeInOut(exitP));
          let y = (1 - easeInOut(enterP)) * 25 - exitP * 25;
          let sc = 0.96 + 0.04 * easeOutBack(enterP) - exitP * 0.03;
          s2.style.opacity = Math.max(0, op).toFixed(4);
          s2.style.transform = 'translateY(' + y.toFixed(2) + 'px) scale(' + sc.toFixed(4) + ')';

          // Pulsing wave
          const wave1 = document.getElementById('wave1');
          if (wave1) {
            const waveR = 140 + Math.sin(localT * 4) * 8;
            wave1.setAttribute('r', waveR.toFixed(1));
          }

        } else if (t < 11.2) {
          // Scene 3: 7.4 - 11.2s
          s3.style.display = 'flex';
          stepTag.innerText = 'STEP 02 • SENSORY';
          let localT = t - 7.4;
          let enterP = Math.min(1, localT / 0.55);
          let exitP = localT > 3.3 ? (localT - 3.3) / 0.5 : 0;
          let op = easeInOut(enterP) * (1 - easeInOut(exitP));
          let y = (1 - easeInOut(enterP)) * 25 - exitP * 25;
          let sc = 0.96 + 0.04 * easeOutBack(enterP) - exitP * 0.03;
          s3.style.opacity = Math.max(0, op).toFixed(4);
          s3.style.transform = 'translateY(' + y.toFixed(2) + 'px) scale(' + sc.toFixed(4) + ')';

          // Dimming sound waves
          const sw1 = document.getElementById('soundWave1');
          const sw2 = document.getElementById('soundWave2');
          const waveScale = Math.sin(localT * 5) * 4;
          if (sw1) sw1.style.transform = 'translateX(' + (-waveScale).toFixed(1) + 'px)';
          if (sw2) sw2.style.transform = 'translateX(' + waveScale.toFixed(1) + 'px)';

        } else {
          // Scene 4: 11.2 - 15.0s
          s4.style.display = 'flex';
          stepTag.innerText = 'STEP 03 • CO-REGULATION';
          let localT = t - 11.2;
          let enterP = Math.min(1, localT / 0.55);
          let op = easeInOut(enterP);
          let y = (1 - easeInOut(enterP)) * 25;
          let sc = 0.96 + 0.04 * easeOutBack(enterP);
          s4.style.opacity = Math.max(0, op).toFixed(4);
          s4.style.transform = 'translateY(' + y.toFixed(2) + 'px) scale(' + sc.toFixed(4) + ')';

          // Breathing expansion and contraction
          const breath = document.getElementById('breathRing');
          if (breath) {
            const breathRadius = 90 + Math.sin(localT * 3) * 14;
            breath.setAttribute('r', breathRadius.toFixed(1));
          }
        }
      };
    </script>
  </body>
  </html>`;

  await page.setContent(html, { waitUntil: 'load' });
  await page.waitForTimeout(1000);

  const fps = 30;
  const totalFrames = 450; // 15.0s @ 30fps

  console.log(`Rendering ${totalFrames} motion frames (1080x1920 @ 30fps)...`);
  for (let f = 0; f < totalFrames; f++) {
    await page.evaluate((idx) => window.renderFrame(idx), f);
    const framePath = path.join(tempDir, `frame_${String(f).padStart(4, '0')}.jpg`);
    await page.screenshot({ path: framePath, type: 'jpeg', quality: 95 });
    if (f % 90 === 0) console.log(`Rendered frame ${f}/${totalFrames} (${(f/30).toFixed(1)}s)`);
  }

  // Copy 4 checkpoint frame screenshots for preview
  const checkFrames = [
    { idx: 45, name: 'sensory_motion_check_01_hook.jpg' },
    { idx: 155, name: 'sensory_motion_check_02_pause.jpg' },
    { idx: 275, name: 'sensory_motion_check_03_sensory.jpg' },
    { idx: 395, name: 'sensory_motion_check_04_calm.jpg' }
  ];
  for (const cf of checkFrames) {
    fs.copyFileSync(
      path.join(tempDir, `frame_${String(cf.idx).padStart(4, '0')}.jpg`),
      path.join(artifactDir, cf.name)
    );
  }

  await browser.close();

  // Encode with ffmpeg-static including the soothing background music track!
  const ffmpegPath = require('../social-media-automation-engine/node_modules/ffmpeg-static');
  const outMp4 = path.join(assetsDir, 'Sensory_Reset_Motion_Reel_15s_Music.mp4');
  const artifactMp4 = path.join(artifactDir, 'Sensory_Reset_Motion_Reel_15s_Music.mp4');

  console.log('Encoding 1080x1920 MP4 with soothing lullaby audio track...');
  execFileSync(ffmpegPath, [
    '-y',
    '-framerate', String(fps),
    '-i', path.join(tempDir, 'frame_%04d.jpg'),
    '-i', wavPath,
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
  console.log(`Exported Reel with Music: ${outMp4}`);
  console.log(`Copied to Artifact: ${artifactMp4}`);

  // Cleanup temp frames
  fs.rmSync(tempDir, { recursive: true, force: true });
  console.log('Cleaned temp frames directory.');
})();
