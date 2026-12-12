import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://blub3.com',
  output: 'static',
  vite: { preview: { strictPort: true } },
});
