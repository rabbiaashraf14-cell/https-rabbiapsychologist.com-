const { chromium } = require('../social-media-automation-engine/node_modules/playwright');
const { execFileSync } = require('child_process');
const path = require('path');
const fs = require('fs');

function toBase64(filePath) {
  if (!fs.existsSync(filePath)) throw new Error(`Missing asset: ${filePath}`);
  const ext = path.extname(filePath).toLowerCase() === '.png' ? 'png' : 'jpeg';
  return `data:image/${ext};base64,${fs.readFileSync(filePath).toString('base64')}`;
}

// Generate a soothing, warm ambient chord progression WAV file (15 seconds, 44.1kHz stereo)
function generateAmbientAudioWav(outPath, durationSec = 15.0) {
  const sampleRate = 44100;
  const numChannels = 2;
  const numSamples = Math.floor(sampleRate * durationSec);
  const buffer = Buffer.alloc(44 + numSamples * numChannels * 2);

  // WAV Header
  buffer.write('RIFF', 0);
  buffer.writeUInt32LE(36 + numSamples * numChannels * 2, 4);
  buffer.write('WAVE', 8);
  buffer.write('fmt ', 12);
  buffer.writeUInt32LE(16, 16); // PCM
  buffer.writeUInt16LE(1, 20);  // AudioFormat = 1 (PCM)
  buffer.writeUInt16LE(numChannels, 22);
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(sampleRate * numChannels * 2, 28);
  buffer.writeUInt16LE(numChannels * 2, 32);
  buffer.writeUInt16LE(16, 34); // BitsPerSample
  buffer.write('data', 36);
  buffer.writeUInt32LE(numSamples * numChannels * 2, 40);

  // Warm calming piano/pad chords (Hz):
  // Bar 1 (0-3.75s): Fmaj9
  // Bar 2 (3.75-7.5s): Cmaj7
  // Bar 3 (7.5-11.25s): Am9
  // Bar 4 (11.25-15.0s): G6
  const chords = [
    [174.61, 220.00, 261.63, 329.63, 392.00], // Fmaj9
    [130.81, 196.00, 246.94, 329.63, 392.00], // Cmaj7
    [220.00, 261.63, 329.63, 392.00, 493.88], // Am9
    [196.00, 246.94, 293.66, 329.63, 440.00]  // G6
  ];

  // Gentle arpeggio chime notes over each bar
  const chimeNotes = [
    [523.25, 659.25, 587.33],
    [523.25, 659.25, 783.99],
    [659.25, 587.33, 523.25],
    [493.88, 587.33, 659.25]
  ];

  for (let i = 0; i < numSamples; i++) {
    const t = i / sampleRate;
    const barDuration = durationSec / 4;
    const barIdx = Math.min(3, Math.floor(t / barDuration));
    const localT = t - barIdx * barDuration;

    // Smooth bar crossfade envelope
    let barEnv = 1.0;
    if (localT < 0.35) barEnv = localT / 0.35;
    if (localT > barDuration - 0.35) barEnv = Math.max(0, (barDuration - localT) / 0.35);

    // Master fade in / fade out
    let masterEnv = 1.0;
    if (t < 0.8) masterEnv = t / 0.8;
    if (t > durationSec - 1.5) masterEnv = Math.max(0, (durationSec - t) / 1.5);

    let pad = 0;
    const chord = chords[barIdx];
    for (let n = 0; n < chord.length; n++) {
      const f = chord[n];
      pad += Math.sin(2 * Math.PI * f * t) * 0.14;
      pad += Math.sin(2 * Math.PI * (f * 2) * t) * 0.03; // subtle warm octave shimmer
    }

    // Soft bell chime pulse every 1.25s
    const chimeSlot = Math.floor(localT / 1.25);
    const chimeLocal = localT - chimeSlot * 1.25;
    let chime = 0;
    if (chimeSlot < 3) {
      const cf = chimeNotes[barIdx][chimeSlot];
      const chimeEnv = Math.exp(-chimeLocal * 2.8) * Math.min(1, chimeLocal / 0.02);
      chime = (Math.sin(2 * Math.PI * cf * t) + 0.25 * Math.sin(4 * Math.PI * cf * t)) * chimeEnv * 0.16;
    }

    const left = (pad * barEnv + chime) * masterEnv * 0.55;
    const right = (pad * barEnv + chime * 0.85) * masterEnv * 0.55;

    const lInt = Math.max(-32767, Math.min(32767, Math.floor(left * 32767)));
    const rInt = Math.max(-32767, Math.min(32767, Math.floor(right * 32767)));

    const offset = 44 + i * 4;
    buffer.writeInt16LE(lInt, offset);
    buffer.writeInt16LE(rInt, offset + 2);
  }

  fs.writeFileSync(outPath, buffer);
  console.log(`Generated calm ambient soundtrack: ${outPath}`);
}

