import { d as createAstro, c as createComponent, m as maybeRenderHead, a as addAttribute, b as renderTemplate } from './astro/server.Bpa0z71p.js';
import 'piccolore';
import 'clsx';
import { u as useTranslations } from './blog.BAgvaDlA.js';
import { t as toolBasePath, a as tools } from './Layout.DprzTHIK.js';
import { w as withBase } from './urls.BL2V1Rhv.js';
import { jsxs, jsx } from 'react/jsx-runtime';
import { useState, useCallback, useEffect } from 'react';

const $$Astro = createAstro("https://p3dr-dev.github.io");
const $$ToolCard = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$ToolCard;
  const { tool, lang } = Astro2.props;
  const t = useTranslations(lang);
  const title = t(`tools.${tool.id}.title`);
  const description = t(`tools.${tool.id}.description`);
  const category = t(`categories.${tool.category}`);
  const slug = tool.slugs[lang];
  const basePath = toolBasePath[lang];
  const searchTerms = [
    title,
    description,
    ...tool.keywords || []
  ].join(" ").toLowerCase();
  return renderTemplate`${maybeRenderHead()}<a${addAttribute(withBase(`/${lang}/${basePath}/${slug}`), "href")} data-tool-card${addAttribute(tool.id, "data-tool-id")}${addAttribute(searchTerms, "data-search-terms")} class="tool-card group relative flex min-h-[280px] flex-col justify-between overflow-hidden rounded-3xl border border-gray-100 bg-white p-8 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-purple-300 hover:shadow-2xl dark:border-gray-800 dark:bg-gray-800 dark:hover:border-purple-900/50"> <div class="relative z-10"> <div class="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-50 text-4xl shadow-inner transition-all duration-500 group-hover:scale-110 group-hover:bg-purple-600 group-hover:text-white dark:bg-purple-900/20 dark:group-hover:bg-purple-600"> ${tool.icon} </div> <h3 class="mb-3 text-2xl font-extrabold tracking-tight text-gray-900 transition-colors group-hover:text-purple-600 dark:text-gray-100 dark:group-hover:text-purple-400"> ${title} </h3> <p class="text-base leading-relaxed text-gray-500 transition-colors group-hover:text-gray-700 dark:text-gray-400 dark:group-hover:text-gray-300 line-clamp-3"> ${description} </p> </div> <div class="relative z-10 mt-8 flex items-center justify-between border-t border-gray-50 pt-6 dark:border-gray-700/50"> <div class="flex items-center space-x-2"> <span class="h-2 w-2 rounded-full bg-purple-500 animate-pulse"></span> <span class="text-xs font-bold uppercase tracking-widest text-purple-700 dark:text-purple-400"> ${category} </span> </div> <span class="flex h-8 w-8 items-center justify-center rounded-full bg-gray-50 text-gray-400 transition-all duration-300 group-hover:bg-purple-600 group-hover:text-white dark:bg-gray-700/50"> <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path> </svg> </span> </div>  <div class="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gradient-to-br from-purple-100/40 to-transparent transition-all duration-700 group-hover:scale-150 dark:from-purple-900/10"></div> </a>`;
}, "/home/runner/work/webutilio/webutilio/src/components/ToolCard.astro", void 0);

