import { d as createAstro, c as createComponent, b as renderTemplate, u as unescapeHTML } from './astro/server.Bpa0z71p.js';
import 'piccolore';
import 'clsx';
import { g as getBlogPosts, a as getPostSlug } from './blog.BrwIklOe.js';
import { a as absoluteUrl } from './urls.BL2V1Rhv.js';
import { jsxs, jsx } from 'react/jsx-runtime';
import { useState, useCallback, useEffect } from 'react';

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

function BlogSearch({ placeholder, noResultsText, clearText }) {
  const [term, setTerm] = useState("");
  const [matchCount, setMatchCount] = useState(null);
  const filter = useCallback((value) => {
    const query = value.toLowerCase().trim();
    const cards = document.querySelectorAll("[data-blog-card]");
    let visible = 0;
    cards.forEach((card) => {
      const haystack = (card.dataset.searchTerms || "").toLowerCase();
      const show = !query || haystack.includes(query);
      card.style.display = show ? "" : "none";
      if (show) visible++;
    });
    setMatchCount(query ? visible : null);
  }, []);
  useEffect(() => {
    filter(term);
  }, [term, filter]);
  return /* @__PURE__ */ jsxs("div", { className: "mx-auto w-full max-w-2xl px-4 mb-10", children: [
    /* @__PURE__ */ jsxs("div", { className: "relative group", children: [
      /* @__PURE__ */ jsx("div", { className: "absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none", children: /* @__PURE__ */ jsx("svg", { className: "w-5 h-5 text-gray-400 group-focus-within:text-purple-500 transition-colors", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "2", d: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0" }) }) }),
      /* @__PURE__ */ jsx(
        "input",
        {
          type: "search",
          className: "block w-full rounded-2xl border-gray-200 bg-white py-4 pl-12 pr-4 text-gray-900 placeholder-gray-400 shadow-sm focus:border-purple-500 focus:ring-purple-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder-gray-500 transition-all hover:shadow-md",
          placeholder,
          value: term,
          onChange: (event) => setTerm(event.target.value),
          "aria-label": placeholder
        }
      ),
      term && /* @__PURE__ */ jsx(
        "button",
        {
          onClick: () => setTerm(""),
          className: "absolute inset-y-0 right-0 flex items-center pr-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200",
          "aria-label": clearText,
          type: "button",
          children: /* @__PURE__ */ jsx("svg", { className: "w-5 h-5", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "2", d: "M6 18L18 6M6 6l12 12" }) })
        }
      )
    ] }),
    matchCount === 0 && /* @__PURE__ */ jsxs("div", { className: "mt-6 text-center text-gray-500 dark:text-gray-400", children: [
      /* @__PURE__ */ jsx("p", { children: noResultsText }),
      /* @__PURE__ */ jsx("button", { onClick: () => setTerm(""), className: "mt-3 text-sm text-purple-600 hover:text-purple-700 font-medium hover:underline", type: "button", children: clearText })
    ] })
  ] });
}

export { $$BlogIndexSchema as $, BlogSearch as B };
