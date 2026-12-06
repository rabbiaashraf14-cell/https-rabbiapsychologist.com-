import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';
import http from 'http';

const distDir = path.resolve('dist');
const outDir = path.resolve('public/screenshots');

function startStaticServer(port = 4324) {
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
    server.listen(port, () => resolve(server));
  });
}

async function run() {
  const port = 4324;
  const server = await startStaticServer(port);

  let browser;
  try {
    browser = await chromium.launch({ channel: 'msedge' });
  } catch (e) {
    browser = await chromium.launch({ channel: 'chrome' });
  }

  // 1. Desktop Form
  const desktopCtx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const desktopPage = await desktopCtx.newPage();
  await desktopPage.goto(`http://localhost:${port}/book/`, { waitUntil: 'networkidle' });
  await desktopPage.locator('#booking-request-form').scrollIntoViewIfNeeded();
  await desktopPage.waitForTimeout(500);
  await desktopPage.screenshot({ path: path.join(outDir, 'book-form-desktop.png') });

  // 2. Mobile Form - scroll directly to the button
  const mobileCtx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const mobilePage = await mobileCtx.newPage();
  await mobilePage.goto(`http://localhost:${port}/book/`, { waitUntil: 'networkidle' });
  await mobilePage.locator('#btn-send-whatsapp-booking').scrollIntoViewIfNeeded();
  await mobilePage.waitForTimeout(500);
  await mobilePage.screenshot({ path: path.join(outDir, 'book-form-mobile.png') });

  await browser.close();
  server.close();
  console.log('Updated screenshots captured.');
}

run().catch(console.error);
