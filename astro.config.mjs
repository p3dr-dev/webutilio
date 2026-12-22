import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import { AstroPWAIntegration } from '@vite-pwa/astro';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const isDev = process.env.NODE_ENV !== 'production';

// Deployment target: defaults to the Vercel production site. Override with
// SITE_URL/BASE_PATH when hosting under a sub-path (e.g. GitHub Pages /webutilio/).
const site = (process.env.SITE_URL || 'https://slitio.vercel.app').replace(/\/+$/, '');
const rawBase = process.env.BASE_PATH && process.env.BASE_PATH !== '/' ? process.env.BASE_PATH : '/';
const base = rawBase === '/' ? '/' : `/${rawBase.replace(/^\/+|\/+$/g, '')}`;
const basePrefix = base === '/' ? '' : base;
const p = (path) => `${basePrefix}${path}`;

// Last modification date per blog post, taken from the frontmatter, so the
// sitemap tells crawlers what actually changed.
const blogLastmod = new Map();
for (const lang of ['pt', 'en', 'es', 'fr', 'de', 'ru']) {
  const dir = join(process.cwd(), 'src', 'content', 'blog', lang);
  let files = [];
  try {
    files = readdirSync(dir).filter((file) => file.endsWith('.md'));
  } catch {
    continue;
  }
  for (const file of files) {
    const source = readFileSync(join(dir, file), 'utf8');
    const date = source.match(/^updatedDate:\s*(.+)$/m)?.[1] ?? source.match(/^pubDate:\s*(.+)$/m)?.[1];
    const parsed = date ? new Date(date.trim()) : null;
    if (parsed && !Number.isNaN(parsed.valueOf())) {
      blogLastmod.set(`/${lang}/blog/${file.replace(/\.md$/, '')}/`, parsed.toISOString());
    }
  }
}

// https://astro.build/config
export default defineConfig({
  site,
  base,
  prefetch: true,
  build: {
    inlineStylesheets: 'auto',
  },
  compressHTML: true,
  integrations: [
    react(), 
    sitemap({
      // 404 pages and the root language-redirect page are noindex: keep them out.
      filter: (page) => {
        if (page.includes('/404')) return false;
        try {
          const normalize = (value) => value.replace(/\/+$/, '');
          return normalize(new URL(page).pathname) !== normalize(base);
        } catch {
          return true;
        }
      },
      serialize: (item) => {
        const pathname = new URL(item.url).pathname;
        const withoutBase = basePrefix && pathname.startsWith(basePrefix)
          ? pathname.slice(basePrefix.length)
          : pathname;
        const lastmod = blogLastmod.get(withoutBase.endsWith('/') ? withoutBase : withoutBase + '/');
        return lastmod ? { ...item, lastmod } : item;
      },
    }),
    AstroPWAIntegration({
      mode: 'production',
      base: p('/'),
      scope: p('/'),
      registerType: 'autoUpdate',
      injectRegister: 'script',
      manifestFilename: 'manifest.json',
      devOptions: {
        enabled: true,
      },
      generateSW: {
        navigateFallback: p('/'),
        // Do not precache the heavy on-demand payloads (FFmpeg core, AI models):
        // they made the service worker download ~115 MB in the background.
        globPatterns: ['**/*.{js,css,html,svg,png,ico,webp}'],
        globIgnores: ['ffmpeg/**', 'models/**', 'favicon.svg', 'static/images/icon-192.png', '**/blog/**'],
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
        runtimeCaching: [
          {
            urlPattern: /\/ffmpeg\//,
            handler: 'CacheFirst',
            options: {
              cacheName: 'ffmpeg-core',
              expiration: { maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 * 30 },
            },
          },
          {
            urlPattern: /\/models\//,
            handler: 'CacheFirst',
            options: {
              cacheName: 'ai-models',
              expiration: { maxEntries: 20, maxAgeSeconds: 60 * 60 * 24 * 30 },
            },
          },
          {
            // Blog posts are cached as they are visited instead of being
            // precached (they are hundreds of HTML pages and rarely read offline).
            urlPattern: /\/blog\//,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'blog-pages',
              networkTimeoutSeconds: 3,
              expiration: { maxEntries: 100, maxAgeSeconds: 60 * 60 * 24 * 30 },
            },
          },
        ],
      },
      manifest: {
        id: `${site}${base}`,
        name: 'SLIT.IO - Online Tools',
        short_name: 'SLIT.IO',
        description: 'Collection of fast, secure, and private tools that run directly in your browser.',
        lang: 'en',
        dir: 'ltr',
        theme_color: '#111827',
        background_color: '#111827',
        display: 'standalone',
        orientation: 'any',
        start_url: p('/'),
        scope: p('/'),
        categories: ['utilities', 'productivity', 'education'],
        icons: [
          {
            src: p('/static/images/icon-192.png'),
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any'
          },
          {
            src: p('/static/images/slit_preto.png'),
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable'
          }
        ],
        screenshots: [
          {
            src: p('/og-image.png'),
            sizes: '1200x630',
            type: 'image/png',
            form_factor: 'wide',
            label: 'SLIT.IO Homepage'
          },
          {
            src: p('/og-image.png'),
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
