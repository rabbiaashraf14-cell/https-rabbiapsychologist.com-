const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const { loadConfig, ENGINE_ROOT } = require('./config_loader');

async function verifySessions() {
  const isOpenMode = process.argv.includes('--open');
  const config = loadConfig();
  const proofDir = path.join(ENGINE_ROOT, 'proofs', 'session_verification');
  fs.mkdirSync(proofDir, { recursive: true });

  console.log('===========================================================');
  console.log('🔍 SOCIAL SESSION VERIFICATION & SETUP AGENT');
  console.log('===========================================================');
  console.log(`Profile Path: ${config.resolvedProfileDir}`);
  console.log(`Mode: ${isOpenMode ? 'MANUAL LOGIN / INTERACTIVE SETUP' : 'AUTOMATED VERIFICATION'}`);
  console.log('===========================================================\n');

  const context = await chromium.launchPersistentContext(config.resolvedProfileDir, {
    channel: config.browser?.channel || 'chrome',
    headless: false,
    viewport: { width: 1440, height: 900 },
    args: ['--start-maximized', '--disable-blink-features=AutomationControlled']
  });

  const page = context.pages().length > 0 ? context.pages()[0] : await context.newPage();

  if (isOpenMode) {
    console.log('[Setup Mode] Opening all 4 social platforms in tabs for one-time authentication...');
    
    // Tab 1: Twitter
    await page.goto('https://x.com/login', { waitUntil: 'domcontentloaded' }).catch(() => {});
    
    // Tab 2: LinkedIn
    const p2 = await context.newPage();
    await p2.goto('https://www.linkedin.com/login', { waitUntil: 'domcontentloaded' }).catch(() => {});

    // Tab 3: Pinterest
    const p3 = await context.newPage();
    await p3.goto('https://www.pinterest.com/login/', { waitUntil: 'domcontentloaded' }).catch(() => {});

    // Tab 4: Instagram
    const p4 = await context.newPage();
    await p4.goto('https://www.instagram.com/accounts/login/', { waitUntil: 'domcontentloaded' }).catch(() => {});

    console.log('\n===========================================================');
    console.log('👉 INSTRUCTIONS:');
    console.log('1. Log into your accounts in each tab.');
    console.log('2. Complete any two-factor or security verifications.');
    console.log('3. Close the browser window when finished.');
    console.log('Your session tokens will be saved automatically in the profile directory.');
    console.log('===========================================================');

    // Wait for user to close browser
    await new Promise(resolve => {
      context.on('close', resolve);
    });
    console.log('Browser closed. Profile sessions saved.');
    return;
  }

  // Verification mode
  const statuses = {};

  // 1. Twitter Check
  console.log('[1/4] Checking Twitter/X connection...');
  try {
    await page.goto('https://x.com/home', { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForTimeout(4000);

    const twCookies = await context.cookies(['https://x.com', 'https://twitter.com']);
    const hasTwCookie = twCookies.some(c => (c.name === 'auth_token' || c.name === 'twid') && (c.expires === -1 || c.expires * 1000 > Date.now()));

    const loggedIn = hasTwCookie || await page.evaluate(() => {
      const isLogin = window.location.href.includes('/login') || window.location.href.includes('/i/flow/login');
      return !isLogin && Boolean(
        document.querySelector('a[data-testid="AppTabBar_Profile_Link"]') ||
        document.querySelector('div[data-testid="tweetButtonInline"]') ||
        document.querySelector('div[data-testid="SideNav_AccountSwitcher_Button"]') ||
        document.querySelector('div[data-testid="tweetTextarea_0"]')
      );
    });

    const proof = path.join(proofDir, 'twitter_status.png');
    await page.screenshot({ path: proof });
    statuses.twitter = {
      connected: loggedIn,
      proof: 'proofs/session_verification/twitter_status.png'
    };
    console.log(` Twitter/X: ${loggedIn ? '✅ CONNECTED' : '❌ NOT LOGGED IN'}`);
  } catch (e) {
    statuses.twitter = { connected: false, error: e.message };
    console.log(` Twitter/X: ❌ ERROR (${e.message})`);
  }

  // 2. LinkedIn Check
  console.log('\n[2/4] Checking LinkedIn connection...');
  try {
    const liConf = config.platforms?.linkedin || {};
    const checkUrl = liConf.adminPostsUrl || 'https://www.linkedin.com/feed/';
    await page.goto(checkUrl, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForTimeout(4000);

    const liCookies = await context.cookies(['https://www.linkedin.com']);
    const hasLiCookie = liCookies.some(c => c.name === 'li_at' && (c.expires === -1 || c.expires * 1000 > Date.now()));

    const loggedIn = hasLiCookie || await page.evaluate(() => {
      const isLoginUrl = window.location.href.includes('/login') || window.location.href.includes('/authwall') || window.location.href.includes('/checkpoint');
      const hasNav = Boolean(document.querySelector('nav.global-nav') || document.querySelector('img.global-nav__me-photo') || document.querySelector('div.feed-identity-module'));
      const hasPostBtn = [...document.querySelectorAll('button, div[role="button"], div')].some(b => {
        const txt = (b.innerText || '').trim();
        const aria = (b.getAttribute('aria-label') || '').trim();
        return txt === 'Start a post' || aria === 'Start a post';
      });
      const isFeed = window.location.href.includes('/feed');
      return (hasNav || hasPostBtn || isFeed) && !isLoginUrl;
    });

    const proof = path.join(proofDir, 'linkedin_status.png');
    await page.screenshot({ path: proof });
    statuses.linkedin = {
      connected: loggedIn,
      proof: 'proofs/session_verification/linkedin_status.png'
    };
    console.log(` LinkedIn: ${loggedIn ? '✅ CONNECTED' : '❌ NOT LOGGED IN'}`);
  } catch (e) {
    statuses.linkedin = { connected: false, error: e.message };
    console.log(` LinkedIn: ❌ ERROR (${e.message})`);
  }

  // 3. Pinterest Check
  console.log('\n[3/4] Checking Pinterest connection...');
  try {
    await page.goto('https://www.pinterest.com/pin-creation-tool/', { waitUntil: 'domcontentloaded', timeout: 35000 });
    await page.waitForTimeout(4000);

    const pCookies = await context.cookies(['https://www.pinterest.com']);
    const hasPCookie = pCookies.some(c => (c.name === '_auth' || c.name === '_pinterest_sess'));

    const loggedIn = hasPCookie || await page.evaluate(() => {
      const isLoginUrl = window.location.href.includes('/login');
      const hasHeader = Boolean(
        document.querySelector('div[data-test-id="header-profile"]') ||
        document.querySelector('input#storyboard-selector-title') ||
        document.querySelector('input[type="file"]')
      );
      return !isLoginUrl && hasHeader;
    });

    const proof = path.join(proofDir, 'pinterest_status.png');
    await page.screenshot({ path: proof });
    statuses.pinterest = {
      connected: loggedIn,
      proof: 'proofs/session_verification/pinterest_status.png'
    };
    console.log(` Pinterest: ${loggedIn ? '✅ CONNECTED' : '❌ NOT LOGGED IN'}`);
  } catch (e) {
    statuses.pinterest = { connected: false, error: e.message };
    console.log(` Pinterest: ❌ ERROR (${e.message})`);
  }

  // 4. Instagram Check
  console.log('\n[4/4] Checking Instagram connection...');
  try {
    await page.goto('https://www.instagram.com/', { waitUntil: 'commit', timeout: 40000 });
    await page.waitForTimeout(5000);

    const igCookies = await context.cookies(['https://www.instagram.com']);
    const hasIgCookie = igCookies.some(c => (c.name === 'sessionid' || c.name === 'ds_user_id'));

    const loggedIn = hasIgCookie || await page.evaluate(() => {
      const isLoginUrl = window.location.href.includes('/accounts/login');
      const hasNav = Boolean(
        document.querySelector('svg[aria-label="New post"]') ||
        document.querySelector('svg[aria-label="Create"]') ||
        document.querySelector('svg[aria-label="Home"]')
      );
      return !isLoginUrl && hasNav;
    });

    const proof = path.join(proofDir, 'instagram_status.png');
    await page.screenshot({ path: proof });
    statuses.instagram = {
      connected: loggedIn,
      proof: 'proofs/session_verification/instagram_status.png'
    };
    console.log(` Instagram: ${loggedIn ? '✅ CONNECTED' : '❌ NOT LOGGED IN'}`);
  } catch (e) {
    statuses.instagram = { connected: false, error: e.message };
    console.log(` Instagram: ❌ ERROR (${e.message})`);
  }

  await context.close();

  // Save status report to results
  const resultsDir = path.join(ENGINE_ROOT, 'results');
  fs.mkdirSync(resultsDir, { recursive: true });
  fs.writeFileSync(path.join(resultsDir, 'session_status.json'), JSON.stringify(statuses, null, 2));

  console.log('\n===========================================================');
  console.log('SUMMARY OF SOCIAL MEDIA CONNECTIONS:');
  console.log('===========================================================');
  console.log(JSON.stringify(statuses, null, 2));
  console.log('===========================================================');
  console.log('Status screenshots saved in proofs/session_verification/');
}

if (require.main === module) {
  verifySessions().catch(err => {
    console.error('Session verification failed:', err);
    process.exit(1);
  });
}

module.exports = { verifySessions };
