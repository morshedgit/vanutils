import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';

import tailwindcss from '@tailwindcss/vite';
import opensignoff from "opensignoff/astro";

// https://astro.build/config
export default defineConfig({
  integrations: [opensignoff()],
  site: 'https://vanheartbeat.com',
  output: 'server',
  // Astro 7 defaults to 'jsx', which drops whitespace between elements and
  // runs words together; true keeps the Astro 5 output.
  compressHTML: true,

  adapter: cloudflare({
    imageService: 'cloudflare'
  }),

  vite: {
    plugins: [tailwindcss()]
  }
});