// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Repo must be named sanket-io.github.io to be served at this root URL
  site: 'https://sanket-io.github.io',
  vite: {
    plugins: [tailwindcss()]
  }
});
