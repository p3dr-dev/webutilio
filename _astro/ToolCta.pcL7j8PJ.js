import { d as createAstro, c as createComponent, b as renderTemplate, m as maybeRenderHead, a as addAttribute, u as unescapeHTML } from './astro/server.Bpa0z71p.js';
import 'piccolore';
import 'clsx';
import { u as useTranslations, m as getRelatedPosts, a as getPostSlug } from './blog.DlUF5wz4.js';
import { w as withBase, a as absoluteUrl } from './urls.BL2V1Rhv.js';
import { T as TOOL_GUIDES } from './toolGuides.PK6bRqE4.js';
import { a as tools, t as toolBasePath } from './Layout.BmePHMVY.js';

var __freeze$1 = Object.freeze;
var __defProp$1 = Object.defineProperty;
var __template$1 = (cooked, raw) => __freeze$1(__defProp$1(cooked, "raw", { value: __freeze$1(cooked.slice()) }));
var _a$1;
const $$Astro$4 = createAstro("https://p3dr-dev.github.io");
const $$BlogTableOfContents = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$4, $$props, $$slots);
  Astro2.self = $$BlogTableOfContents;
  const { headings, lang = "en" } = Astro2.props;
  const t = useTranslations(lang);
  const filteredHeadings = headings.filter((h) => h.depth === 2 || h.depth === 3);
  return renderTemplate(_a$1 || (_a$1 = __template$1(["", "<script>\n  (() => {\n    const items = document.querySelectorAll('.toc-item');\n    if (!items.length) return;\n    const slugs = Array.from(items).map(el => el.getAttribute('data-heading'));\n\n    const observer = new IntersectionObserver((entries) => {\n      entries.forEach(entry => {\n        if (entry.isIntersecting) {\n          const slug = entry.target.id;\n          items.forEach(item => {\n            const isActive = item.getAttribute('data-heading') === slug;\n            item.classList.toggle('text-purple-600', isActive);\n            item.classList.toggle('dark:text-purple-400', isActive);\n            item.classList.toggle('border-purple-500', isActive);\n            item.classList.toggle('font-semibold', isActive);\n            if (!isActive) {\n              item.classList.remove('text-purple-600', 'dark:text-purple-400', 'border-purple-500', 'font-semibold');\n            }\n          });\n        }\n      });\n    }, { rootMargin: '-80px 0px -80% 0px', threshold: 0 });\n\n    slugs.forEach(slug => {\n      const el = document.getElementById(slug);\n      if (el) observer.observe(el);\n    });\n  })();\n<\/script>"])), filteredHeadings.length > 0 && renderTemplate`${maybeRenderHead()}<nav class="hidden xl:block sticky top-24 w-56 shrink-0"${addAttribute(t("a11y.tocTitle"), "aria-label")}><p class="text-xs font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-3">${t("a11y.tocTitle")}</p><ul class="space-y-1 border-l border-gray-200 dark:border-gray-700" id="toc-list">${filteredHeadings.map((h) => renderTemplate`<li><a${addAttribute(`#${h.slug}`, "href")}${addAttribute([
    "block text-sm py-1 transition-colors border-l-2 -ml-[2px]",
    h.depth === 3 ? "pl-6" : "pl-4",
    "text-gray-500 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 border-transparent hover:border-purple-400",
    "toc-item"
  ], "class:list")}${addAttribute(h.slug, "data-heading")}>${h.text}</a></li>`)}</ul></nav>`);
}, "/home/runner/work/webutilio/webutilio/src/components/BlogTableOfContents.astro", void 0);

