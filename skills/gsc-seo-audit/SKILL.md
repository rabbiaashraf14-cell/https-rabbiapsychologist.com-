---
name: gsc-seo-audit
description: Audit Google Search Console exports (Performance, Generative AI Features, Coverage) for rabbiapsychologist.com to fix CTR leaks, trailing-slash canonicals, E-E-A-T freshness, and AI Overview click-through hooks.
---

# Google Search Console & E-E-A-T Audit Workflow

Use this skill whenever the user uploads or shares Google Search Console `.zip` or `.csv` exports.

## 1. Extract & Analyze Exports
1. Extract `Performance-on-Search`, `Performance-on-Search-Generative-AI-Features`, and `Coverage` archives into `scratch/gsc_analysis/`.
2. Measure month-over-month trends in `Chart.csv` (impressions, clicks, CTR, indexed vs. non-indexed).
3. Identify:
   - **Page-1 / Top-of-Page-2 CTR Leaks**: Pages with >= 100 impressions, position <= 15, and CTR < 1%.
   - **High-Intent Zero-Click Queries**: Queries with >= 30 impressions and 0 clicks.
   - **AI Overview Citations**: Top pages in `ai/Pages.csv` with 0% CTR.
   - **Indexation & Canonical Issues**: `Alternate page with proper canonical tag`, `Crawled - currently not indexed`, `Discovered - currently not indexed`, `404`, and `Redirect error`.

## 2. Apply Targeted Fixes
1. **CTR Optimization**: Rewrite `<title>` and `<meta description>` on low-CTR high-impression pages in `src/pages/` and `src/data/comparisons.ts`.
2. **AI Overview Click Hooks**: Add a prominent `Free Clinical Parent Tools` / `Report Review Tools` CTA box near the top of top AI-cited articles linking to `/screener/` and `/free-downloads/`.
3. **Canonical Hygiene**: Verify `vercel.json` has `"cleanUrls": true` and `"trailingSlash": true`, and ensure breadcrumbs/internal links use trailing slashes.
4. **E-E-A-T Signals**: Keep `Last Clinically Reviewed` dates current in `ReviewInformation.astro`, `Footer.astro`, and `MedicalWebPage` / `QAPage` JSON-LD schemas, with clickable `doiOrUrl` citations.

## 3. Verify
Run `npm.cmd run build` and confirm exit code `0`, sitemap generation, and zero `noindex` regressions.
