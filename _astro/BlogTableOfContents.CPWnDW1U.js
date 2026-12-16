import { c as createAstro, a as createComponent, r as renderTemplate, m as maybeRenderHead, b as addAttribute } from './astro/server.Hl4IDBo7.js';
import 'piccolore';
import 'clsx';
import { u as useTranslations } from './Layout.DBoEuJWA.js';

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Astro = createAstro("https://p3dr-dev.github.io");
const $$BlogTableOfContents = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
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
}, "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/BlogTableOfContents.astro", void 0);

export { $$BlogTableOfContents as $ };
