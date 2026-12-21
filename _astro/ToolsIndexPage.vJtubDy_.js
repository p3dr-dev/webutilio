import { d as createAstro, c as createComponent, e as renderComponent, b as renderTemplate, m as maybeRenderHead, u as unescapeHTML } from './astro/server.Bpa0z71p.js';
import 'piccolore';
import { t as toolBasePath, $ as $$Layout, a as tools } from './Layout.BJh4Ahi8.js';
import { $ as $$ToolCard } from './ToolCard.FsyckfF-.js';
import { u as useTranslations } from './blog.C_bZIli9.js';
import { a as absoluteUrl } from './urls.BL2V1Rhv.js';

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Astro = createAstro("https://p3dr-dev.github.io");
const $$ToolsIndexPage = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$ToolsIndexPage;
  const { lang } = Astro2.props;
  const t = useTranslations(lang);
  const pageUrl = absoluteUrl(`/${lang}/${toolBasePath[lang]}/`);
  const title = `${t("site.allTools")} - SLIT.IO`;
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": title, "description": t("site.description"), "lang": lang }, { "default": ($$result2) => renderTemplate(_a || (_a = __template([' <script type="application/ld+json">', "<\/script> ", '<section class="text-center py-10"> <h1 class="text-4xl md:text-5xl font-extrabold text-gray-800 dark:text-gray-100 mb-4">', '</h1> <p class="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">', '</p> </section> <section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-10 pb-16"> ', " </section> "])), unescapeHTML(JSON.stringify({
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": t("site.allTools"),
    "description": t("site.description"),
    "url": pageUrl,
    "hasPart": tools.map((tool) => ({
      "@type": "WebApplication",
      "name": t(`tools.${tool.id}.title`),
      "url": absoluteUrl(`/${lang}/${toolBasePath[lang]}/${tool.slugs[lang]}`),
      "applicationCategory": "UtilitiesApplication"
    }))
  })), maybeRenderHead(), t("site.allTools"), t("site.description"), tools.map((tool) => renderTemplate`${renderComponent($$result2, "ToolCard", $$ToolCard, { "tool": tool, "lang": lang })}`)) })}`;
}, "/home/runner/work/webutilio/webutilio/src/components/ToolsIndexPage.astro", void 0);

export { $$ToolsIndexPage as $ };