const $$Astro$3 = createAstro("https://p3dr-dev.github.io");
const $$RelatedPosts = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$3, $$props, $$slots);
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

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Astro$2 = createAstro("https://p3dr-dev.github.io");
const $$BlogBreadcrumbs = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$2, $$props, $$slots);
  Astro2.self = $$BlogBreadcrumbs;
  const { lang, title, slug } = Astro2.props;
  const home = { pt: "In\xEDcio", en: "Home", es: "Inicio", fr: "Accueil", de: "Start", ru: "\u0413\u043B\u0430\u0432\u043D\u0430\u044F" };
  const blog = "Blog";
  const url = absoluteUrl(`/${lang}/blog/${slug}/`);
  const crumbs = [
    { name: home[lang], item: absoluteUrl(`/${lang}/`), href: withBase(`/${lang}/`) },
    { name: blog, item: absoluteUrl(`/${lang}/blog/`), href: withBase(`/${lang}/blog/`) },
    { name: title, item: url, href: void 0 }
  ];
  return renderTemplate(_a || (_a = __template(["", '<nav class="text-xs text-gray-500 dark:text-gray-400 mb-6" aria-label="Breadcrumb"> <ol class="flex flex-wrap items-center gap-1.5"> ', ' </ol> </nav> <script type="application/ld+json">', "<\/script>"])), maybeRenderHead(), crumbs.map((crumb, index) => renderTemplate`<li class="flex items-center gap-1.5"> ${index > 0 && renderTemplate`<span aria-hidden="true">/</span>`} ${crumb.href ? renderTemplate`<a${addAttribute(crumb.href, "href")} class="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">${crumb.name}</a>` : renderTemplate`<span class="text-gray-700 dark:text-gray-300 line-clamp-1" aria-current="page">${crumb.name}</span>`} </li>`), unescapeHTML(JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": crumb.name,
      "item": crumb.item
    }))
  })));
}, "/home/runner/work/webutilio/webutilio/src/components/BlogBreadcrumbs.astro", void 0);

const $$Astro$1 = createAstro("https://p3dr-dev.github.io");
const $$AuthorCard = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$AuthorCard;
  const { lang } = Astro2.props;
  const copy = {
    pt: {
      heading: "Escrito por SLIT.IO",
      bio: "Cole\xE7\xE3o de utilit\xE1rios web que rodam 100% no navegador. Conte\xFAdo sobre privacidade, produtividade e desenvolvimento por quem constr\xF3i as ferramentas.",
      about: "Sobre o projeto",
      github: "C\xF3digo no GitHub"
    },
    en: {
      heading: "Written by SLIT.IO",
      bio: "A collection of web utilities that run 100% in your browser. Content about privacy, productivity and development from the people who build the tools.",
      about: "About the project",
      github: "Code on GitHub"
    },
    es: {
      heading: "Escrito por SLIT.IO",
      bio: "Colecci\xF3n de utilidades web que se ejecutan 100% en tu navegador. Contenido sobre privacidad, productividad y desarrollo por quienes crean las herramientas.",
      about: "Sobre el proyecto",
      github: "C\xF3digo en GitHub"
    },
    fr: {
      heading: "\xC9crit par SLIT.IO",
      bio: "Une collection d\u2019utilitaires web ex\xE9cut\xE9s \xE0 100 % dans votre navigateur. Du contenu sur la confidentialit\xE9, la productivit\xE9 et le d\xE9veloppement par ceux qui cr\xE9ent les outils.",
      about: "\xC0 propos du projet",
      github: "Code sur GitHub"
    },
    de: {
      heading: "Geschrieben von SLIT.IO",
      bio: "Eine Sammlung von Web-Werkzeugen, die zu 100 % in deinem Browser laufen. Inhalte zu Privatsph\xE4re, Produktivit\xE4t und Entwicklung von denen, die die Werkzeuge bauen.",
      about: "\xDCber das Projekt",
      github: "Code auf GitHub"
    },
    ru: {
      heading: "\u0410\u0432\u0442\u043E\u0440: SLIT.IO",
      bio: "\u041A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044F \u0432\u0435\u0431-\u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u043E\u0432, \u0440\u0430\u0431\u043E\u0442\u0430\u044E\u0449\u0438\u0445 \u043D\u0430 100 % \u0432 \u0432\u0430\u0448\u0435\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435. \u041C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B \u043E \u043F\u0440\u0438\u0432\u0430\u0442\u043D\u043E\u0441\u0442\u0438, \u043F\u0440\u043E\u0434\u0443\u043A\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u0438 \u0438 \u0440\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u043A\u0435 \u043E\u0442 \u0442\u0435\u0445, \u043A\u0442\u043E \u0441\u043E\u0437\u0434\u0430\u0451\u0442 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u044B.",
      about: "\u041E \u043F\u0440\u043E\u0435\u043A\u0442\u0435",
      github: "\u041A\u043E\u0434 \u043D\u0430 GitHub"
    }
  };
  const t = copy[lang];
  const aboutSlug = { pt: "sobre", en: "about", es: "sobre", fr: "a-propos", de: "ueber-uns", ru: "o-nas" };
  return renderTemplate`${maybeRenderHead()}<aside class="mt-10 p-6 rounded-2xl bg-gray-50 dark:bg-gray-800/60 border border-gray-100 dark:border-gray-700 flex flex-col sm:flex-row gap-4 items-start"> <div class="w-12 h-12 shrink-0 rounded-2xl bg-purple-600 text-white flex items-center justify-center text-xl font-black">S</div> <div> <p class="font-bold text-gray-800 dark:text-gray-100 text-sm">${t.heading}</p> <p class="text-sm text-gray-600 dark:text-gray-400 mt-1 leading-relaxed">${t.bio}</p> <div class="flex flex-wrap gap-3 mt-3 text-sm font-semibold"> <a${addAttribute(withBase(`/${lang}/${aboutSlug[lang]}/`), "href")} class="text-purple-600 dark:text-purple-400 hover:underline">${t.about}</a> <a href="https://github.com/p3dr-dev/webutilio" target="_blank" rel="noopener noreferrer" class="text-purple-600 dark:text-purple-400 hover:underline">${t.github}</a> </div> </div> </aside>`;
}, "/home/runner/work/webutilio/webutilio/src/components/AuthorCard.astro", void 0);

