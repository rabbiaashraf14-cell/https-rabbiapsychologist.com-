---
name: reddit-dilemma-generator
description: Convert real parent community dilemmas (r/Parenting, r/ADHD, r/Autism_Parenting, r/singapore, r/saudiarabia, r/dubai, r/pakistan) into structured /parent-dilemmas/ pages cross-linked with /compare/, /alternatives/, and social distribution.
---

# Reddit & Community Dilemma Page Generator

Use this skill when expanding `src/data/redditDilemmas.ts` for high-priority parent dilemmas and regional markets.

## 1. Structure & Clinical Standards
Each entry in `src/data/redditDilemmas.ts` must include:
- `slug` & `title` matching authentic parent search phrasing
- `subredditVibe` & `parentFrustrationScore`
- `rawParentQuote` (anonymized composite reflecting real parent pain points)
- `whyTraditionalAdviceFails` & `theNeuroscience` (evidence-based, non-shaming explanation)
- `actionableProtocolTonight` (2–3 concrete steps with `wordForWordScript`)
- `whatNeverToDo` & `clinicalTakeaway`
- Valid `relatedBlogSlug`, `relatedCompareSlug` / `relatedAlternativeSlug`, and a valid `heroImage` under `/images/...` (never raw `/_astro/...` strings).

## 2. Schema & Compliance
- `src/pages/parent-dilemmas/[slug].astro` outputs `QAPage` JSON-LD with `dateModified`, `lastReviewed`, and `Person` (`sameAs`)—do not use hardcoded synthetic `upvoteCount` values.
- Maintain strict telehealth scope clarity (parent-directed guidance, not cross-border medical diagnosis).

## 3. Cross-Link & Distribute
1. Verify `npm.cmd run build` generates `/parent-dilemmas/<slug>/index.html`.
2. Pair with `skills/social-media-publisher/SKILL.md` (`npm run post:design`) to publish LinkedIn, X, Facebook, and Instagram posts linking back to the new dilemma page.