(async () => {
  const artifactDir = 'C:\\Users\\rabbi\\.gemini\\antigravity\\brain\\016cc8b1-9141-4d0c-abcd-a4da2fd98e31';
  const assetsDir = path.resolve('social-media-automation-engine', 'assets');
  const tempFramesDir = path.resolve('social-media-automation-engine', 'assets', 'reel_frames_temp');
  fs.mkdirSync(tempFramesDir, { recursive: true });

  // Uploaded assets from user
  const livePhoto1 = toBase64(path.join(artifactDir, '.user_uploaded', 'media_1795583829695_95269058.jpg'));
  const livePhoto2 = toBase64(path.join(artifactDir, '.user_uploaded', 'media_1795583828451_895c59ca.jpg'));
  const flyerPhoto = toBase64(path.join(artifactDir, '.user_uploaded', 'media_1795584020589_9ce48446.jpg'));
  const profileImg = toBase64(path.join(assetsDir, 'rabbia_ashraf_profile.png'));
  const logoImg = toBase64(path.join(assetsDir, 'official_logo.png'));

  // Synthesize ambient audio
  const wavPath = path.join(tempFramesDir, 'ambient_track.wav');
  generateAmbientAudioWav(wavPath, 15.0);

  // Launch headless Chromium at 1080x1920 for deterministic frame capture
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1080, height: 1920 });

  const html = `<!DOCTYPE html>
  <html>
  <head>
    <meta charset="utf-8">
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,600;1,700&display=swap');
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body {
        width: 1080px;
        height: 1920px;
        background: #FAF6F0;
        font-family: 'Plus Jakarta Sans', sans-serif;
        color: #231C18;
        position: relative;
        overflow: hidden;
      }

      /* Subtle organic textured background */
      .bg-dots {
        position: absolute;
        inset: 0;
        background-image: radial-gradient(#DFD3C3 1.4px, transparent 1.4px);
        background-size: 28px 28px;
        opacity: 0.55;
        z-index: 0;
      }
      .glow-top {
        position: absolute;
        width: 800px;
        height: 800px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(215, 231, 224, 0.55) 0%, rgba(250, 246, 240, 0) 70%);
        top: -220px;
        right: -200px;
        z-index: 0;
      }
      .glow-bot {
        position: absolute;
        width: 750px;
        height: 750px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(242, 217, 207, 0.45) 0%, rgba(250, 246, 240, 0) 70%);
        bottom: -200px;
        left: -200px;
        z-index: 0;
      }

      /* Top Persistent Progress & Session Tag (Inside Safe Zone) */
      .top-chrome {
        position: absolute;
        top: 110px;
        left: 64px;
        right: 64px;
        z-index: 50;
        display: flex;
        flex-direction: column;
        gap: 16px;
      }
      .progress-track {
        width: 100%;
        height: 8px;
        background: rgba(35, 28, 24, 0.1);
        border-radius: 999px;
        overflow: hidden;
      }
      .progress-fill {
        height: 100%;
        width: 0%;
        background: linear-gradient(90deg, #3E6B5C, #C2634E);
        border-radius: 999px;
      }
      .top-meta-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .event-badge {
        background: #FFFFFF;
        border: 1.5px solid #DFD3C3;
        color: #1F4E5F;
        font-size: 17px;
        font-weight: 800;
        letter-spacing: 1.4px;
        text-transform: uppercase;
        padding: 10px 22px;
        border-radius: 999px;
        box-shadow: 0 4px 14px rgba(35, 28, 24, 0.06);
      }
      .time-chip {
        background: #231C18;
        color: #FAF6F0;
        font-size: 16px;
        font-weight: 800;
        padding: 10px 20px;
        border-radius: 999px;
      }

      /* Safe Bottom Footer Badge (above Instagram captions zone) */
      .bottom-chrome {
        position: absolute;
        bottom: 245px;
        left: 64px;
        right: 64px;
        z-index: 50;
        display: flex;
        align-items: center;
        justify-content: space-between;
        background: rgba(255, 255, 255, 0.92);
        border: 1.5px solid #E3D8CA;
        border-radius: 999px;
        padding: 12px 24px 12px 14px;
        box-shadow: 0 8px 24px rgba(35, 28, 24, 0.08);
      }
      .bc-left { display: flex; align-items: center; gap: 14px; }
      .bc-logo { width: 46px; height: 46px; border-radius: 50%; object-fit: cover; }
      .bc-name { font-size: 19px; font-weight: 800; color: #231C18; }
      .bc-sub { font-size: 15px; font-weight: 600; color: #3E6B5C; }
      .bc-handle {
        font-size: 16px;
        font-weight: 800;
        color: #C2634E;
        background: #FDF2EE;
        padding: 8px 18px;
        border-radius: 999px;
      }

      /* Scene Container (Strictly inside Instagram Safe Area!) */
      .scene {
        position: absolute;
        top: 225px;
        bottom: 350px;
        left: 60px;
        right: 60px;
        z-index: 10;
        display: flex;
        flex-direction: column;
        justify-content: center;
        opacity: 0;
        pointer-events: none;
      }

      /* SCENE 1: FLYER & HOOK */
      .s1-wrap {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        gap: 28px;
      }
      .s1-kicker {
        background: #FDF2EE;
        border: 2px solid #F2D0C6;
        color: #C2634E;
        font-size: 20px;
        font-weight: 800;
        letter-spacing: 1.5px;
        text-transform: uppercase;
        padding: 10px 26px;
        border-radius: 999px;
      }
      .s1-title {
        font-family: 'Playfair Display', serif;
        font-size: 68px;
        font-weight: 800;
        line-height: 1.1;
        color: #1A130E;
      }
      .s1-title em { color: #C2634E; font-style: italic; }
      .s1-title span.navy { color: #1F4E5F; }
      .s1-sub {
        font-size: 26px;
        font-weight: 600;
        color: #5C4F45;
        line-height: 1.38;
        max-width: 860px;
      }
      .flyer-frame {
        width: 740px;
        height: 850px;
        background: #FFFFFF;
        border-radius: 34px;
        padding: 18px;
        border: 2px solid #E3D8CA;
        box-shadow: 0 22px 55px rgba(35, 28, 24, 0.14);
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .flyer-frame img {
        width: 100%;
        height: 100%;
        object-fit: contain;
        border-radius: 18px;
      }

      /* SCENE 2: LIVE WEBINAR + INSIGHT 01 */
      .s2-wrap {
        display: flex;
        flex-direction: column;
        gap: 26px;
        height: 100%;
        justify-content: center;
      }
      .meet-frame {
        width: 100%;
        height: 680px;
        background: #1B1816;
        border-radius: 34px;
        border: 3px solid #E3D8CA;
        box-shadow: 0 20px 50px rgba(35, 28, 24, 0.15);
        overflow: hidden;
        position: relative;
      }
      .meet-frame img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: 28% 52%;
        transform-origin: 22% 45%;
      }
      .live-pill {
        position: absolute;
        bottom: 20px;
        left: 20px;
        background: rgba(255, 255, 255, 0.95);
        color: #1A130E;
        font-size: 18px;
        font-weight: 800;
        padding: 10px 22px;
        border-radius: 999px;
        display: flex;
        align-items: center;
        gap: 10px;
        box-shadow: 0 6px 18px rgba(0,0,0,0.22);
      }
      .live-dot { width: 12px; height: 12px; border-radius: 50%; background: #C2634E; }

      .note-card {
        background: #FFFFFF;
        border-radius: 30px;
        border: 2px solid #E3D8CA;
        border-left: 10px solid #3E6B5C;
        padding: 36px 38px;
        box-shadow: 0 16px 40px rgba(35, 28, 24, 0.08);
      }
      .note-card.terra { border-left-color: #C2634E; }
      .note-kicker {
        font-size: 18px;
        font-weight: 800;
        letter-spacing: 1.6px;
        text-transform: uppercase;
        color: #3E6B5C;
        margin-bottom: 10px;
      }
      .terra .note-kicker { color: #C2634E; }
      .note-title {
        font-family: 'Playfair Display', serif;
        font-size: 46px;
        font-weight: 800;
        line-height: 1.15;
        color: #1A130E;
        margin-bottom: 14px;
      }
      .note-body {
        font-size: 25px;
        line-height: 1.45;
        color: #463A32;
        font-weight: 500;
      }
      .note-body strong { color: #1A130E; font-weight: 800; }

      /* SCENE 3: LIVE PRESENTATION CLOSE-UP + 3 SIGNS */
      .s3-wrap {
        display: flex;
        flex-direction: column;
        gap: 24px;
        height: 100%;
        justify-content: center;
      }
      .speaker-spotlight {
        width: 100%;
        height: 580px;
        border-radius: 34px;
        overflow: hidden;
        border: 3px solid #E3D8CA;
        box-shadow: 0 18px 44px rgba(35, 28, 24, 0.14);
        position: relative;
      }
      .speaker-spotlight img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: 12% 48%;
        transform-origin: 20% 42%;
      }
      .checklist-card {
        background: #FFFFFF;
        border-radius: 30px;
        border: 2px solid #E3D8CA;
        padding: 32px 34px;
        box-shadow: 0 14px 36px rgba(35, 28, 24, 0.08);
        display: flex;
        flex-direction: column;
        gap: 18px;
      }
      .checklist-title {
        font-family: 'Playfair Display', serif;
        font-size: 42px;
        font-weight: 800;
        color: #1A130E;
      }
      .check-item {
        background: #FAF6F0;
        border: 1.5px solid #EAE0D2;
        border-radius: 20px;
        padding: 20px 24px;
        display: flex;
        align-items: flex-start;
        gap: 16px;
        font-size: 23px;
        line-height: 1.38;
        color: #3D3129;
        font-weight: 600;
      }
      .check-icon {
        width: 38px;
        height: 38px;
        border-radius: 50%;
        background: #3E6B5C;
        color: #FFFFFF;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 20px;
        font-weight: 800;
        flex-shrink: 0;
        margin-top: 2px;
      }

      /* SCENE 4: CLINICAL TAKEAWAYS & PANEL THANKS */
      .s4-wrap {
        display: flex;
        flex-direction: column;
        gap: 24px;
        height: 100%;
        justify-content: center;
      }
      .s4-header h2 {
        font-family: 'Playfair Display', serif;
        font-size: 56px;
        font-weight: 800;
        line-height: 1.12;
        color: #1A130E;
      }
      .s4-header h2 em { color: #3E6B5C; font-style: italic; }
      .s4-header p { font-size: 24px; color: #5C4F45; margin-top: 8px; font-weight: 600; }
      .takeaway-pill-card {
        background: #FFFFFF;
        border: 2px solid #E3D8CA;
        border-left: 10px solid #C2634E;
        border-radius: 26px;
        padding: 28px 30px;
        display: flex;
        align-items: center;
        gap: 22px;
        box-shadow: 0 10px 28px rgba(35, 28, 24, 0.05);
      }
      .takeaway-pill-card.sage { border-left-color: #3E6B5C; }
      .tp-emoji { font-size: 46px; flex-shrink: 0; }
      .tp-text h4 { font-size: 26px; font-weight: 800; color: #1A130E; margin-bottom: 4px; }
      .tp-text p { font-size: 21px; color: #54473E; line-height: 1.38; font-weight: 500; }
      .panel-thanks {
        background: #1F4E5F;
        color: #FFFFFF;
        border-radius: 24px;
        padding: 24px 30px;
        font-size: 20px;
        line-height: 1.45;
        font-weight: 500;
      }
      .panel-thanks strong { color: #F7D488; font-weight: 800; }

      /* SCENE 5: OUTRO / CTA */
      .s5-wrap {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        gap: 28px;
      }
      .s5-avatar {
        width: 270px;
        height: 270px;
        border-radius: 50%;
        object-fit: cover;
        border: 8px solid #FFFFFF;
        box-shadow: 0 18px 46px rgba(35, 28, 24, 0.16);
      }
      .s5-name {
        font-family: 'Playfair Display', serif;
        font-size: 62px;
        font-weight: 800;
        color: #1A130E;
        line-height: 1.1;
      }
      .s5-role {
        font-size: 25px;
        font-weight: 700;
        color: #3E6B5C;
        max-width: 820px;
        line-height: 1.38;
      }
      .s5-cta-card {
        background: #FFFFFF;
        border: 2px solid #D3E4DD;
        border-radius: 28px;
        padding: 32px 38px;
        width: 100%;
        box-shadow: 0 14px 36px rgba(35, 28, 24, 0.08);
      }
      .s5-cta-card h3 {
        font-size: 28px;
        font-weight: 800;
        color: #1A130E;
        margin-bottom: 10px;
      }
      .s5-cta-card p {
        font-size: 22px;
        color: #54473E;
        line-height: 1.45;
        margin-bottom: 20px;
      }
      .s5-btn {
        display: inline-block;
        background: #C2634E;
        color: #FFFFFF;
        font-size: 24px;
        font-weight: 800;
        padding: 18px 44px;
        border-radius: 999px;
      }
    </style>
  </head>
  <body>
    <div class="bg-dots"></div>
    <div class="glow-top"></div>
    <div class="glow-bot"></div>

    <!-- Persistent Top Progress & Branding -->
    <div class="top-chrome">
      <div class="progress-track"><div id="progressFill" class="progress-fill"></div></div>
      <div class="top-meta-row">
        <div class="event-badge">🏛️ UMT SPP Happiness Center</div>
        <div id="sceneLabel" class="time-chip">Guest Panelist</div>
      </div>
    </div>

    <!-- SCENE 1: 0.0s - 3.2s -->
    <div id="scene1" class="scene">
      <div class="s1-wrap">
        <div class="s1-kicker">🎙️ Clinical Webinar Highlights</div>
        <h1 class="s1-title">Decoding <span class="navy">ADHD</span> in <em>Adolescents</em></h1>
        <p class="s1-sub">Understanding Inattention & Impulsivity in University Students</p>
        <div id="flyerBox" class="flyer-frame">
          <img id="flyerImg" src="${flyerPhoto}" alt="UMT Happiness Center Flyer" />
        </div>
      </div>
    </div>

    <!-- SCENE 2: 3.2s - 6.4s -->
    <div id="scene2" class="scene">
      <div class="s2-wrap">
        <div class="meet-frame">
          <img id="meetImg1" src="${livePhoto1}" alt="Rabbia Ashraf speaking live on UMT panel" />
          <div class="live-pill"><span class="live-dot"></span> Live Session • UMT Google Meet</div>
        </div>
        <div id="noteCard1" class="note-card">
          <div class="note-kicker">🧠 Clinical Insight 01</div>
          <div class="note-title">It’s Not Laziness — It’s Executive Dysregulation</div>
          <div class="note-body">Adolescent ADHD isn’t a lack of willpower. It is a neurodevelopmental delay in <strong>focus, time blindness & emotional regulation</strong>.</div>
        </div>
      </div>
    </div>

    <!-- SCENE 3: 6.4s - 9.8s -->
    <div id="scene3" class="scene">
      <div class="s3-wrap">
        <div class="speaker-spotlight">
          <img id="meetImg2" src="${livePhoto2}" alt="Rabbia Ashraf presenting adolescent ADHD signs" />
          <div class="live-pill"><span class="live-dot"></span> Rabbia Ashraf • Clinical Child Psychologist</div>
        </div>
        <div class="checklist-card">
          <div class="checklist-title">Why ADHD Gets Missed in Teens</div>
          <div id="chk1" class="check-item"><div class="check-icon">1</div><div><strong>Silent Masking:</strong> Teens hide struggles behind anxiety, people-pleasing & late-night cramming.</div></div>
          <div id="chk2" class="check-item"><div class="check-icon">2</div><div><strong>Internal Restlessness:</strong> Outward hyperactivity fades into mental overwhelm & exhaustion.</div></div>
          <div id="chk3" class="check-item"><div class="check-icon">3</div><div><strong>Rejection Sensitivity:</strong> Sharp emotional reactions & impulsive self-doubt.</div></div>
        </div>
      </div>
    </div>

    <!-- SCENE 4: 9.8s - 12.8s -->
    <div id="scene4" class="scene">
      <div class="s4-wrap">
        <div class="s4-header">
          <h2>Clinical Notes for <em>Parents & Educators</em></h2>
          <p>How we support adolescent focus without shame:</p>
        </div>
        <div id="tp1" class="takeaway-pill-card sage">
          <div class="tp-emoji">🧭</div>
          <div class="tp-text">
            <h4>Externalize Time & Tasks</h4>
            <p>Visual schedules & short checkpoints work better than repeated lectures.</p>
          </div>
        </div>
        <div id="tp2" class="takeaway-pill-card">
          <div class="tp-emoji">⚡</div>
          <div class="tp-text">
            <h4>Dopamine-Smart Study Blocks</h4>
            <p>Pair 20-minute focus sprints with movement resets & active accountability.</p>
          </div>
        </div>
        <div id="tp3" class="takeaway-pill-card sage">
          <div class="tp-emoji">🤝</div>
          <div class="tp-text">
            <h4>Early ADOS / ADHD Evaluation</h4>
            <p>Accurate neurodevelopmental assessment replaces guilt with effective tools.</p>
          </div>
        </div>
        <div id="panelThanks" class="panel-thanks">
          <strong>Thank you UMT SPP Happiness Center</strong> — Dr. Hina Javed Rana, co-panelist Dr. Nelofar Rauf & moderator Muhammad Ali Jawad for an impactful session.
        </div>
      </div>
    </div>

    <!-- SCENE 5: 12.8s - 15.0s -->
    <div id="scene5" class="scene">
      <div class="s5-wrap">
        <img id="s5Avatar" class="s5-avatar" src="${profileImg}" alt="Rabbia Ashraf" />
        <div>
          <div class="s5-name">Rabbia Ashraf</div>
          <div class="s5-role">Clinical Psychologist & Neurodevelopmental Specialist<br>University of Child Health Sciences, Lahore</div>
        </div>
        <div class="s5-cta-card">
          <h3>Need Adolescent ADHD Assessment or Parent Guidance?</h3>
          <p>Save this Reel & reach out for 1-on-1 clinical consultations.</p>
          <div class="s5-btn">🔗 rabbiapsychologist.com</div>
        </div>
      </div>
    </div>

    <!-- Bottom Chrome -->
    <div class="bottom-chrome">
      <div class="bc-left">
        <img class="bc-logo" src="${logoImg}" alt="Logo" />
        <div>
          <div class="bc-name">Rabbia Ashraf • The Behavior Architect</div>
          <div class="bc-sub">Adolescent ADHD & Neurodevelopment</div>
        </div>
      </div>
      <div class="bc-handle">@child_psychologist_rabbia</div>
    </div>

    <script>
      function clamp(x, min, max) { return Math.max(min, Math.min(max, x)); }
      function easeOut(x) { x = clamp(x, 0, 1); return 1 - Math.pow(1 - x, 3); }
      function easeInOut(x) { x = clamp(x, 0, 1); return x < 0.5 ? 4*x*x*x : 1 - Math.pow(-2*x+2, 3)/2; }

      window.renderAtTime = function(t) {
        const total = 15.0;
        document.getElementById('progressFill').style.width = ((t / total) * 100).toFixed(2) + '%';

        const scenes = [
          { id: 'scene1', start: 0.0, end: 3.2, label: 'UMT Panel • Nov 2026' },
          { id: 'scene2', start: 3.0, end: 6.4, label: 'Clinical Insight 01' },
          { id: 'scene3', start: 6.2, end: 9.8, label: 'Adolescent ADHD Signs' },
          { id: 'scene4', start: 9.6, end: 12.8, label: 'Actionable Takeaways' },
          { id: 'scene5', start: 12.6, end: 15.0, label: 'Save & Connect' }
        ];

        const fade = 0.35;
        scenes.forEach((sc, idx) => {
          const el = document.getElementById(sc.id);
          if (t >= sc.start && t <= sc.end) {
            let op = 1.0;
            if (idx > 0 && t < sc.start + fade) op = easeInOut((t - sc.start) / fade);
            if (idx < scenes.length - 1 && t > sc.end - fade) op = easeInOut((sc.end - t) / fade);
            el.style.opacity = op.toFixed(3);
            const shiftY = idx > 0 && t < sc.start + fade ? (1 - easeOut((t - sc.start) / fade)) * 40 : 0;
            el.style.transform = 'translateY(' + shiftY.toFixed(1) + 'px)';
            if (t >= sc.start + 0.15) {
              document.getElementById('sceneLabel').textContent = sc.label;
            }
          } else {
            el.style.opacity = '0';
          }
        });

        // Scene 1 flyer zoom
        if (t <= 3.3) {
          const p = clamp(t / 3.2, 0, 1);
          const sc = 1.0 + p * 0.06;
          document.getElementById('flyerImg').style.transform = 'scale(' + sc.toFixed(4) + ')';
        }

        // Scene 2 live pan & note slide up
        if (t >= 3.0 && t <= 6.5) {
          const p = clamp((t - 3.0) / 3.4, 0, 1);
          const sc = 1.18 + p * 0.1;
          document.getElementById('meetImg1').style.transform = 'scale(' + sc.toFixed(4) + ')';
          const np = easeOut((t - 3.25) / 0.5);
          document.getElementById('noteCard1').style.opacity = np.toFixed(3);
          document.getElementById('noteCard1').style.transform = 'translateY(' + ((1 - np) * 35).toFixed(1) + 'px)';
        }

        // Scene 3 speaker zoom & sequential checklist
        if (t >= 6.2 && t <= 9.9) {
          const p = clamp((t - 6.2) / 3.6, 0, 1);
          const sc = 1.06 + p * 0.12;
          document.getElementById('meetImg2').style.transform = 'scale(' + sc.toFixed(4) + ')';
          ['chk1', 'chk2', 'chk3'].forEach((cid, i) => {
            const cp = easeOut((t - (6.45 + i * 0.45)) / 0.4);
            const cel = document.getElementById(cid);
            cel.style.opacity = cp.toFixed(3);
            cel.style.transform = 'translateX(' + ((1 - cp) * 45).toFixed(1) + 'px)';
          });
        }

        // Scene 4 staggered takeaway cards
        if (t >= 9.6 && t <= 12.9) {
          ['tp1', 'tp2', 'tp3', 'panelThanks'].forEach((tid, i) => {
            const tp = easeOut((t - (9.8 + i * 0.35)) / 0.4);
            const tel = document.getElementById(tid);
            tel.style.opacity = tp.toFixed(3);
            tel.style.transform = 'translateY(' + ((1 - tp) * 32).toFixed(1) + 'px)';
          });
        }

        // Scene 5 avatar pulse in
        if (t >= 12.6) {
          const ap = easeOut((t - 12.6) / 0.5);
          document.getElementById('s5Avatar').style.transform = 'scale(' + (0.9 + 0.1 * ap).toFixed(4) + ')';
        }
      };
    </script>
  </body>
  </html>`;

  await page.setContent(html, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);

  const previewOnly = process.argv.includes('--preview-only');
  const fps = 30;
  const duration = 15.0;
  const totalFrames = Math.round(fps * duration);

  const keyFrames = [
    { frame: 40, name: 'reel_preview_scene1_flyer.jpg' },
    { frame: 140, name: 'reel_preview_scene2_live_note1.jpg' },
    { frame: 255, name: 'reel_preview_scene3_signs.jpg' },
    { frame: 345, name: 'reel_preview_scene4_takeaways.jpg' },
    { frame: 425, name: 'reel_preview_scene5_cta.jpg' }
  ];

  if (previewOnly) {
    console.log('Rendering 5 preview frames only...');
    for (const kf of keyFrames) {
      const t = kf.frame / fps;
      await page.evaluate((time) => window.renderAtTime(time), t);
      await page.screenshot({ path: path.join(artifactDir, kf.name), type: 'jpeg', quality: 92 });
      console.log(`Saved preview frame: ${kf.name} (t=${t.toFixed(2)}s)`);
    }
    await browser.close();
    return;
  }

  console.log(`Rendering ${totalFrames} frames (1080x1920 @ ${fps}fps)...`);
  for (let f = 0; f < totalFrames; f++) {
    const t = f / fps;
    await page.evaluate((time) => window.renderAtTime(time), t);
    const frameFile = path.join(tempFramesDir, `frame_${String(f).padStart(4, '0')}.jpg`);
    await page.screenshot({ path: frameFile, type: 'jpeg', quality: 92 });
    if (f % 45 === 0) {
      console.log(`Rendered frame ${f}/${totalFrames} (${t.toFixed(1)}s)`);
    }
  }

  // Save 5 key preview frames directly to artifact directory for easy inspection
  for (const kf of keyFrames) {
    const src = path.join(tempFramesDir, `frame_${String(kf.frame).padStart(4, '0')}.jpg`);
    if (fs.existsSync(src)) {
      fs.copyFileSync(src, path.join(artifactDir, kf.name));
    }
  }

  await browser.close();

  // Locate ffmpeg-static binary
  const ffmpegPath = require('../social-media-automation-engine/node_modules/ffmpeg-static');
  if (!ffmpegPath || !fs.existsSync(ffmpegPath)) {
    throw new Error(`ffmpeg-static binary not found at ${ffmpegPath}`);
  }

  const outMp4 = path.join(assetsDir, 'umt_adolescent_adhd_reel_15s.mp4');
  const artifactMp4 = path.join(artifactDir, 'umt_adolescent_adhd_reel_15s.mp4');

  console.log('Encoding H.264 MP4 Reel with ambient AAC audio via ffmpeg...');
  execFileSync(ffmpegPath, [
    '-y',
    '-framerate', String(fps),
    '-i', path.join(tempFramesDir, 'frame_%04d.jpg'),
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
  console.log(`SUCCESS! Generated 15s Reel MP4: ${outMp4}`);
  console.log(`Copied Reel MP4 to artifact dir: ${artifactMp4}`);

  // Clean up temp frames folder to keep workspace tidy
  fs.rmSync(tempFramesDir, { recursive: true, force: true });
})();
