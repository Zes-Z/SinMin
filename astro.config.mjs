import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://zes-z.github.io',
  base: '/sinmin',
  output: 'static',
  trailingSlash: 'always',
  integrations: [react()],
});
