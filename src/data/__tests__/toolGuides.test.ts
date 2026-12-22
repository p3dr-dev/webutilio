import { describe, expect, it } from 'vitest';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { TOOL_GUIDES } from '../toolGuides';
import { tools } from '../tools';

const blogRoot = join(process.cwd(), 'src', 'content', 'blog');
const languages = readdirSync(blogRoot, { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => entry.name);
const postSlugs = new Set<string>();
for (const lang of languages) {
  for (const file of readdirSync(join(blogRoot, lang))) {
    if (file.endsWith('.md')) postSlugs.add(file.replace(/\.md$/, ''));
  }
}

describe('toolGuides map', () => {
  it('references only existing tool ids', () => {
    const ids = new Set(tools.map((tool) => tool.id));
    for (const id of Object.keys(TOOL_GUIDES)) expect(ids.has(id), id).toBe(true);
  });

  it('references only blog posts that exist', () => {
    for (const [id, slugs] of Object.entries(TOOL_GUIDES)) {
      for (const slug of slugs) expect(postSlugs.has(slug), `${id} -> ${slug}`).toBe(true);
    }
  });

  it('maps every tool to at least one guide', () => {
    for (const tool of tools) {
      expect(TOOL_GUIDES[tool.id]?.length ?? 0, tool.id).toBeGreaterThan(0);
    }
  });
});
