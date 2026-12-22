import { d as createAstro, c as createComponent, m as maybeRenderHead, a as addAttribute, b as renderTemplate, u as unescapeHTML } from './astro/server.Bpa0z71p.js';
import 'piccolore';
import 'clsx';
import { g as getBlogPosts, a as getPostSlug } from './blog.DUTL3QkM.js';
import { w as withBase, a as absoluteUrl } from './urls.BL2V1Rhv.js';
import { t as toolBasePath } from './Layout.BUqc9CMN.js';

const TOOL_GUIDES = {
  "background-remover": ["remove-image-background"],
  "media-compressor": ["compress-media-in-browser"],
  "hash-generator": ["hash-generator-guide"],
  "json-formatter": ["json-formatter-guide"],
  "qr-generator": ["qr-code-generator-guide"],
  "password-generator": ["password-generator-guide"],
  "jwt-decoder": ["jwt-decoder-guide"],
  "word-counter": ["word-counter-guide"],
  "base64-tool": ["base64-guide"],
  "image-resizer": ["image-resizer-guide"],
  "uuid-generator": ["uuid-generator-guide"],
  "exif-extractor": ["exif-extractor-guide"],
  "regex-tester": ["regex-tester-guide"],
  "text-diff": ["text-diff-guide"],
  "timestamp-converter": ["timestamp-converter-guide"],
  "file-encryptor": ["file-encryptor-guide"],
  "file-converter": ["convert-pdf-to-docx", "image-format-conversion", "json-to-csv-guide"],
  "file-compressor": ["zip-compress-decompress-guide"],
  "file-decompressor": ["zip-compress-decompress-guide"],
  "url-encoder": ["url-encoder-guide"],
  "html-entities": ["html-entities-guide"],
  "pdf-toolkit": ["pdf-toolkit-guide"],
  "image-cropper": ["image-cropper-guide"],
  "unit-converter": ["unit-converter-guide"],
  "percentage-calculator": ["percentage-calculator-guide"],
  "compound-interest-calculator": ["compound-interest-guide"],
  "document-validator": ["cpf-cnpj-validation"],
  "bmi-calculator": ["bmi-calculator-guide"],
  "screen-recorder": ["screen-recorder-guide"],
  "markdown-preview": ["markdown-preview-guide"],
  "color-picker": ["color-picker-guide"],
  "lorem-generator": ["lorem-generator-guide"],
  "case-converter": ["case-converter-guide"]
};

const $$Astro$1 = createAstro("https://p3dr-dev.github.io");
const $$ToolGuides = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$ToolGuides;
  const { toolId, lang } = Astro2.props;
  const slugs = TOOL_GUIDES[toolId] ?? [];
  const posts = (await getBlogPosts(lang)).filter((post) => slugs.includes(getPostSlug(post)));
  const heading = {
    pt: "Guia relacionado",
    en: "Related guide",
    es: "Gu\xEDa relacionada",
    fr: "Guide associ\xE9",
    de: "Passender Leitfaden",
    ru: "\u041F\u043E\u0445\u043E\u0436\u0435\u0435 \u0440\u0443\u043A\u043E\u0432\u043E\u0434\u0441\u0442\u0432\u043E"
  };
  const readLabel = {
    pt: "Ler guia",
    en: "Read guide",
    es: "Leer gu\xEDa",
    fr: "Lire le guide",
    de: "Leitfaden lesen",
    ru: "\u0427\u0438\u0442\u0430\u0442\u044C \u0440\u0443\u043A\u043E\u0432\u043E\u0434\u0441\u0442\u0432\u043E"
  };
  return renderTemplate`${posts.length > 0 && renderTemplate`${maybeRenderHead()}<section class="mt-8"><h2 class="text-xs font-bold uppercase tracking-widest text-gray-600 dark:text-gray-400 mb-3">${heading[lang]}</h2><div class="grid grid-cols-1 sm:grid-cols-2 gap-3">${posts.map((post) => renderTemplate`<a${addAttribute(withBase(`/${lang}/blog/${getPostSlug(post)}/`), "href")} class="group block p-5 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl hover:border-purple-200 dark:hover:border-purple-900/50 hover:shadow-md transition-all"><h3 class="font-semibold text-gray-800 dark:text-gray-100 text-sm leading-snug mb-1 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">${post.data.title}</h3><p class="text-xs text-gray-500 dark:text-gray-400 line-clamp-2">${post.data.description}</p><span class="inline-block mt-2 text-xs font-bold text-purple-600 dark:text-purple-400">${readLabel[lang]} →</span></a>`)}</div></section>`}`;
}, "/home/runner/work/webutilio/webutilio/src/components/ToolGuides.astro", void 0);

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Astro = createAstro("https://p3dr-dev.github.io");
const $$ToolBreadcrumbs = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$ToolBreadcrumbs;
  const { lang, title, slug } = Astro2.props;
  const home = { pt: "In\xEDcio", en: "Home", es: "Inicio", fr: "Accueil", de: "Start", ru: "\u0413\u043B\u0430\u0432\u043D\u0430\u044F" };
  const allTools = {
    pt: "Ferramentas",
    en: "Tools",
    es: "Herramientas",
    fr: "Outils",
    de: "Werkzeuge",
    ru: "\u0418\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u044B"
  };
  const crumbs = [
    { name: home[lang], item: absoluteUrl(`/${lang}/`), href: withBase(`/${lang}/`) },
    { name: allTools[lang], item: absoluteUrl(`/${lang}/${toolBasePath[lang]}/`), href: withBase(`/${lang}/${toolBasePath[lang]}/`) },
    { name: title, item: absoluteUrl(`/${lang}/${toolBasePath[lang]}/${slug}/`), href: void 0 }
  ];
  return renderTemplate(_a || (_a = __template(["", '<nav class="text-xs text-gray-500 dark:text-gray-400 mb-4" aria-label="Breadcrumb"> <ol class="flex flex-wrap items-center gap-1.5"> ', ' </ol> </nav> <script type="application/ld+json">', "<\/script>"])), maybeRenderHead(), crumbs.map((crumb, index) => renderTemplate`<li class="flex items-center gap-1.5"> ${index > 0 && renderTemplate`<span aria-hidden="true">/</span>`} ${crumb.href ? renderTemplate`<a${addAttribute(crumb.href, "href")} class="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">${crumb.name}</a>` : renderTemplate`<span class="text-gray-700 dark:text-gray-300 line-clamp-1" aria-current="page">${crumb.name}</span>`} </li>`), unescapeHTML(JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": crumb.name,
      "item": crumb.item
    }))
  })));
}, "/home/runner/work/webutilio/webutilio/src/components/ToolBreadcrumbs.astro", void 0);

export { $$ToolGuides as $, $$ToolBreadcrumbs as a };
