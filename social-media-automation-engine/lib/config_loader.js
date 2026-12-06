const path = require('path');
const fs = require('fs');

const ENGINE_ROOT = path.resolve(__dirname, '..');

function loadConfig(customConfigPath = null) {
  const configPath = customConfigPath 
    ? path.resolve(customConfigPath) 
    : path.join(ENGINE_ROOT, 'config', 'config.json');

  if (!fs.existsSync(configPath)) {
    const samplePath = path.join(ENGINE_ROOT, 'config', 'config.sample.json');
    if (fs.existsSync(samplePath)) {
      console.log(`[Config] config.json not found, copying from config.sample.json...`);
      fs.copyFileSync(samplePath, configPath);
    } else {
      throw new Error(`Configuration file not found at ${configPath}`);
    }
  }

  const raw = fs.readFileSync(configPath, 'utf8');
  const config = JSON.parse(raw);

  // Resolve Profile Directory
  config.resolvedProfileDir = resolveProfileDir(config);

  return config;
}

function resolveProfileDir(config) {
  const browserConf = config.browser || {};
  const requestedDir = browserConf.profileDir || 'AUTO';

  if (requestedDir !== 'AUTO') {
    if (path.isAbsolute(requestedDir)) {
      return requestedDir;
    }
    return path.resolve(ENGINE_ROOT, requestedDir);
  }

  // AUTO Resolution logic:
  // 1. Check local engine profiles folder
  const localProfile = path.resolve(ENGINE_ROOT, browserConf.localProfileDir || './profiles/chrome_session');
  if (fs.existsSync(localProfile)) {
    return localProfile;
  }

  // 2. Check user profile directory fallback
  const fallbackName = browserConf.fallbackUserProfileDir || '.chrome-social-agent';
  const userProfileFallback = path.join(process.env.USERPROFILE || '', fallbackName);
  if (fs.existsSync(userProfileFallback)) {
    return userProfileFallback;
  }

  // 3. Default to local folder and ensure it exists
  fs.mkdirSync(localProfile, { recursive: true });
  return localProfile;
}

function resolveAssetPath(filePath) {
  if (!filePath) return null;
  if (Array.isArray(filePath)) {
    return filePath.map(p => resolveAssetPath(p));
  }
  if (path.isAbsolute(filePath)) {
    return filePath;
  }
  return path.resolve(ENGINE_ROOT, filePath);
}

function loadCampaign(campaignPath) {
  const fullPath = path.isAbsolute(campaignPath)
    ? campaignPath
    : path.resolve(ENGINE_ROOT, campaignPath);

  if (!fs.existsSync(fullPath)) {
    throw new Error(`Campaign file not found at: ${fullPath}`);
  }

  const raw = fs.readFileSync(fullPath, 'utf8');
  const campaign = JSON.parse(raw);

  // Normalize media paths inside campaign
  if (campaign.content) {
    for (const [platform, data] of Object.entries(campaign.content)) {
      if (data.media) {
        data.resolvedMedia = resolveAssetPath(data.media);
      }
    }
  }

  return campaign;
}

module.exports = {
  ENGINE_ROOT,
  loadConfig,
  resolveProfileDir,
  resolveAssetPath,
  loadCampaign
};
