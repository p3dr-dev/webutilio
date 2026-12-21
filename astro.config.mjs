import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import AstroPWA from '@vite-pwa/astro';

const isDev = process.env.NODE_ENV !== 'production';

// Prefix absolute links (href="/pt/...") that bypass Astro's base.
const prefixAbsoluteLinks = () => ({
  name: 'prefix-absolute-links',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const fs = await import('node:fs/promises');
      const path = await import('node:path');
      const base = '/webutilio';
      const walk = async (d) => {
        for (const e of await fs.readdir(d, { withFileTypes: true })) {
          const p = path.join(d, e.name);
          if (e.isDirectory()) { await walk(p); continue; }
          if (!e.name.endsWith('.html')) continue;
          const html = await fs.readFile(p, 'utf8');
          const fixed = html.replace(/(href|src)="\/(?!\/|webutilio\/)/g, '$1="' + base + '/');
          if (fixed !== html) await fs.writeFile(p, fixed);
        }
      };
      const { fileURLToPath } = await import('node:url');
      await walk(dir instanceof URL ? fileURLToPath(dir) : dir);
    },
  },
});

// https://astro.build/config
export default defineConfig({
  site: 'https://p3dr-dev.github.io',
  base: '/webutilio',
  prefetch: true,
  build: {
    inlineStylesheets: 'always',
  },
  compressHTML: true,
  integrations: [
    prefixAbsoluteLinks(),
    react(), 
    tailwind(), 
    sitemap({
      filter: (page) => !page.includes('/404'),
    }),
    AstroPWA({
      mode: 'production',
      base: '/',
      scope: '/',
      includeAssets: ['favicon.svg'],
      registerType: 'autoUpdate',
      injectRegister: 'script',
      manifestFilename: 'manifest.json',
      devOptions: {
        enabled: true,
      },
      workbox: {
        navigateFallback: '/',
        globPatterns: ['**/*.{js,css,html,svg,png,wasm}'],
        maximumFileSizeToCacheInBytes: 40 * 1024 * 1024,
      },
      manifest: {
        id: 'slitio.vercel.app',
        name: 'SLIT.IO - Online Tools',
        short_name: 'SLIT.IO',
        description: 'Collection of fast, secure, and private tools that run directly in your browser.',
        lang: 'en',
        dir: 'ltr',
        theme_color: '#111827',
        background_color: '#111827',
        display: 'standalone',
        orientation: 'any',
        start_url: '/',
        scope: '/',
        categories: ['utilities', 'productivity', 'education'],
        icons: [
          {
            src: '/static/images/icon-192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any'
          },
          {
            src: '/static/images/slit_preto.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any'
          },
          {
            src: '/static/images/icon-192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'maskable'
          }
        ],
        screenshots: [
          {
            src: '/og-image.png',
            sizes: '1200x630',
            type: 'image/png',
            form_factor: 'wide',
            label: 'SLIT.IO Homepage'
          },
          {
            src: '/og-image.png',
            sizes: '1200x630',
            type: 'image/png',
            form_factor: 'narrow',
            label: 'SLIT.IO Mobile'
          }
        ]
      },
    }),
  ],
  server: {
    host: '0.0.0.0',
    https: true,
  },
  vite: {
    build: {
      rollupOptions: {
        output: {
          entryFileNames: '_astro/[name].[hash].js',
          chunkFileNames: '_astro/[name].[hash].js',
          assetFileNames: '_astro/[name].[hash][extname]',
        },
      },
    },
    plugins: [
      ...(isDev ? [(await import('@vitejs/plugin-basic-ssl')).default()] : []),
      {
        name: 'add-coep-coop-headers',
        configureServer(server) {
          server.middlewares.use((req, res, next) => {
            res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
            res.setHeader('Cross-Origin-Embedder-Policy', 'require-corp');
            next();
          });
        },
      },
    ],
  },
  
});
