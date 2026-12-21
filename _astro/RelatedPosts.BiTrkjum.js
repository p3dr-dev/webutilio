import { d as createAstro, c as createComponent, b as renderTemplate, m as maybeRenderHead, a as addAttribute } from './astro/server.Bpa0z71p.js';
import 'piccolore';
import 'clsx';
import { u as useTranslations, l as getRelatedPosts, b as getPostSlug } from './blog.wl-3EXRI.js';
import { w as withBase } from './urls.BL2V1Rhv.js';

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Astro$1 = createAstro("https://p3dr-dev.github.io");
const $$BlogTableOfContents = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$BlogTableOfContents;
  const { headings, lang = "en" } = Astro2.props;
  const t = useTranslations(lang);
  const filteredHeadings = headings.filter((h) => h.depth === 2 || h.depth === 3);
  return renderTemplate(_a || (_a = __template(["", "<script>\n  (() => {\n    const items = document.querySelectorAll('.toc-item');\n    if (!items.length) return;\n    const slugs = Array.from(items).map(el => el.getAttribute('data-heading'));\n\n    const observer = new IntersectionObserver((entries) => {\n      entries.forEach(entry => {\n        if (entry.isIntersecting) {\n          const slug = entry.target.id;\n          items.forEach(item => {\n            const isActive = item.getAttribute('data-heading') === slug;\n            item.classList.toggle('text-purple-600', isActive);\n            item.classList.toggle('dark:text-purple-400', isActive);\n            item.classList.toggle('border-purple-500', isActive);\n            item.classList.toggle('font-semibold', isActive);\n            if (!isActive) {\n              item.classList.remove('text-purple-600', 'dark:text-purple-400', 'border-purple-500', 'font-semibold');\n            }\n          });\n        }\n      });\n    }, { rootMargin: '-80px 0px -80% 0px', threshold: 0 });\n\n    slugs.forEach(slug => {\n      const el = document.getElementById(slug);\n      if (el) observer.observe(el);\n    });\n  })();\n<\/script>"])), filteredHeadings.length > 0 && renderTemplate`${maybeRenderHead()}<nav class="hidden xl:block sticky top-24 w-56 shrink-0"${addAttribute(t("a11y.tocTitle"), "aria-label")}><p class="text-xs font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-3">${t("a11y.tocTitle")}</p><ul class="space-y-1 border-l border-gray-200 dark:border-gray-700" id="toc-list">${filteredHeadings.map((h) => renderTemplate`<li><a${addAttribute(`#${h.slug}`, "href")}${addAttribute([
    "block text-sm py-1 transition-colors border-l-2 -ml-[2px]",
    h.depth === 3 ? "pl-6" : "pl-4",
    "text-gray-500 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 border-transparent hover:border-purple-400",
    "toc-item"
  ], "class:list")}${addAttribute(h.slug, "data-heading")}>${h.text}</a></li>`)}</ul></nav>`);
}, "/home/runner/work/webutilio/webutilio/src/components/BlogTableOfContents.astro", void 0);

const $$Astro = createAstro("https://p3dr-dev.github.io");
const $$RelatedPosts = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$RelatedPosts;
  const { post, lang } = Astro2.props;
  const related = await getRelatedPosts(post);
  const heading = {
    pt: "Leia tamb\xE9m",
    en: "Read next",
    es: "Lee tambi\xE9n",
    fr: "\xC0 lire aussi",
    de: "Auch lesen",
    ru: "\u0427\u0438\u0442\u0430\u0439\u0442\u0435 \u0442\u0430\u043A\u0436\u0435"
  };
  return renderTemplate`${related.length > 0 && renderTemplate`${maybeRenderHead()}<section class="mt-12"><h2 class="text-xl font-bold text-gray-800 dark:text-gray-100 mb-4">${heading[lang]}</h2><div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">${related.map((item) => renderTemplate`<a${addAttribute(withBase(`/${item.data.lang}/blog/${getPostSlug(item)}/`), "href")} class="block p-5 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl hover:shadow-md hover:border-purple-200 dark:hover:border-purple-900/50 transition-all"><div class="flex flex-wrap gap-1.5 mb-2">${item.data.tags.slice(0, 2).map((tag) => renderTemplate`<span class="text-[11px] px-2 py-0.5 bg-purple-50 text-purple-700 rounded-full dark:bg-purple-900/30 dark:text-purple-300">${tag}</span>`)}</div><h3 class="font-semibold text-gray-800 dark:text-gray-100 text-sm leading-snug">${item.data.title}</h3></a>`)}</div></section>`}`;
}, "/home/runner/work/webutilio/webutilio/src/components/RelatedPosts.astro", void 0);

export { $$RelatedPosts as $, $$BlogTableOfContents as a };
