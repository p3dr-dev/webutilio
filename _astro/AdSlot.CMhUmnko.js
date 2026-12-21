import { d as createAstro, c as createComponent, b as renderTemplate, a as addAttribute, m as maybeRenderHead } from './astro/server.Bpa0z71p.js';
import 'piccolore';
import 'clsx';

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Astro = createAstro("https://p3dr-dev.github.io");
const $$AdSlot = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$AdSlot;
  const client = "ca-pub-7123756460622524";
  const slots = {
    tool: undefined                                        ,
    blog: undefined                                        
  };
  const { placement = "tool", format = "auto", className = "" } = Astro2.props;
  const slot = slots[placement];
  const enabled = Boolean(slot);
  return renderTemplate`${enabled && renderTemplate(_a || (_a = __template(["", "<aside", ' aria-label="Advertisement"><ins class="adsbygoogle block" style="display:block; min-height:250px"', "", "", ' data-full-width-responsive="true"></ins><script>\n      (adsbygoogle = window.adsbygoogle || []).push({});\n    </script></aside>'])), maybeRenderHead(), addAttribute(["my-8", className], "class:list"), addAttribute(client, "data-ad-client"), addAttribute(slot, "data-ad-slot"), addAttribute(format, "data-ad-format"))}`;
}, "/home/runner/work/webutilio/webutilio/src/components/AdSlot.astro", void 0);

export { $$AdSlot as $ };
