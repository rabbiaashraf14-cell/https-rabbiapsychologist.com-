import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';
import http from 'http';

const distDir = path.resolve('dist');
const outDir = path.resolve('public/screenshots');

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

// Simple static server for dist/
function startStaticServer(port = 4322) {
  const mimeTypes = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'text/javascript',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.webp': 'image/webp',
    '.svg': 'image/svg+xml',
    '.json': 'application/json'
  };

  const server = http.createServer((req, res) => {
    let reqPath = decodeURI(req.url.split('?')[0].split('#')[0]);
    if (reqPath.endsWith('/')) {
      reqPath += 'index.html';
    } else if (!path.extname(reqPath)) {
      reqPath += '/index.html';
    }

    const filePath = path.join(distDir, reqPath);
    if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
      const ext = path.extname(filePath);
      res.writeHead(200, { 'Content-Type': mimeTypes[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    } else {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('Not found');
    }
  });

  return new Promise((resolve) => {
    server.listen(port, () => {
      console.log(`Static preview server listening at http://localhost:${port}`);
      resolve(server);
    });
  });
}

async function run() {
  const port = 4322;
  const server = await startStaticServer(port);

  console.log('Launching browser with Edge channel...');
  let browser;
  try {
    browser = await chromium.launch({ channel: 'msedge' });
  } catch (e) {
    browser = await chromium.launch({ channel: 'chrome' });
  }

  // 1. Desktop Context
  const desktopCtx = await browser.newContext({
    viewport: { width: 1280, height: 900 }
  });
  const desktopPage = await desktopCtx.newPage();

  console.log('Capturing School Partnerships Desktop...');
  await desktopPage.goto(`http://localhost:${port}/school-partnerships/`, { waitUntil: 'networkidle' });
  // Scroll to #senco-retainer
  const sencoSection = desktopPage.locator('#senco-retainer');
  await sencoSection.scrollIntoViewIfNeeded();
  await desktopPage.waitForTimeout(500);
  await desktopPage.screenshot({ path: path.join(outDir, 'school-partnerships-desktop-senco.png') });

  // Scroll to hero
  await desktopPage.evaluate(() => window.scrollTo(0, 0));
  await desktopPage.waitForTimeout(300);
  await desktopPage.screenshot({ path: path.join(outDir, 'school-partnerships-desktop-hero.png') });

  console.log('Capturing Book Consultation Desktop...');
  await desktopPage.goto(`http://localhost:${port}/book/`, { waitUntil: 'networkidle' });
  await desktopPage.waitForTimeout(500);
  await desktopPage.screenshot({ path: path.join(outDir, 'book-consultation-desktop.png') });

  // 2. Mobile Context (iPhone 14 / 390x844)
  const mobileCtx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true
  });
  const mobilePage = await mobileCtx.newPage();

  console.log('Capturing School Partnerships Mobile...');
  await mobilePage.goto(`http://localhost:${port}/school-partnerships/`, { waitUntil: 'networkidle' });
  const mobileSenco = mobilePage.locator('#senco-retainer');
  await mobileSenco.scrollIntoViewIfNeeded();
  await mobilePage.waitForTimeout(500);
  await mobilePage.screenshot({ path: path.join(outDir, 'school-partnerships-mobile-senco.png') });

  console.log('Capturing Book Consultation Mobile...');
  await mobilePage.goto(`http://localhost:${port}/book/`, { waitUntil: 'networkidle' });
  await mobilePage.waitForTimeout(500);
  await mobilePage.screenshot({ path: path.join(outDir, 'book-consultation-mobile.png') });

  await browser.close();
  server.close();
  console.log('All screenshots captured successfully in', outDir);
}

run().catch(err => {
  console.error('Error during screenshot capture:', err);
  process.exit(1);
});
