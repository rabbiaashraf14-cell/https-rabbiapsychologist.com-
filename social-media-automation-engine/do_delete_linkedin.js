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

  // Click the three dots on the first post
  const clickedDots = await page.evaluate(() => {
    // Look for button near Rabbia Ashraf
    const buttons = [...document.querySelectorAll('button')];
    const dotBtn = buttons.find(b => {
      const aria = b.getAttribute('aria-label') || '';
      return aria.includes('control menu') || aria.includes('More actions') || b.innerText.includes('…') || b.querySelector('svg[data-test-icon*="overflow"]');
    });
    if (dotBtn) {
      dotBtn.click();
      return 'CLICKED_DOT_BTN: ' + dotBtn.getAttribute('aria-label');
    }
    // Fallback: look for button with class containing overflow or ellipsis
    const altBtn = document.querySelector('div.feed-shared-update-v2 button[id*="overflow"], button.feed-shared-control-menu__trigger');
    if (altBtn) {
      altBtn.click();
      return 'CLICKED_ALT_BTN';
    }
    return 'NOT_FOUND';
  });
  console.log('Dot button result:', clickedDots);
  await page.waitForTimeout(2000);

  // Click Delete post in the dropdown
  const clickedDelete = await page.evaluate(() => {
    const items = [...document.querySelectorAll('li, div[role="button"], span, button')];
    const delItem = items.find(el => el.textContent.trim().toLowerCase().includes('delete post'));
    if (delItem) {
      delItem.click();
      return 'CLICKED_DELETE_POST';
    }
    return 'NO_DELETE_ITEM';
  });
  console.log('Delete item result:', clickedDelete);
  await page.waitForTimeout(2000);

  // Confirm delete in modal
  const confirmed = await page.evaluate(() => {
    const modalButtons = [...document.querySelectorAll('div[role="dialog"] button, div[role="alertdialog"] button')];
    const confirm = modalButtons.find(b => b.textContent.trim().toLowerCase() === 'delete');
    if (confirm) {
      confirm.click();
      return 'CONFIRMED_DELETE';
    }
    return 'NO_CONFIRM_BTN';
  });
  console.log('Confirm result:', confirmed);
  await page.waitForTimeout(4000);

  await page.screenshot({ path: path.join(__dirname, 'proofs', 'linkedin_deleted_live_proof.png') });
  await context.close();
})();
