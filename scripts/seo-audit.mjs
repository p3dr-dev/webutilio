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
