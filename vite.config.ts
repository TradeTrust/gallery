import { defineConfig, loadEnv, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwind from 'tailwindcss';
import { nodePolyfills } from 'vite-plugin-node-polyfills';
import path from 'path';
import { fileURLToPath } from 'url';
import { getHosts } from './src/lib/environment';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// The website fetches the documents from here. netlify.toml headers cannot differ per branch,
// so this one is written to the _headers file that Netlify reads from the publish directory.
const corsHeader = (website: string): Plugin => ({
  name: 'cors-header',
  apply: 'build',
  generateBundle() {
    this.emitFile({
      type: 'asset',
      fileName: '_headers',
      source: `/*\n  Access-Control-Allow-Origin: https://${website}\n`,
    });
  },
});

export default defineConfig(({ mode }) => ({
  plugins: [react(), nodePolyfills(), corsHeader(getHosts(loadEnv(mode, __dirname).VITE_APP_ENV).website)],
  server: {
    open: true,
    port: 3000,
  },
  css: {
    postcss: {
      plugins: [tailwind()],
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src/components/ui'),
    },
  },
}));
