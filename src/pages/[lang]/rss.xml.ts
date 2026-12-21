import type { APIRoute } from 'astro';
import { getStaticPaths as getLangStaticPaths } from '../../i18n/utils';
import { getBlogPosts, getPostSlug } from '../../lib/blog';
import { absoluteUrl } from '../../lib/urls';

export const getStaticPaths = getLangStaticPaths;

const escapeXml = (value: string) =>
  value.replace(/[<>&'"]/g, (char) => {
    switch (char) {
      case '<': return '&lt;';
      case '>': return '&gt;';
      case '&': return '&amp;';
      case "'": return '&apos;';
      default: return '&quot;';
    }
  });

export const GET: APIRoute = async ({ params }) => {
  const lang = params.lang as string;
  const posts = (await getBlogPosts(lang)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );

  const items = posts
    .map((post) => {
      const url = absoluteUrl(`/${lang}/blog/${getPostSlug(post)}/`);
      return [
        '<item>',
        `<title>${escapeXml(post.data.title)}</title>`,
        `<link>${url}</link>`,
        `<guid>${url}</guid>`,
        `<pubDate>${post.data.pubDate.toUTCString()}</pubDate>`,
        `<description>${escapeXml(post.data.description)}</description>`,
        '</item>',
      ].join('');
    })
    .join('');

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0">',
    '<channel>',
    `<title>SLIT.IO Blog (${lang})</title>`,
    `<link>${absoluteUrl(`/${lang}/blog/`)}</link>`,
    '<description>Ferramentas online e conteúdo sobre privacidade, produtividade e desenvolvimento.</description>',
    `<language>${lang}</language>`,
    items,
    '</channel>',
    '</rss>',
  ].join('');

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
