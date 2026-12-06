const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const { loadConfig, loadCampaign, ENGINE_ROOT } = require('./config_loader');
const { publishTwitter } = require('./twitter_publisher');
const { publishLinkedIn } = require('./linkedin_publisher');
const { publishPinterest } = require('./pinterest_publisher');
const { publishInstagram } = require('./instagram_publisher');

function parseArgs() {
  const args = process.argv.slice(2);
  const options = {
    campaign: './campaigns/active_campaign.json',
    platform: 'all',
    config: null
  };

  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--campaign' && args[i + 1]) {
      options.campaign = args[++i];
    } else if (args[i] === '--platform' && args[i + 1]) {
      options.platform = args[++i].toLowerCase();
    } else if (args[i] === '--config' && args[i + 1]) {
      options.config = args[++i];
    }
  }

  return options;
}

async function runOrchestrator() {
  const options = parseArgs();
  console.log('===========================================================');
  console.log('🚀 SOCIAL MEDIA AUTOMATION ENGINE - CAMPAIGN ORCHESTRATOR');
  console.log('===========================================================');

  const config = loadConfig(options.config);
  const campaign = loadCampaign(options.campaign);

  console.log(`Campaign Name: ${campaign.name} (${campaign.id})`);
  console.log(`Target Platforms: ${options.platform}`);
  console.log(`Browser Profile: ${config.resolvedProfileDir}`);
  console.log('===========================================================\n');

  // Determine platforms to run
  const availablePlatforms = ['twitter', 'linkedin', 'pinterest', 'instagram'];
  let targetPlatforms = [];

  if (options.platform === 'all') {
    targetPlatforms = campaign.platforms || availablePlatforms;
  } else {
    const requested = options.platform.split(',').map(p => p.trim());
    targetPlatforms = requested.filter(p => availablePlatforms.includes(p));
  }

  if (targetPlatforms.length === 0) {
    console.error('No valid platforms selected to dispatch. Aborting.');
    process.exit(1);
  }

  // Determine which selected platforms require a Chromium browser session
  const needsBrowser = targetPlatforms.some(platform => {
    const platformData = campaign.content?.[platform];
    if (!platformData) return false;
    if (config.platforms?.[platform]?.enabled === false) return false;
    if (platform === 'instagram') {
      const igMode = (platformData.mode || config.platforms?.instagram?.mode || 'publish').toLowerCase();
      return igMode !== 'handoff' && platformData.handoff !== true;
    }
    return true;
  });

  let context = null;
  let page = null;
  if (needsBrowser) {
    context = await chromium.launchPersistentContext(config.resolvedProfileDir, {
      channel: config.browser?.channel || 'chrome',
      headless: Boolean(config.browser?.headless),
      viewport: config.browser?.viewport || { width: 1440, height: 900 },
      args: ['--start-maximized', '--disable-blink-features=AutomationControlled']
    });
    page = context.pages().length > 0 ? context.pages()[0] : await context.newPage();
  }

  const results = {
    campaignId: campaign.id,
    campaignName: campaign.name,
    dispatchedAt: new Date().toISOString(),
    platforms: {}
  };

  try {
    for (const platform of targetPlatforms) {
      const platformData = campaign.content?.[platform];
      if (!platformData) {
        console.warn(`[Skip] No content provided for ${platform} in campaign file.`);
        continue;
      }

      const isEnabled = config.platforms?.[platform]?.enabled !== false;
      if (!isEnabled) {
        console.log(`[Skip] Platform ${platform} is disabled in config.`);
        continue;
      }

      if (platform === 'twitter') {
        results.platforms.twitter = await publishTwitter(page, platformData, config, campaign.id);
      } else if (platform === 'linkedin') {
        results.platforms.linkedin = await publishLinkedIn(page, platformData, config, campaign.id);
      } else if (platform === 'pinterest') {
        results.platforms.pinterest = await publishPinterest(page, platformData, config, campaign.id);
      } else if (platform === 'instagram') {
        results.platforms.instagram = await publishInstagram(page, platformData, config, campaign.id, campaign);
      }
    }
  } catch (err) {
    console.error('Fatal execution error during orchestration:', err);
  } finally {
    if (context) {
      await context.close();
    }
  }

  // Save execution receipt to results folder
  const resultsDir = path.join(ENGINE_ROOT, 'results');
  fs.mkdirSync(resultsDir, { recursive: true });
  const receiptFilename = `dispatch_receipt_${campaign.id}_${Date.now()}.json`;
  const receiptPath = path.join(resultsDir, receiptFilename);
  fs.writeFileSync(receiptPath, JSON.stringify(results, null, 2));

  console.log('\n===========================================================');
  console.log('🏁 DISPATCH COMPLETE! Audit receipt saved to:');
  console.log(receiptPath);
  console.log('===========================================================');
  console.log(JSON.stringify(results, null, 2));

  return results;
}

if (require.main === module) {
  runOrchestrator().catch(err => {
    console.error('Orchestrator failed:', err);
    process.exit(1);
  });
}

module.exports = { runOrchestrator };
