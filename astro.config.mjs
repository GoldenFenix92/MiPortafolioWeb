import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://goldenfenix92.github.io',
  base: '/MiPortafolioWeb',
  integrations: [tailwind()],
});
