import { defineConfig } from 'astro/config';

const siteUrl = process.env.PUBLIC_SITE_URL || 'https://iptv-kompass.de';

export default defineConfig({
  site: siteUrl,
  output: 'static',
  trailingSlash: 'always',
  compressHTML: true,
  build: {
    format: 'directory',
    inlineStylesheets: 'always',
  },
});
