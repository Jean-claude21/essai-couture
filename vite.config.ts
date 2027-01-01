import { fileURLToPath, URL } from 'node:url';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { originFrom } from './src/platform/origin.ts';

export default defineConfig({
  // The preview is opened through the sandbox's own address: allow it. PORT is read here, not in
  // package.json, so `npm start` works the same on Linux, macOS and Windows.
  server: { allowedHosts: true, host: '0.0.0.0', port: Number(process.env.PORT ?? 3000) },
  // The site's own address for the language links, as the host gives it at build time (Netlify sets
  // URL; another host can set SITE_URL). Never taken from a request (D-022).
  define: {
    'import.meta.env.SITE_ORIGIN': JSON.stringify(originFrom(process.env.SITE_URL ?? process.env.URL)),
  },
  plugins: [tanstackStart(), react()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
});
