import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { SITE, SEO, SERVICES, CURRENCY } from './src/config/site';

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/**
 * Fills the {{TOKENS}} in index.html from src/config/site.ts, so the
 * business name, SEO title/description and structured data live in one place.
 */
function siteMeta(): Plugin {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: SITE.name,
    description: SEO.description,
    url: SITE.url,
    email: SITE.email,
    areaServed: 'Kent, United Kingdom',
    founder: { '@type': 'Person', name: SITE.practitioner },
    sameAs: [SITE.instagramUrl],
    makesOffer: SERVICES.map((s) => ({
      '@type': 'Offer',
      name: s.name,
      price: s.price,
      priceCurrency: CURRENCY === '£' ? 'GBP' : 'GBP',
    })),
  };

  const tokens: Record<string, string> = {
    SEO_TITLE: escapeHtml(SEO.title),
    SEO_DESCRIPTION: escapeHtml(SEO.description),
    SITE_NAME: escapeHtml(SITE.name),
    SITE_URL: escapeHtml(SITE.url),
    PRACTITIONER: escapeHtml(SITE.practitioner),
    LOCATION: escapeHtml(SITE.location),
    EMAIL: escapeHtml(SITE.email),
    JSON_LD: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
  };

  return {
    name: 'site-meta',
    transformIndexHtml: {
      order: 'pre',
      handler: (html) => html.replace(/\{\{(\w+)\}\}/g, (match, key: string) => tokens[key] ?? match),
    },
  };
}

export default defineConfig({
  // Relative base so the built site works from any folder or sub-path.
  base: './',
  plugins: [siteMeta(), react(), tailwindcss()],
});
