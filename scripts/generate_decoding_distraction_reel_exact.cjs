const { chromium } = require('../social-media-automation-engine/node_modules/playwright');
const { execFileSync } = require('child_process');
const path = require('path');
const fs = require('fs');

function toBase64(filePath) {
  if (!fs.existsSync(filePath)) throw new Error(`Missing image: ${filePath}`);
  return `data:image/jpeg;base64,${fs.readFileSync(filePath).toString('base64')}`;
}

(async () => {
  const artifactDir = 'C:\\Users\\rabbi\\.gemini\\antigravity\\brain\\016cc8b1-9141-4d0c-abcd-a4da2fd98e31';
  const assetsDir = path.resolve('social-media-automation-engine', 'assets');
  const zipDir = path.join(assetsDir, 'decoding_distraction_zip');
  const tempDir = path.join(assetsDir, 'decoding_reel_frames_temp');
  fs.mkdirSync(tempDir, { recursive: true });

  const img1 = toBase64(path.join(zipDir, '01_Hook.jpg'));
  const img2 = toBase64(path.join(zipDir, '02_Rabbia_Ashraf.jpg'));
  const img3 = toBase64(path.join(zipDir, '03_Discussion.jpg'));
  const img4 = toBase64(path.join(zipDir, '04_Closing.jpg'));

  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1080, height: 1920 });

  const html = `<!DOCTYPE html>
  <html>
  <head>
    <meta charset="utf-8">
    <style>
      * { margin: 0; padding: 0; box-sizing: border-box; }
      body {
        width: 1080px;
        height: 1920px;
        overflow: hidden;
        background: #000;
        position: relative;
      }
      img.slide {
        position: absolute;
        inset: 0;
        width: 1080px;
        height: 1920px;
        object-fit: cover;
        transform-origin: center center;
        display: none;
      }
    </style>
  </head>
  <body>
    <img id="s1" class="slide" src="${img1}" />
    <img id="s2" class="slide" src="${img2}" />
    <img id="s3" class="slide" src="${img3}" />
    <img id="s4" class="slide" src="${img4}" />

    <script>
      // Deterministic frame renderer following exact storyboard:
      // 0 - 3 s   (frames 0..89):   01_Hook.jpg, gentle push-in up to 3% zoom
      // 3 - 7 s   (frames 90..209): 02_Rabbia_Ashraf.jpg, gentle push-in up to 3% zoom
      // 7 - 12 s  (frames 210..359):03_Discussion.jpg, gentle push-in up to 3% zoom
      // 12 - 15 s (frames 360..449):04_Closing.jpg, held completely still
      window.renderFrame = function(frameIdx) {
        const els = ['s1', 's2', 's3', 's4'].map(id => document.getElementById(id));
        els.forEach(el => { el.style.display = 'none'; });

        if (frameIdx < 90) {
          const p = frameIdx / 89;
          const zoom = 1.0 + 0.03 * p;
          els[0].style.display = 'block';
          els[0].style.transform = 'scale(' + zoom.toFixed(5) + ')';
        } else if (frameIdx < 210) {
          const p = (frameIdx - 90) / 119;
          const zoom = 1.0 + 0.03 * p;
          els[1].style.display = 'block';
          els[1].style.transform = 'scale(' + zoom.toFixed(5) + ')';
        } else if (frameIdx < 360) {
          const p = (frameIdx - 210) / 149;
          const zoom = 1.0 + 0.03 * p;
          els[2].style.display = 'block';
          els[2].style.transform = 'scale(' + zoom.toFixed(5) + ')';
        } else {
          els[3].style.display = 'block';
          els[3].style.transform = 'scale(1)';
        }
      };
    </script>
  </body>
  </html>`;

  await page.setContent(html, { waitUntil: 'load' });

  const fps = 30;
  const totalFrames = 450; // 15.0 seconds @ 30fps

  console.log(`Rendering ${totalFrames} exact frames (1080x1920 @ 30fps)...`);
  for (let f = 0; f < totalFrames; f++) {
    await page.evaluate((idx) => window.renderFrame(idx), f);
    const framePath = path.join(tempDir, `frame_${String(f).padStart(4, '0')}.jpg`);
    await page.screenshot({ path: framePath, type: 'jpeg', quality: 95 });
    if (f % 60 === 0) console.log(`Rendered frame ${f}/${totalFrames}`);
  }

  // Save verification screenshots at each segment midpoint
  const checkFrames = [
    { idx: 45, name: 'decoding_reel_check_01_hook.jpg' },
    { idx: 150, name: 'decoding_reel_check_02_rabbia.jpg' },
    { idx: 285, name: 'decoding_reel_check_03_discussion.jpg' },
    { idx: 405, name: 'decoding_reel_check_04_closing.jpg' }
  ];
  for (const cf of checkFrames) {
    fs.copyFileSync(
      path.join(tempDir, `frame_${String(cf.idx).padStart(4, '0')}.jpg`),
      path.join(artifactDir, cf.name)
    );
  }

  await browser.close();

  const ffmpegPath = require('../social-media-automation-engine/node_modules/ffmpeg-static');
  const outMp4 = path.join(assetsDir, 'Decoding_Distraction_Reel_15s_Silent.mp4');
  const artifactMp4 = path.join(artifactDir, 'Decoding_Distraction_Reel_15s_Silent.mp4');

  console.log('Encoding silent 1080x1920 H.264 MP4...');
  execFileSync(ffmpegPath, [
    '-y',
    '-framerate', String(fps),
    '-i', path.join(tempDir, 'frame_%04d.jpg'),
    '-c:v', 'libx264',
    '-pix_fmt', 'yuv420p',
    '-profile:v', 'high',
    '-level', '4.1',
    '-crf', '17',
    '-preset', 'medium',
    '-an',
    '-movflags', '+faststart',
    outMp4
  ], { stdio: 'inherit' });

  fs.copyFileSync(outMp4, artifactMp4);
  console.log(`SUCCESS! Exported silent H.264 MP4: ${outMp4}`);
  console.log(`Copied to artifact directory: ${artifactMp4}`);

  fs.rmSync(tempDir, { recursive: true, force: true });
})();
