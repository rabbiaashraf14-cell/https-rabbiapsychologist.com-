# Social Media Automation Engine

Enterprise grade multi platform social media publishing engine for Windows.

This self contained portable suite automates scheduled publishing, media attachments, long form thought leadership, and live URL verification across four core business channels:

1. Twitter / X
2. LinkedIn Company Pages
3. Pinterest
4. Instagram

All sessions, cookie stores, browser automation runners, and Windows batch launchers are pre configured so any organization or client company can deploy social campaigns in minutes.

===============================================================================

## Package Structure

The package contains everything required to configure, test, and dispatch campaigns:

```
social-media-automation-engine/
│
├── 01_setup_and_login.bat             # Launches Chrome for one time manual sign in across all 4 channels
├── 02_verify_accounts.bat             # Automated connection validator with screenshot receipts
├── 03_dispatch_campaign.bat           # Dispatches active campaign to all configured platforms
├── 04_quick_post_single_platform.bat  # Interactive menu to select single channel or specific campaign
├── 05_install_prerequisites.bat       # Installs Node.js dependencies and Playwright browser components
│
├── package.json                       # Standalone dependencies definition
├── config/
│   ├── config.json                    # Active production configuration
│   └── config.sample.json             # Blank template for onboarding new client companies
│
├── campaigns/
│   ├── active_campaign.json           # Default active campaign ready to run
│   ├── sample_campaign_image.json     # Single image infographic campaign template
│   ├── sample_campaign_gif.json       # Animated GIF campaign template
│   ├── sample_campaign_carousel.json  # Multi slide Instagram carousel template
│   └── sample_campaign_text_only.json # Text only post template
│
├── lib/
│   ├── config_loader.js               # Dynamic path and profile resolver
│   ├── twitter_publisher.js           # Twitter publisher with anti popover trailing space formatting
│   ├── linkedin_publisher.js          # LinkedIn publisher with file chooser and dialog tracking
│   ├── pinterest_publisher.js         # Pinterest publisher with React Fiber keyboard entry and board selector
│   ├── instagram_publisher.js         # Instagram publisher with carousel and crop bypass
│   ├── orchestrator.js                # Unified multi platform dispatcher
│   └── verify_sessions.js             # Session health auditor and interactive setup launcher
│
├── assets/                            # Creative media store for infographics, gifs, and slides
├── proofs/                            # Automated screenshots captured during dispatch and validation
└── results/                           # JSON execution logs and audit receipts for every dispatch
```

===============================================================================

## Prerequisites

1. Operating System: Windows 10, Windows 11, or Windows Server.
2. Node.js: Version 18 or higher (Download from https://nodejs.org).
3. Google Chrome: Official stable release installed in standard system path.

===============================================================================

## Quick Start Guide for New Companies

Follow these three simple steps to start publishing for any company:

### Step 1: Install Dependencies

Double click:
`05_install_prerequisites.bat`

This will install the required Playwright automation package and ensure browser drivers are ready.

### Step 2: One Time Account Authentication

Double click:
`01_setup_and_login.bat`

A dedicated Chrome browser window will open displaying four tabs:
- Twitter / X Login
- LinkedIn Login
- Pinterest Login
- Instagram Login

Log into each corporate account, complete any security or two factor verifications, and then close the browser window. All session tokens, cookies, and local credentials are permanently saved in the local profile store.

### Step 3: Verify Connections

Double click:
`02_verify_accounts.bat`

The automated checker will visit each channel, verify that the session is active and authenticated, and save visual proof screenshots in `proofs/session_verification/`.

### Step 4: Dispatch Your First Campaign

Double click:
`03_dispatch_campaign.bat`

The engine will load `campaigns/active_campaign.json` and publish the campaign sequentially across Twitter, LinkedIn, Pinterest, and Instagram with live screenshot proof saved in `proofs/`.

===============================================================================

## Platform Specific Automation Mechanics

The engine incorporates battle tested workarounds for common platform hurdles:

### Twitter / X
- Trailing Space Safeguard: Automatically appends a trailing space after the final hashtag to prevent Twitter from opening its hashtag typeahead popover, which otherwise intercepts click events on the post button.
- Ad Preference Bypass: Automatically dismisses personalized ad banners.

### LinkedIn
- Company Admin Routing: Posts directly via company admin endpoints (`https://www.linkedin.com/company/<COMPANY_ID>/admin/page-posts/`) with full file chooser event handling.
- Modal Recovery: Automatically clears lingering drafts or discard dialogs before opening a new post.

### Pinterest
- Clean Canvas: Clicks Create new to ensure a fresh pin draft.
- React Fiber Input: Uses keyboard text insertion into contenteditable description nodes to ensure Pinterest internal state recognizes text input and unlocks the red Publish button.
- Board Dropdown Selection: Automatically opens the board menu and selects either the designated board or the first available option.

### Instagram
- Carousel Support: Accepts an array of image slide paths and uploads them simultaneously, creating swipeable carousels.
- Menu Navigation: Targets the exact post icon in the creation popover to bypass container click ambiguities.
- Upload Polling: Monitors dialog dismissal and server confirmation before moving to the next platform.

===============================================================================

## How to Customize for Other Companies

1. Open `config/config.json`.
2. Update company metadata (company name, website, contact email).
3. Update social handles and identifiers:
   - `twitter.username`: Target Twitter handle.
   - `linkedin.companyId`: Numeric LinkedIn company page ID.
   - `pinterest.username`: Pinterest profile username.
   - `pinterest.defaultBoard`: Name of preferred Pinterest board.
   - `instagram.username`: Target Instagram username.
4. Drop your creative media files into `assets/`.
5. Edit `campaigns/active_campaign.json` with your custom copy, tags, and media paths.
6. Run `03_dispatch_campaign.bat` or use `04_quick_post_single_platform.bat` to publish.
