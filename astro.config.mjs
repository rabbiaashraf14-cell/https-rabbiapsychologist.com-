// @ts-check
import { defineConfig } from 'astro/config';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.rabbiapsychologist.com',
  trailingSlash: 'always',
  vite: {
    plugins: [tailwindcss()]
  },
  integrations: [
    sitemap({
      filter: (page) => {
        const url = page.toLowerCase();
        if (url.includes('/thank-you') || url.includes('/resource-download-success') || url.includes('/brand-assets')) return false;
        if (url.includes('/behavior-support-planning/') || url.includes('/school-iep-consultation/')) return false;
        if (url.includes('/behavior-planning/') || url.includes('/local-assessment/') || url.includes('/psychological-assessment/')) return false;
        if (url.includes('/adhd-support/') && !url.includes('/services/adhd-support/')) return false;
        if (url.includes('/autism-support/') && !url.includes('/services/asd-support/')) return false;
        if (url.includes('/asd-support/') && !url.includes('/services/asd-support/')) return false;
        return true;
      },
      serialize(item) {
        item.lastmod = new Date();
        item.changefreq = 'weekly';
        if (item.url === 'https://www.rabbiapsychologist.com/') {
          item.priority = 1.0;
        } else if (item.url.includes('/blog/') || item.url.includes('/services/') || item.url.includes('/compare/') || item.url.includes('/alternatives/') || item.url.includes('/parent-dilemmas/')) {
          item.priority = 0.9;
        } else if (item.url.includes('/international-families/') || item.url.includes('/locations/')) {
          item.priority = 0.8;
        } else {
          item.priority = 0.7;
        }
        return item;
      }
    }),
    {
      name: 'sitemap-compatibility-alias',
      hooks: {
        'astro:build:done': ({ dir }) => {
          const outDir = fileURLToPath(dir);
          const sitemap0File = path.join(outDir, 'sitemap-0.xml');
          const indexFile = path.join(outDir, 'sitemap-index.xml');
          const legacyFile = path.join(outDir, 'sitemap.xml');
          // Use direct URL list (sitemap-0.xml) without the index wrapper so sitemap.xml has all URLs directly
          const sourceFile = fs.existsSync(sitemap0File) ? sitemap0File : indexFile;
          if (fs.existsSync(sourceFile)) {
            fs.copyFileSync(sourceFile, legacyFile);
            console.log(`Created direct sitemap.xml from ${path.basename(sourceFile)}`);
          }
        }
      }
    }
  ]
});
