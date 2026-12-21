/**
 * Helpers for sites that may be served from a sub-path (e.g. GitHub Pages
 * project pages at /webutilio/) instead of the domain root.
 *
 * Astro exposes BASE_URL ('/' by default, '/webutilio/' when built with a base)
 * and SITE (the configured site origin).
 */

export const BASE_URL = import.meta.env.BASE_URL ?? '/';

/** Base path without the trailing slash: '' at the root, '/webutilio' on Pages. */
export const base = BASE_URL === '/' ? '' : BASE_URL.replace(/\/+$/, '');

/**
 * Prefix an internal, root-absolute path with the deployment base path.
 * Absolute URLs, protocol-relative URLs, hashes and data/blob URLs are returned unchanged.
 */
export function withBase(path: string): string {
  if (!path) return base || '/';
  if (/^[a-z][a-z0-9+.-]*:/i.test(path) || path.startsWith('//') || path.startsWith('#')) {
    return path;
  }
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${base}${normalized}`;
}

/** Full canonical URL for a root-absolute path, including the deployment base path. */
export function absoluteUrl(path: string): string {
  const site = import.meta.env.SITE ?? 'https://slitio.vercel.app';
  return new URL(withBase(path), site).href;
}
