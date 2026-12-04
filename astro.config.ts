import { defineConfig, fontProviders } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Canonical, hreflang, sitemap, robots, llms.txt and JSON-LD all derive from this.
const SITE = process.env.SITE_URL || 'https://alinea.kuntjonghouse.com';

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  i18n: {
    locales: ['en', 'id'],
    defaultLocale: 'en',
  },
  integrations: [
    react(),
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en-US', id: 'id-ID' } },
    }),
  ],
  fonts: [
    { provider: fontProviders.google(), name: 'Urbanist', cssVariable: '--font-urbanist', weights: [500, 600], styles: ['normal'], fallbacks: ['sans-serif'] },
    { provider: fontProviders.google(), name: 'Plus Jakarta Sans', cssVariable: '--font-jakarta', weights: [400, 500], styles: ['normal'], fallbacks: ['sans-serif'] },
    { provider: fontProviders.google(), name: 'JetBrains Mono', cssVariable: '--font-jetbrains', weights: [400, 500], styles: ['normal'], fallbacks: ['monospace'] },
  ],
  vite: { plugins: [tailwindcss()] },
});
