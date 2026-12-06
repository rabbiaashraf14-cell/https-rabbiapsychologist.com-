# Enterprise Deployment and Client Onboarding Guide

This document describes how to deploy the Social Media Automation Engine across new corporate clients, partner agencies, and internal subsidiaries.

===============================================================================

## Architecture Overview

The automation suite operates on a decoupled architecture:

```
[Windows Batch Scripts] (.bat)
        │
        ▼
[Node.js Orchestration Layer] (lib/orchestrator.js)
        │
        ▼
[Playwright Headless / Headful Chromium Engine]
        │
        ▼
[Dedicated Local Profile Directory] (profiles/chrome_session)
        │
        ▼
[Target Platforms: Twitter/X, LinkedIn, Pinterest, Instagram]
```

===============================================================================

## Step by Step Client Onboarding Workflow

### Phase 1: Package Distribution

1. Copy the entire `social-media-automation-engine` directory to the target client machine (e.g. `C:\Automation\social-media-automation-engine`).
2. Verify that Node.js 18 or higher is installed on the machine.
3. Open the folder and double click `05_install_prerequisites.bat`.

### Phase 2: Configuration Customization

1. Navigate to the `config/` subfolder.
2. Open `config.json` in any text editor.
3. Replace the placeholder values with the client details:
   - company.name: The official company name.
   - company.legalName: The registered legal entity name.
   - company.tagline: The official business tagline.
   - company.website: The primary corporate URL.
   - platforms.twitter.username: The corporate Twitter handle.
   - platforms.linkedin.companyId: The numeric LinkedIn Organization ID.
   - platforms.pinterest.username: The client Pinterest handle.
   - platforms.pinterest.defaultBoard: The primary Pinterest board name.
   - platforms.instagram.username: The corporate Instagram handle.
4. Save the file.

### Phase 3: One Time Authentication

1. Double click `01_setup_and_login.bat`.
2. Chrome will launch with the dedicated isolated profile.
3. Sign into Twitter, LinkedIn, Pinterest, and Instagram in the respective tabs.
4. Complete any required two factor authentication checks.
5. Close the browser window when completed.
6. Run `02_verify_accounts.bat` to confirm that all four channels report green CONNECTED status.

### Phase 4: Campaign Preparation

1. Place creative graphics, infographics, or animation files into the `assets/` directory.
2. Edit `campaigns/active_campaign.json` or create a new campaign JSON file:
   - Provide platform specific copy.
   - Provide target hashtags.
   - Set relative paths to media in `assets/`.
   - Set destination links.

### Phase 5: Production Dispatch

1. Double click `03_dispatch_campaign.bat` to publish immediately across all channels.
2. Alternatively, double click `04_quick_post_single_platform.bat` to post to a single platform or pick a specific campaign file.
3. Check the `proofs/` folder for timestamped screenshot receipts confirming live publication.
4. Inspect `results/` for detailed JSON audit logs containing status and live URLs.

===============================================================================

## Corporate Security and Data Isolation

- Credential Safety: Passwords and two factor recovery keys are never hardcoded in scripts or configuration files. Authentication is handled through native session cookies inside the isolated Chrome user profile.
- Sandbox Boundary: The profile directory remains entirely local to the engine folder or designated user directory. It does not tamper with personal browser profiles or default user sessions.
- Audit Trail: Every dispatch writes an immutable timestamped JSON receipt in `results/` and captures full resolution desktop screenshots in `proofs/` for legal compliance and reporting.

===============================================================================

## Common Troubleshooting Scenarios

1. Platform Session Expired:
   - Symptom: `02_verify_accounts.bat` marks a platform as NOT LOGGED IN.
   - Resolution: Run `01_setup_and_login.bat`, re authenticate in the open tab, and close the browser.

2. Twitter Tweet Length Limits:
   - Symptom: Twitter Post button remains disabled.
   - Resolution: Free accounts are limited to 280 characters. Premium accounts support up to 25,000 characters. Adjust tweet copy in campaign JSON accordingly.

3. Pinterest Board Missing:
   - Symptom: Pinterest Publish button stays grey.
   - Resolution: Ensure at least one board exists on the Pinterest account. Update `config.json` with the exact board name.

4. Instagram Image Ratio:
   - Symptom: Instagram crop warning or dialog stall.
   - Resolution: Use 1 to 1 square (1080x1080) or 4 to 5 portrait (1080x1350) images. For carousels, ensure all slides share the identical aspect ratio.
