#!/usr/bin/env node
/**
 * Notifica o IndexNow (Bing, Yandex, Seznam...) sobre as URLs publicadas.
 * Uso: npm run indexnow   (depois de um deploy)
 * As URLs são lidas de dist/sitemap-0.xml; a chave fica em public/<key>.txt.
 */
import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const site = (process.env.SITE_URL || 'https://p3dr-dev.github.io').replace(/\/+$/, '');
const base = process.env.BASE_PATH && process.env.BASE_PATH !== '/' ? '/' + process.env.BASE_PATH.replace(/^\/+|\/+$/g, '') : '';
const sitemapPath = join(root, 'dist', 'sitemap-0.xml');

if (!existsSync(sitemapPath)) {
  console.error('[indexnow] dist/sitemap-0.xml não encontrado - rode o build antes.');
  process.exit(1);
}

const sitemap = readFileSync(sitemapPath, 'utf8');
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (urlList.length === 0) {
  console.error('[indexnow] nenhuma URL no sitemap.');
  process.exit(1);
}

const keyFile = (await import('node:fs')).readdirSync(join(root, 'public')).find((f) => /^[0-9a-f]{32}\.txt$/.test(f));
if (!keyFile) {
  console.error('[indexnow] chave não encontrada em public/.');
  process.exit(1);
}
const key = readFileSync(join(root, 'public', keyFile), 'utf8').trim();

const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({
    host: new URL(site).host,
    key,
    keyLocation: `${site}${base}/${keyFile}`,
    urlList,
  }),
});

console.log(`[indexnow] ${urlList.length} URLs enviadas - HTTP ${response.status}`);
if (!response.ok) process.exit(1);
