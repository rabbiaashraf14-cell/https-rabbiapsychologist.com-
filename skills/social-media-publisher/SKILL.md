---
name: social-media-publisher
description: 100% in-house social media suite for Rabbia Psychologist. Generates branded graphic designs and posts directly to LinkedIn, X/Twitter, Facebook, and Instagram using persistent local sessions.
---

# In-House Social Media Publisher & Design Suite

This skill manages automated content generation, on-brand graphic design creation, and direct social media publishing for **Rabbia Psychologist Child Development Services** without any third-party SaaS.

## Brand Identity & Clinical Tone
- **Authority**: Rabbia Ashraf, Clinical Child Psychologist & Certified ADOS-2 Practitioner.
- **Palette**: Deep Navy (`#0F2742`), Warm Cream (`#FFF8EF`), Growth Green (`#8BBF9F`), Trust Blue (`#4B8BBE`).
- **Primary Consultation Link**: `https://calendar.app.google/zMKejpnpCjh91WRG7`
- **Main Website**: `https://www.rabbiapsychologist.com`

---

## Workflows

### 1. Generating Branded Designs
Run the graphic generator to produce high-resolution branded images (1080x1080 Square for IG/FB and 1200x630 Landscape for LinkedIn/X):
```bash
npm run post:design "Post Title" "Key Clinical Takeaway"
```

### 2. Formatting & Previewing
```bash
npm run post:preview
```

### 3. Publishing Live
```bash
npm run post:live
```

### 4. Interactive Windows Login (.bat)
Double-click `login-social.bat` to log into any platform once; the session is remembered in `.sessions/` forever.
