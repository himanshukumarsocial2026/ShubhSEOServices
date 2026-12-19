import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Netlify sets URL at build time. Replace the fallback when you buy a domain.
const site = process.env.SITE_URL || process.env.URL || 'https://shubh-seo-services.netlify.app';

export default defineConfig({
  site,
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
