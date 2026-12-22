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
    blog: "7164683189"
  };
  const { placement = "tool", format = "auto", className = "", lang = "pt" } = Astro2.props;
  const slot = slots[placement];
  const enabled = Boolean(slot);
  const adLabel = {
    pt: "Publicidade",
    en: "Advertisement",
    es: "Publicidad",
    fr: "Publicité",
    de: "Werbung",
    ru: "Реклама"
  };
  return renderTemplate`${enabled && renderTemplate(_a || (_a = __template(["", "<aside", "", '><ins class="adsbygoogle block" style="display:block"', "", "", ' data-full-width-responsive="true"></ins><script>\n      (adsbygoogle = window.adsbygoogle || []).push({});\n    </script></aside>'])), maybeRenderHead(), addAttribute(["my-8", className], "class:list"), addAttribute(adLabel[lang], "aria-label"), addAttribute(client, "data-ad-client"), addAttribute(slot, "data-ad-slot"), addAttribute(format, "data-ad-format"))}`;
}, "/home/runner/work/webutilio/webutilio/src/components/AdSlot.astro", void 0);

const BRAND = "SLIT.IO";
function seoTitle(base, brand = BRAND, max = 60) {
  const clean = base.trim();
  if (!clean) return brand;
  return clean.length + 3 + brand.length <= max ? `${clean} - ${brand}` : clean;
}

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
  "loan-calculator": ["loan-amortization-guide"],
  "work-hours-calculator": ["work-hours-guide"],
  "base-converter": ["base-converter-guide"],
  "date-calculator": ["date-calculator-guide"],
  "screen-recorder": ["screen-recorder-guide"],
  "markdown-preview": ["markdown-preview-guide"],
  "markdown-table-generator": ["markdown-table-generator-guide"],
  "color-picker": ["color-picker-guide"],
  "lorem-generator": ["lorem-generator-guide"],
  "case-converter": ["case-converter-guide"]
};

export { $$AdSlot as $, TOOL_GUIDES as T, seoTitle as s };