function HomeSearch({ initialQuery = "", placeholder, noResultsText, clearText, lang, feedbackUrl, noResultsFeedbackText }) {
  const [searchTerm, setSearchTerm] = useState(initialQuery);
  const [matchCount, setMatchCount] = useState(null);
  const toolIndex = tools.map((tool) => ({
    id: tool.id,
    slug: tool.slugs[lang],
    icon: tool.icon,
    keywords: tool.keywords
  }));
  const handleSearch = useCallback((term) => {
    const normalizedTerm = term.toLowerCase().trim();
    try {
      const url = new URL(window.location.href);
      if (term) url.searchParams.set("q", term);
      else url.searchParams.delete("q");
      window.history.replaceState(null, "", url.toString());
    } catch {
    }
    const cards = document.querySelectorAll("[data-tool-card]");
    if (!normalizedTerm) {
      cards.forEach((card) => {
        card.style.display = "";
      });
      setMatchCount(null);
      return;
    }
    let count = 0;
    cards.forEach((card) => {
      const searchTerms = card.dataset.searchTerms || "";
      const toolId = card.dataset.toolId || "";
      const tool = toolIndex.find((t) => t.id === toolId);
      const indexTerms = tool ? [tool.id, tool.icon, ...tool.keywords].join(" ").toLowerCase() : "";
      const haystack = (searchTerms + " " + indexTerms).toLowerCase();
      if (haystack.includes(normalizedTerm)) {
        card.style.display = "";
        count++;
      } else {
        card.style.display = "none";
      }
    });
    document.querySelectorAll("[data-tool-section]").forEach((section) => {
      const hasVisible = [...section.querySelectorAll("[data-tool-card]")].some(
        (card) => card.style.display !== "none"
      );
      section.style.display = hasVisible ? "" : "none";
    });
    setMatchCount(count);
  }, [toolIndex]);
  useEffect(() => {
    handleSearch(searchTerm);
  }, [searchTerm, handleSearch]);
  return /* @__PURE__ */ jsxs("div", { className: "mx-auto w-full max-w-2xl px-4 mb-12", children: [
    /* @__PURE__ */ jsxs("div", { className: "relative group", children: [
      /* @__PURE__ */ jsx("div", { className: "absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none", children: /* @__PURE__ */ jsx("svg", { className: "w-5 h-5 text-gray-400 group-focus-within:text-purple-500 transition-colors", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "2", d: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0" }) }) }),
      /* @__PURE__ */ jsx(
        "input",
        {
          type: "search",
          className: "block w-full rounded-2xl border-gray-200 bg-white py-4 pl-12 pr-4 text-gray-900 placeholder-gray-400 shadow-sm focus:border-purple-500 focus:ring-purple-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder-gray-500 transition-all hover:shadow-md",
          placeholder,
          value: searchTerm,
          onChange: (e) => setSearchTerm(e.target.value),
          "aria-label": placeholder
        }
      ),
      searchTerm && /* @__PURE__ */ jsx(
        "button",
        {
          onClick: () => setSearchTerm(""),
          className: "absolute inset-y-0 right-0 flex items-center pr-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200",
          "aria-label": clearText,
          children: /* @__PURE__ */ jsx("svg", { className: "w-5 h-5", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "2", d: "M6 18L18 6M6 6l12 12" }) })
        }
      )
    ] }),
    matchCount !== null && matchCount === 0 && /* @__PURE__ */ jsxs("div", { className: "mt-8 text-center animate-fade-in", children: [
      /* @__PURE__ */ jsx("div", { className: "inline-block p-4 rounded-full bg-gray-100 dark:bg-gray-800 mb-4", children: /* @__PURE__ */ jsx("svg", { className: "w-8 h-8 text-gray-400", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "2", d: "M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" }) }) }),
      /* @__PURE__ */ jsx("p", { className: "text-gray-500 dark:text-gray-400", children: noResultsText }),
      /* @__PURE__ */ jsx(
        "button",
        {
          onClick: () => setSearchTerm(""),
          className: "mt-4 text-sm text-purple-600 hover:text-purple-700 font-medium hover:underline",
          children: clearText
        }
      ),
      /* @__PURE__ */ jsxs(
        "a",
        {
          href: feedbackUrl,
          className: "mt-3 inline-flex items-center gap-2 px-4 py-2 bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors text-sm font-medium",
          children: [
            /* @__PURE__ */ jsx("svg", { className: "w-4 h-4", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "2", d: "M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" }) }),
            noResultsFeedbackText
          ]
        }
      )
    ] })
  ] });
}

export { $$ToolCard as $, HomeSearch as H };