const $$Astro = createAstro("https://p3dr-dev.github.io");
const $$ToolCta = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$ToolCta;
  const { post, lang } = Astro2.props;
  const t = useTranslations(lang);
  const slug = getPostSlug(post);
  const relatedTools = tools.filter((tool) => (TOOL_GUIDES[tool.id] ?? []).includes(slug));
  return renderTemplate`${relatedTools.length > 0 && renderTemplate`${maybeRenderHead()}<section class="mt-10"><h2 class="text-xs font-bold uppercase tracking-widest text-gray-600 dark:text-gray-400 mb-3">${t("components.toolCta.heading")}</h2><div class="grid grid-cols-1 sm:grid-cols-2 gap-3">${relatedTools.map((tool) => renderTemplate`<a${addAttribute(withBase(`/${lang}/${toolBasePath[lang]}/${tool.slugs[lang]}/`), "href")} class="group flex items-center gap-4 p-4 bg-purple-50 dark:bg-purple-900/20 border border-purple-100 dark:border-purple-900/40 rounded-xl hover:border-purple-300 dark:hover:border-purple-700 hover:shadow-md transition-all"><span class="text-3xl" aria-hidden="true">${tool.icon}</span><span class="min-w-0"><span class="block font-semibold text-gray-800 dark:text-gray-100 text-sm leading-snug line-clamp-2 group-hover:text-purple-700 dark:group-hover:text-purple-300 transition-colors">${t(`tools.${tool.id}.title`)}</span><span class="block mt-1 text-xs font-bold text-purple-600 dark:text-purple-400">${t("components.toolCta.open")} →
</span></span></a>`)}</div></section>`}`;
}, "/home/runner/work/webutilio/webutilio/src/components/ToolCta.astro", void 0);

export { $$RelatedPosts as $, $$AuthorCard as a, $$ToolCta as b, $$BlogTableOfContents as c, $$BlogBreadcrumbs as d };
