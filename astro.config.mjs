import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://ideonate.com',
  trailingSlash: 'ignore',
  // Lets the dev server be previewed over the tailnet.
  server: { allowedHosts: ['.ts.net'] },
  devToolbar: { enabled: false },
});
