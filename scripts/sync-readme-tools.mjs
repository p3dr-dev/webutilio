#!/usr/bin/env node
/**
 * Regenerates the tools table in README.md from src/data/tools.ts and the PT
 * translations. Run after adding a tool: npm run sync:readme
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const readmePath = join(root, 'README.md');
const readme = readFileSync(readmePath, 'utf8');
const toolsSource = readFileSync(join(root, 'src', 'data', 'tools.ts'), 'utf8');
const pt = JSON.parse(readFileSync(join(root, 'src', 'i18n', 'pt.json'), 'utf8'));

const entries = [...toolsSource.matchAll(/id: '([^']+)',\s*category: '([^']+)'/g)].map((match) => ({
  id: match[1],
  category: match[2],
}));

const rows = entries.map(({ id, category }) => {
  const title = (pt.tools[id]?.title || id).split(' - ')[0].trim();
  const raw = (pt.tools[id]?.description || '').replace(/\|/g, '/').trim();
  const description = raw.length > 110 ? raw.slice(0, 107).trimEnd() + '…' : raw;
  const label = pt.categories?.[category] || category;
  return `| ${title} | ${label} | ${description} |`;
});

const table = ['| Ferramenta | Categoria | Descrição |', '|-----------|-----------|-----------|', ...rows].join('\n');
const tableMatch = readme.match(/\| Ferramenta \|[\s\S]*?(?=\r?\n\r?\n)/);
if (!tableMatch) {
  console.error('[sync-readme] tabela de ferramentas não encontrada no README');
  process.exit(1);
}

let updated = readme.replace(tableMatch[0], table);
updated = updated.replace(/coleção de \d+ utilitários web/, `coleção de ${entries.length} utilitários web`);
writeFileSync(readmePath, updated);
console.log(`[sync-readme] ${entries.length} ferramentas sincronizadas no README`);
