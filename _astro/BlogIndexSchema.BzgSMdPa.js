import { d as createAstro, c as createComponent, b as renderTemplate, u as unescapeHTML } from './astro/server.Bpa0z71p.js';
import 'piccolore';
import 'clsx';
import { g as getBlogPosts, a as getPostSlug } from './blog.y10GCzcn.js';
import { a as absoluteUrl } from './urls.BL2V1Rhv.js';

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Astro = createAstro("https://p3dr-dev.github.io");
const $$BlogIndexSchema = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$BlogIndexSchema;
  const { lang } = Astro2.props;
  const posts = (await getBlogPosts(lang)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );
  return renderTemplate(_a || (_a = __template(['<script type="application/ld+json">', "<\/script>"])), unescapeHTML(JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Blog",
    "name": `SLIT.IO Blog (${lang})`,
    "url": absoluteUrl(`/${lang}/blog/`),
    "inLanguage": lang,
    "blogPost": posts.map((post) => ({
      "@type": "BlogPosting",
      "headline": post.data.title,
      "url": absoluteUrl(`/${lang}/blog/${getPostSlug(post)}/`),
      "datePublished": post.data.pubDate.toISOString()
    }))
  })));
}, "/home/runner/work/webutilio/webutilio/src/components/BlogIndexSchema.astro", void 0);

export { $$BlogIndexSchema as $ };
