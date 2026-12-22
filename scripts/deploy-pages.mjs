#!/usr/bin/env node
/**
 * Builds the site for GitHub Pages (/webutilio/) and publishes dist to the
 * gh-pages branch. Usage: npm run deploy:pages
 *
 * Requires: git with push access to origin, dependencies installed.
 */
import { execFileSync, spawnSync } from 'node:child_process';
import { cpSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const siteUrl = process.env.SITE_URL || 'https://p3dr-dev.github.io';
const basePath = process.env.BASE_PATH || '/webutilio';

const run = (cmd, args, opts = {}) =>
  execFileSync(cmd, args, { cwd: root, stdio: 'inherit', ...opts });

console.log(`[deploy] build -> ${siteUrl}${basePath}`);
const build = spawnSync(process.execPath, ['node_modules/astro/bin/astro.mjs', 'build'], {
  cwd: root,
  stdio: 'inherit',
  env: { ...process.env, SITE_URL: siteUrl, BASE_PATH: basePath },
});
if (build.status !== 0) process.exit(build.status ?? 1);

console.log('[deploy] fetching gh-pages');
run('git', ['fetch', 'origin', 'gh-pages']);

const worktree = mkdtempSync(join(tmpdir(), 'slitio-pages-'));
run('git', ['worktree', 'add', '--force', '--detach', worktree, 'origin/gh-pages']);

try {
  for (const entry of readdirSync(worktree)) {
    if (entry === '.git') continue;
    rmSync(join(worktree, entry), { recursive: true, force: true });
  }
  cpSync(join(root, 'dist'), worktree, { recursive: true });
  writeFileSync(join(worktree, '.nojekyll'), '');
  run('git', ['add', '-A'], { cwd: worktree });
  const staged = execFileSync('git', ['status', '--porcelain'], { cwd: worktree }).toString().trim();
  if (!staged) {
    console.log('[deploy] sem mudanças no site - nada a publicar');
  } else {
    const stamp = new Date().toISOString();
    run('git', ['-c', 'user.name=SLIT.IO Deploy', '-c', 'user.email=deploy@slit.io', 'commit', '-m', `deploy: SLIT.IO ${stamp}`], { cwd: worktree });
    run('git', ['push', 'origin', 'HEAD:gh-pages'], { cwd: worktree });
    console.log('[deploy] publicado em', `${siteUrl}${basePath}/`);
  }
} finally {
  run('git', ['worktree', 'remove', '--force', worktree]);
}
