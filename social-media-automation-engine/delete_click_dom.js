const { chromium } = require('./node_modules/playwright');
const path = require('path');

(async () => {
  const profileDir = path.resolve(__dirname, 'profiles', 'chrome_session');
  const context = await chromium.launchPersistentContext(profileDir, {
    channel: 'chrome',
    headless: true,
    viewport: { width: 1440, height: 900 },
    args: ['--disable-blink-features=AutomationControlled']
  });

  const page = context.pages()[0] || await context.newPage();
  console.log('Navigating to activity...');
  await page.goto('https://www.linkedin.com/in/rabbiapsychologist/recent-activity/all/', { waitUntil: 'commit', timeout: 35000 });
  await page.waitForTimeout(5000);

  // 1. Open menu exactly as in do_delete_linkedin
  await page.evaluate(() => {
    const buttons = [...document.querySelectorAll('button')];
    const dotBtn = buttons.find(b => {
      const aria = b.getAttribute('aria-label') || '';
      return aria.includes('control menu') || aria.includes('More actions');
    });
    if (dotBtn) dotBtn.click();
  });
  await page.waitForTimeout(2000);

  // 2. Dump menu options
  const menuInfo = await page.evaluate(() => {
    return [...document.querySelectorAll('*')].filter(el => {
      const t = (el.innerText || '').toLowerCase();
      return t === 'delete post' || t.includes('delete');
    }).map(el => ({
      tag: el.tagName,
      role: el.getAttribute('role'),
      text: el.innerText,
      class: el.className
    }));
  });
  console.log('MENU_INFO:', JSON.stringify(menuInfo, null, 2));

  // 3. Click Delete post via DOM click
  const clicked = await page.evaluate(() => {
    const all = [...document.querySelectorAll('*')];
    const item = all.find(el => el.innerText && el.innerText.trim() === 'Delete post');
    if (item) {
      item.click();
      const parent = item.closest('div[role="button"]') || item.closest('li') || item.parentElement;
      if (parent) parent.click();
      return 'CLICKED_DOM_DELETE';
    }
    return 'NOT_FOUND';
  });
  console.log('CLICK_RESULT:', clicked);
  await page.waitForTimeout(2500);

  // 4. Click confirm button
  const confirmResult = await page.evaluate(() => {
    const buttons = [...document.querySelectorAll('button')];
    const delConfirm = buttons.find(b => b.innerText && b.innerText.trim().toLowerCase() === 'delete');
    if (delConfirm) {
      delConfirm.click();
      return 'CLICKED_CONFIRM';
    }
    return 'NO_CONFIRM_FOUND';
  });
  console.log('CONFIRM_RESULT:', confirmResult);
  await page.waitForTimeout(4000);

  await page.screenshot({ path: path.join(__dirname, 'proofs', 'linkedin_final_deleted.png') });
  await context.close();
})();
