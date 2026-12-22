#!/usr/bin/env node
/**
 * Static SEO/HTML audit over the built site (dist/). Run after a build:
 *   node scripts/seo-audit.mjs
 * Exits with code 1 when a page misses something that matters.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = new URL('../dist/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const problems = [];
const warnings = [];

const IGNORED = /^google[a-zA-Z0-9]+\.html$/;
const pages = [];

const normalizeUrl = (url) => {
  try {
    const parsed = new URL(url);
    const pathname = parsed.pathname.length > 1 ? parsed.pathname.replace(/\/+$/, '') : parsed.pathname;
    return parsed.origin + pathname;
  } catch {
    return url;
  }
};

const walk = (dir) => {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) walk(path);
    else if (entry.name.endsWith('.html') && !IGNORED.test(entry.name)) audit(path);
  }
};

const audit = (path) => {
  const html = readFileSync(path, 'utf8');
  const rel = relative(root, path).replaceAll('\\', '/');
  const noindex = /<meta name="robots" content="[^"]*noindex/.test(html);
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1]?.trim();
  const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1]?.trim();
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  const lang = html.match(/<html[^>]* lang="([^"]+)"/)?.[1];
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  const imgsWithoutAlt = (html.match(/<img(?![^>]*\balt=)[^>]*>/g) || []).length;
  const blankWithoutRel = (html.match(/<a(?![^>]*rel=)[^>]*target="_blank"[^>]*>/g) || []).length;
  const hreflangs = Object.fromEntries(
    [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => [m[1], m[2]])
  );
  if (canonical && !noindex) pages.push({ rel, canonical: normalizeUrl(canonical), lang, hreflangs });

  const add = (msg) => problems.push(`${rel}: ${msg}`);

  // Relative links must resolve to an existing file inside dist/.
  const pagePath = '/' + rel.replace(/index\.html$/, '');
  for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const link = match[1].split('#')[0].split('?')[0];
    if (!link || /^([a-z][a-z0-9+.-]*:|\/\/|\/)/i.test(link)) continue;
    let target;
    try {
      target = decodeURIComponent(new URL(link, 'https://local.test' + pagePath).pathname).replace(/^\//, '');
    } catch {
      add(`link relativo inválido: ${match[1]}`);
      continue;
    }
    const candidates = target.endsWith('/')
      ? [join(root, target, 'index.html')]
      : [join(root, target), join(root, target, 'index.html')];
    if (!candidates.some((candidate) => existsSync(candidate))) {
      add(`link relativo quebrado: ${match[1]}`);
    }
  }
  const inlineStyles = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join('\n');
  const cssLinks = [...html.matchAll(/<link[^>]+rel="stylesheet"[^>]+href="([^"]+)"/g)].map((m) => m[1]);
  let hasTailwindCss = inlineStyles.includes('--tw-');
  for (const href of cssLinks) {
    const marker = href.indexOf('_astro/');
    if (marker < 0) continue;
    const cssPath = join(root, href.slice(marker));
    if (existsSync(cssPath) && readFileSync(cssPath, 'utf8').includes('--tw-')) hasTailwindCss = true;
  }
  if (!hasTailwindCss && !noindex) add('sem CSS do Tailwind (página sem estilo)');

  if (!title) add('sem <title>');
  else if (title.length > 70) warnings.push(`${rel}: title longo (${title.length})`);
  if (!noindex && !description) add('sem meta description');
  if (!noindex && !canonical) add('sem canonical');
  if (!lang) add('sem atributo lang no <html>');
  if (h1 !== 1 && !noindex) add(`${h1} elementos <h1>`);
  if (imgsWithoutAlt > 0) add(`${imgsWithoutAlt} <img> sem alt`);
  if (blankWithoutRel > 0) add(`${blankWithoutRel} links target=_blank sem rel`);
};

walk(root);

// Sitemap and RSS coverage against the generated pages.
const canonicalSet = new Set(pages.map((page) => page.canonical));
const sitemapPath = join(root, 'sitemap-0.xml');
if (existsSync(sitemapPath)) {
  const sitemap = readFileSync(sitemapPath, 'utf8');
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => normalizeUrl(m[1]));
  const sitemapSet = new Set(locs);
  for (const loc of locs) if (!canonicalSet.has(loc)) problems.push(`sitemap lista URL inexistente: ${loc}`);
  for (const page of pages) if (!sitemapSet.has(page.canonical)) problems.push(`página fora do sitemap: ${page.rel}`);
}
for (const lang of ['pt', 'en', 'es', 'fr', 'de', 'ru']) {
  const rssPath = join(root, lang, 'rss.xml');
  if (!existsSync(rssPath)) {
    problems.push(`RSS ausente: ${lang}/rss.xml`);
    continue;
  }
  const rss = readFileSync(rssPath, 'utf8');
  if (!rss.trimEnd().endsWith('</rss>')) problems.push(`RSS malformado: ${lang}/rss.xml`);
  for (const match of rss.matchAll(/<link>([^<]+)<\/link>/g)) {
    const url = normalizeUrl(match[1]);
    if (!canonicalSet.has(url)) problems.push(`RSS ${lang} aponta URL inexistente: ${url}`);
  }
}

// International SEO: every hreflang must exist and be reciprocal.
const byUrl = new Map();
for (const page of pages) {
  if (byUrl.has(page.canonical)) problems.push(`${page.rel}: canonical duplicado (${page.canonical})`);
  byUrl.set(page.canonical, page);
}
for (const page of pages) {
  const langs = Object.entries(page.hreflangs);
  if (langs.length === 0) continue;
  if (page.lang && page.hreflangs[page.lang] && normalizeUrl(page.hreflangs[page.lang]) !== page.canonical) {
    problems.push(`${page.rel}: hreflang de auto-referência não aponta para o canonical`);
  }
  for (const [lang, url] of langs) {
    const target = byUrl.get(normalizeUrl(url));
    if (!target) {
      problems.push(`${page.rel}: hreflang ${lang} aponta para URL inexistente (${url})`);
      continue;
    }
    if (lang === 'x-default' || !page.lang) continue;
    const back = target.hreflangs[page.lang];
    if (!back || normalizeUrl(back) !== page.canonical) {
      problems.push(`${page.rel}: hreflang recíproco ausente (${lang} -> ${target.rel})`);
    }
  }
}

const unique = [...new Set(problems)];
const uniqueWarnings = [...new Set(warnings)];
if (uniqueWarnings.length > 0) {
  console.log(`[seo-audit] ${uniqueWarnings.length} aviso(s) (não bloqueiam):`);
  for (const w of uniqueWarnings.slice(0, 10)) console.log(' ~ ' + w);
}
if (unique.length === 0) {
  console.log('[seo-audit] OK - nenhum problema encontrado');
} else {
  console.log(`[seo-audit] ${unique.length} problema(s):`);
  for (const p of unique.slice(0, 80)) console.log(' - ' + p);
  process.exitCode = 1;
}
