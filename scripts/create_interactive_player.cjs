const fs = require('fs');
const path = require('path');

const artifactDir = 'C:\\Users\\rabbi\\.gemini\\antigravity\\brain\\0dd652e6-70e0-45a2-aeef-000ae5badc08';
const assetsDir = path.resolve(__dirname, '..', 'social-media-automation-engine', 'assets');

// Base64 encode the audio track so it plays natively without external file dependencies
const wavBuffer = fs.readFileSync(path.join(assetsDir, 'sensory_reset_lullaby_music.wav'));
const audioDataUri = `data:audio/wav;base64,${wavBuffer.toString('base64')}`;

// Read the logo as base64
const logoBuffer = fs.readFileSync(path.join(assetsDir, 'official_logo.png'));
const logoBase64 = `data:image/png;base64,${logoBuffer.toString('base64')}`;

const playerHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Sensory Reset Motion Graphics & Audio Preview | Rabbia Psychologist</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@600;700&display=swap');
    
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      background: #0A192F;
      color: #E2E8F0;
      font-family: 'Plus Jakarta Sans', sans-serif;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 40px 20px;
    }

    .container {
      max-width: 1080px;
      width: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 32px;
    }

    .top-header {
      text-align: center;
    }
    .badge-pill {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 8px 18px;
      background: rgba(47, 143, 138, 0.2);
      border: 1px solid #2F8F8A;
      color: #5EEAD4;
      border-radius: 999px;
      font-size: 13px;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      margin-bottom: 16px;
    }
    .badge-dot { width: 8px; height: 8px; border-radius: 50%; background: #5EEAD4; }
    h1 {
      font-family: 'Playfair Display', Georgia, serif;
      font-size: 38px;
      font-weight: 700;
      color: #FFF9F2;
      margin-bottom: 8px;
    }
    p.subtitle {
      font-size: 16px;
      color: #94A3B8;
      max-width: 650px;
    }

    /* Main Showcase Grid */
    .showcase-grid {
      display: grid;
      grid-template-columns: 360px 1fr;
      gap: 32px;
      width: 100%;
      align-items: start;
    }
    @media (max-width: 850px) {
      .showcase-grid { grid-template-columns: 1fr; }
    }

    /* Video Player Box (Phone Aspect 9:16) */
    .phone-mockup {
      width: 360px;
      height: 640px;
      background: #000;
      border-radius: 36px;
      overflow: hidden;
      box-shadow: 0 25px 60px rgba(0, 0, 0, 0.6), 0 0 0 10px #1E293B;
      position: relative;
      display: flex;
      flex-direction: column;
    }
    video {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    /* Controls & Details Card */
    .details-card {
      background: #112240;
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 24px;
      padding: 32px;
      display: flex;
      flex-direction: column;
      gap: 24px;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
    }

    .audio-player-box {
      background: #1A365D;
      border: 1px solid #2F8F8A;
      border-radius: 16px;
      padding: 20px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .audio-meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .audio-title {
      font-weight: 700;
      color: #FFF;
      font-size: 15px;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .audio-badge {
      font-family: 'JetBrains Mono', monospace;
      font-size: 11px;
      background: #2F8F8A;
      color: #FFF;
      padding: 3px 8px;
      border-radius: 4px;
      font-weight: 700;
    }
    audio {
      width: 100%;
      height: 40px;
      outline: none;
    }

    .spec-item {
      display: flex;
      flex-direction: column;
      gap: 6px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      padding-bottom: 14px;
    }
    .spec-label {
      font-family: 'JetBrains Mono', monospace;
      font-size: 12px;
      color: #94A3B8;
      text-transform: uppercase;
      letter-spacing: 0.1em;
    }
    .spec-value {
      font-size: 15px;
      color: #E2E8F0;
      font-weight: 600;
    }

    /* Action Buttons */
    .btn-group {
      display: flex;
      gap: 14px;
      flex-wrap: wrap;
    }
    .btn {
      padding: 12px 24px;
      border-radius: 999px;
      font-weight: 700;
      font-size: 14px;
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      transition: all 0.2s ease;
      cursor: pointer;
    }
    .btn-primary {
      background: #2F8F8A;
      color: #FFF;
    }
    .btn-primary:hover { background: #247571; }
    .btn-secondary {
      background: rgba(255, 255, 255, 0.1);
      color: #FFF;
      border: 1px solid rgba(255, 255, 255, 0.2);
    }
    .btn-secondary:hover { background: rgba(255, 255, 255, 0.15); }
  </style>
</head>
<body>
  <div class="container">
    <div class="top-header">
      <div class="badge-pill">
        <div class="badge-dot"></div>
        <span>Human-Designed Vector Motion & Audio Package</span>
      </div>
      <h1>Sensory Reset: De-escalation Protocol</h1>
      <p class="subtitle">15-second beat-locked video with custom moving clip arts, light music box & Rhodes piano audio, and high-converting keywords.</p>
    </div>

    <div class="showcase-grid">
      <!-- Phone Mockup with Video -->
      <div class="phone-mockup">
        <video controls autoplay loop playsinline>
          <source src="./Sensory_Reset_Motion_Reel_15s_Music.mp4" type="video/mp4">
          Your browser does not support the video tag.
        </video>
      </div>

      <!-- Controls & Details -->
      <div class="details-card">
        <!-- Audio Player -->
        <div class="audio-player-box">
          <div class="audio-meta">
            <div class="audio-title">
              <span>🎵 Light Lullaby Music Track</span>
            </div>
            <span class="audio-badge">15.0s PCM WAV</span>
          </div>
          <p style="font-size: 13px; color: #CBD5E1;">Warm Rhodes chords in Gmaj9/Dmaj7 + twinkling celesta music box bell accents.</p>
          <audio controls>
            <source src="${audioDataUri}" type="audio/wav">
          </audio>
        </div>

        <div class="spec-item">
          <span class="spec-label">Art Direction</span>
          <span class="spec-value">Sophisticated warm palette (#FFF9F2, #0A233F, #2F8F8A, #C27850) with playful handcrafted vector clip arts (zero AI distortion).</span>
        </div>

        <div class="spec-item">
          <span class="spec-label">Content Structure (Minimal Words, Maximum Visuals)</span>
          <span class="spec-value">
            • Step 1: 🛑 Pause All Words (Cognitive overload)<br>
            • Step 2: 🎧 Dim Sensory Noise (Quiet & deep pressure)<br>
            • Step 3: 🤍 Lend Your Calm (Co-regulation breathing)
          </span>
        </div>

        <div class="spec-item">
          <span class="spec-label">Target Audience</span>
          <span class="spec-value">Parents of toddlers, preschoolers, and neurodivergent children (ADHD/Autism/Sensory Needs) seeking gentle, actionable strategies.</span>
        </div>

        <div class="btn-group">
          <a href="./Sensory_Reset_Motion_Reel_15s_Music.mp4" download class="btn btn-primary">
            <span>Download 15s MP4 with Music</span>
          </a>
          <a href="./sensory_reset_square_1200x1200.png" download class="btn btn-secondary">
            <span>Download 1200x1200px Graphic</span>
          </a>
          <a href="./sensory_reset_pinterest_pin_1000x1500.png" download class="btn btn-secondary">
            <span>Download Pinterest Pin</span>
          </a>
        </div>
      </div>
    </div>
  </div>
</body>
</html>`;

const outPath = path.join(artifactDir, 'sensory_reset_interactive_player.html');
fs.writeFileSync(outPath, playerHtml);
console.log('Saved interactive player to:', outPath);
