import { defineConfig } from 'astro/config';

// For GitHub Pages at https://<user>.github.io/nuchicago-website/ keep `base`.
// When you point neutrino.uchicago.edu (or another domain) at the site,
// set `site` to that domain and remove `base`.
export default defineConfig({
  site: 'https://dwschmitz.github.io',
  base: '/nuchicago-website',
});
