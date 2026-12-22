import { d as createAstro, c as createComponent, e as renderComponent, b as renderTemplate, a as addAttribute, m as maybeRenderHead, u as unescapeHTML } from './astro/server.Bpa0z71p.js';
import 'piccolore';
import { t as toolBasePath, a as tools, $ as $$Layout, p as pageSlugs } from './Layout.JPjhkG15.js';
import { $ as $$ToolCard, H as HomeSearch } from './HomeSearch.Ip1aaYW4.js';
import { u as useTranslations } from './blog.D16z5bJS.js';
import { a as absoluteUrl, w as withBase } from './urls.BL2V1Rhv.js';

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
  const categoryOrder = ["images", "files", "text", "converters", "media", "generators"];
  const grouped = categoryOrder.map((category) => ({ category, items: tools.filter((tool) => tool.category === category) })).filter((group) => group.items.length > 0);
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": title, "description": t("site.description"), "lang": lang }, { "default": ($$result2) => renderTemplate(_a || (_a = __template([' <script type="application/ld+json">', "<\/script> ", '<section class="text-center py-10"> <h1 class="text-4xl md:text-5xl font-extrabold text-gray-800 dark:text-gray-100 mb-4">', '</h1> <p class="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">', "</p> </section> ", ' <nav class="flex flex-wrap justify-center gap-2 mb-10"', "> ", " </nav> ", ""])), unescapeHTML(JSON.stringify({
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
  })), maybeRenderHead(), t("site.allTools"), t("site.description"), renderComponent($$result2, "HomeSearch", HomeSearch, { "client:idle": true, "placeholder": t("home.searchPlaceholder"), "noResultsText": t("home.noResults"), "clearText": t("search.clear"), "lang": lang, "feedbackUrl": withBase(`/${lang}/${pageSlugs.feedback[lang]}`), "noResultsFeedbackText": t("search.suggestTool"), "client:component-hydration": "idle", "client:component-path": "/home/runner/work/webutilio/webutilio/src/components/HomeSearch", "client:component-export": "default" }), addAttribute(t("site.allTools"), "aria-label"), grouped.map((group) => renderTemplate`<a${addAttribute(`#${group.category}`, "href")} class="px-4 py-2 rounded-full text-sm font-bold bg-purple-50 text-purple-700 hover:bg-purple-100 dark:bg-purple-900/30 dark:text-purple-300 dark:hover:bg-purple-900/50 transition-colors"> ${t(`categories.${group.category}`)} (${group.items.length})
</a>`), grouped.map((group) => renderTemplate`<section${addAttribute(group.category, "id")} data-tool-section class="mb-14 scroll-mt-24"> <h2 class="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6 border-b border-gray-100 dark:border-gray-700 pb-3"> ${t(`categories.${group.category}`)} </h2> <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-10"> ${group.items.map((tool) => renderTemplate`${renderComponent($$result2, "ToolCard", $$ToolCard, { "tool": tool, "lang": lang })}`)} </div> </section>`)) })}`;
}, "/home/runner/work/webutilio/webutilio/src/components/ToolsIndexPage.astro", void 0);

export { $$ToolsIndexPage as $ };
