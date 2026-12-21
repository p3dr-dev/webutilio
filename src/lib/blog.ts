import { getCollection, render } from 'astro:content';
import { estimateReadingTime, extractFaq, extractHeadings, type Heading } from './blog-utils';

export interface BlogPostData {
  title: string;
  description: string;
  pubDate: Date;
  updatedDate?: Date;
  author: string;
  tags: string[];
  image?: string;
  lang: 'en' | 'pt' | 'es' | 'fr' | 'de' | 'ru';
  readingTime?: number;
}

export interface BlogPost {
  id: string;
  data: BlogPostData;
  body?: string;
  collection: 'blog';
  rendered?: { html: string; metadata?: Record<string, unknown> };
  filePath?: string;
}

export function getReadingTime(body: string): number {
  return estimateReadingTime(body);
}

export function getFaq(body: string) {
  return extractFaq(body);
}

export function getHeadings(body: string): Heading[] {
  return extractHeadings(body);
}

export async function getBlogPosts(lang?: string): Promise<BlogPost[]> {
  const posts = await getCollection('blog' as never);
  const all = posts as unknown as BlogPost[];
  if (lang) {
    return all.filter((p) => p.data.lang === lang);
  }
  return all;
}

export async function renderBlogPost(post: BlogPost) {
  return render(post as unknown as Parameters<typeof render>[0]);
}

/**
 * Extract the URL slug from a blog post ID.
 * Post IDs include the language prefix (e.g., "en/10-privacy-tools-2026").
 * This returns just the slug part (e.g., "10-privacy-tools-2026").
 */
/**
 * Hreflang alternates for a post: only languages that actually have a
 * translation with the same slug, so missing translations never 404.
 */
export async function getPostAlternates(post: BlogPost): Promise<Partial<Record<BlogPostData['lang'], string>>> {
  const slug = getPostSlug(post);
  const all = await getBlogPosts();
  const alternates: Partial<Record<BlogPostData['lang'], string>> = {};
  for (const p of all) {
    if (getPostSlug(p) === slug) {
      alternates[p.data.lang] = `/${p.data.lang}/blog/${slug}/`;
    }
  }
  return alternates;
}


/**
 * Posts in the same language that share tags with the given post, most
 * relevant first. Used for internal linking between blog articles.
 */
export async function getRelatedPosts(post: BlogPost, limit = 3): Promise<BlogPost[]> {
  const all = await getBlogPosts(post.data.lang);
  const slug = getPostSlug(post);
  return all
    .filter((p) => getPostSlug(p) !== slug)
    .map((p) => ({ post: p, score: p.data.tags.filter((tag) => post.data.tags.includes(tag)).length }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.post);
}

export function getPostSlug(post: BlogPost): string {
  const parts = post.id.split('/');
  return parts.length > 1 ? parts.slice(1).join('/') : post.id;
}
