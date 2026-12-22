import { d as createAstro, c as createComponent, m as maybeRenderHead, a as addAttribute, b as renderTemplate, e as renderComponent, f as defineScriptVars, g as renderScript, F as Fragment, h as renderSlot, r as renderHead } from './astro/server.Bpa0z71p.js';
import 'piccolore';
import 'clsx';
import { u as useTranslations, g as getBlogPosts, a as getPostSlug } from './blog.bp1eFaII.js';
import { w as withBase, a as absoluteUrl } from './urls.BL2V1Rhv.js';
import { $ as $$Image } from './_astro_assets.M2pfrurX.js';

const $$Astro$7 = createAstro("https://p3dr-dev.github.io");
const $$ThemeToggle = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$7, $$props, $$slots);
  Astro2.self = $$ThemeToggle;
  const { lang = "pt" } = Astro2.props;
  const t = useTranslations(lang);
  return renderTemplate`${maybeRenderHead()}<button type="button" class="theme-toggle-btn p-2 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"${addAttribute(t("theme.toggle"), "aria-label")}> <svg class="w-6 h-6 hidden dark:block" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"></path></svg> <svg class="w-6 h-6 block dark:hidden" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707 7.07zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" fill-rule="evenodd" clip-rule="evenodd"></path></svg> </button>`;
}, "/home/runner/work/webutilio/webutilio/src/components/ThemeToggle.astro", void 0);

const tools = [
  {
    id: "background-remover",
    category: "images",
    slugs: {
      pt: "remover-fundo",
      en: "background-remover",
      es: "remover-fondo",
      fr: "supprimer-arriere-plan",
      de: "hintergrund-entfernen",
      ru: "udalenie-fona"
    },
    icon: "🖼️",
    keywords: ["remove background", "transparent png", "remover fundo", "fundo transparente", "ai", "ia"]
  },
  {
    id: "file-decompressor",
    category: "files",
    slugs: {
      pt: "descompactar-arquivo",
      en: "file-decompressor",
      es: "descomprimir-archivo",
      fr: "decompresser-fichier",
      de: "datei-dekomprimieren",
      ru: "dekompressiya-faylov"
    },
    icon: "📦",
    keywords: ["unzip", "untar", "descompactar", "extrair", "zip extractor", "tar extractor"]
  },
  {
    id: "media-compressor",
    category: "media",
    slugs: {
      pt: "comprimir-midia",
      en: "media-compressor",
      es: "comprimir-multimedia",
      fr: "compresser-media",
      de: "medien-komprimieren",
      ru: "kompressiya-media"
    },
    icon: "🗜️",
    keywords: ["compress video", "compress image", "comprimir video", "comprimir imagem", "ffmpeg", "reduce size"]
  },
  {
    id: "file-encryptor",
    category: "files",
    slugs: {
      pt: "criptografar-arquivo",
      en: "file-encryptor",
      es: "cifrar-archivo",
      fr: "chiffrer-fichier",
      de: "datei-verschluesseln",
      ru: "shifrovanie-faylov"
    },
    icon: "🔒",
    keywords: ["encrypt file", "decrypt file", "criptografar", "descriptografar", "aes-256", "security"]
  },
  {
    id: "hash-generator",
    category: "text",
    slugs: {
      pt: "gerador-hash",
      en: "hash-generator",
      es: "generador-hash",
      fr: "generateur-hash",
      de: "hash-generator",
      ru: "generator-kheshey"
    },
    icon: "🔢",
    keywords: ["sha-256", "hash generator", "checksum", "verificar arquivo", "verify file"]
  },
  {
    id: "file-compressor",
    category: "files",
    slugs: {
      pt: "comprimir-arquivo",
      en: "file-compressor",
      es: "comprimir-archivo",
      fr: "compresser-fichier",
      de: "datei-komprimieren",
      ru: "szhatie-faylov"
    },
    icon: "📁",
    keywords: ["create zip", "compress files", "criar zip", "comprimir arquivos", "zip maker"]
  },
  {
    id: "word-counter",
    category: "text",
    slugs: {
      pt: "contador-palavras",
      en: "word-counter",
      es: "contador-palabras",
      fr: "compteur-mots",
      de: "wort-zaehler",
      ru: "schyotchik-slov"
    },
    icon: "📝",
    keywords: ["word counter", "character counter", "contador de palavras", "contador de caracteres", "stats"]
  },
  {
    id: "file-converter",
    category: "converters",
    slugs: {
      pt: "conversor-arquivos",
      en: "file-converter",
      es: "convertidor-archivos",
      fr: "convertisseur-fichiers",
      de: "datei-konverter",
      ru: "konvertor-faylov"
    },
    icon: "🔄",
    keywords: ["convert image", "convert pdf", "converter imagem", "converter pdf", "json to csv", "format conversion"]
  },
  {
    id: "image-resizer",
    category: "images",
    slugs: {
      pt: "redimensionar-imagem",
      en: "image-resizer",
      es: "redimensionar-imagen",
      fr: "redimensionner-image",
      de: "bild-groesse-aendern",
      ru: "izmenenie-razmera-izobrazheniy"
    },
    icon: "📏",
    keywords: ["resize image", "redimensionar imagem", "change resolution", "mudar resolução", "pixels"]
  },
  {
    id: "json-formatter",
    category: "text",
    slugs: {
      pt: "formatador-json",
      en: "json-formatter",
      es: "formateador-json",
      fr: "formatteur-json",
      de: "json-formatter",
      ru: "json-formatirovshchik"
    },
    icon: "{}",
    keywords: ["json formatter", "json validator", "json beautifier", "formatar json", "validar json"]
  },
  {
    id: "qr-generator",
    category: "converters",
    slugs: {
      pt: "gerador-qrcode",
      en: "qr-generator",
      es: "generador-qr",
      fr: "generateur-qr",
      de: "qr-generator",
      ru: "qr-generator"
    },
    icon: "📱",
    keywords: ["qr code generator", "create qr code", "gerador qr code", "criar qr code", "qrcode"]
  },
  {
    id: "exif-extractor",
    category: "images",
    slugs: {
      pt: "extrator-exif",
      en: "exif-extractor",
      es: "extractor-exif",
      fr: "extracteur-exif",
      de: "exif-extraktor",
      ru: "izvlechenie-exif"
    },
    icon: "ℹ️",
    keywords: ["exif reader", "read metadata", "ler metadados", "gps photos", "camera info"]
  },
  {
    id: "password-generator",
    category: "generators",
    slugs: {
      pt: "gerador-senha",
      en: "password-generator",
      es: "generador-contrasena",
      fr: "generateur-mot-de-passe",
      de: "passwort-generator",
      ru: "generator-paroley"
    },
    icon: "🔑",
    keywords: ["password generator", "strong password", "gerador de senha", "senha segura", "random password"]
  },
  {
    id: "base64-tool",
    category: "text",
    slugs: {
      pt: "base64",
      en: "base64",
      es: "base64",
      fr: "base64",
      de: "base64",
      ru: "base64-instrument"
    },
    icon: "🔐",
    keywords: ["base64 encode", "base64 decode", "base64 converter", "codificar base64", "decodificar base64"]
  },
  {
    id: "uuid-generator",
    category: "generators",
    slugs: {
      pt: "gerador-uuid",
      en: "uuid-generator",
      es: "generador-uuid",
      fr: "generateur-uuid",
      de: "uuid-generator",
      ru: "uuid-generator"
    },
    icon: "🆔",
    keywords: ["uuid generator", "uuid v4", "gerador uuid", "unique id", ".randomUUID"]
  },
  {
    id: "timestamp-converter",
    category: "text",
    slugs: {
      pt: "conversor-timestamp",
      en: "timestamp-converter",
      es: "convertidor-timestamp",
      fr: "convertisseur-timestamp",
      de: "timestamp-konverter",
      ru: "konvertor-vremeni"
    },
    icon: "⏱️",
    keywords: ["unix timestamp", "timestamp converter", "epoch converter", "converter timestamp", "unix time"]
  },
  {
    id: "lorem-generator",
    category: "text",
    slugs: {
      pt: "gerador-lorem",
      en: "lorem-generator",
      es: "generador-lorem",
      fr: "generateur-lorem",
      de: "lorem-generator",
      ru: "generator-lorem"
    },
    icon: "📄",
    keywords: ["lorem ipsum", "placeholder text", "lorem gerador", "texto placeholder", "dummy text"]
  },
  {
    id: "case-converter",
    category: "text",
    slugs: {
      pt: "conversor-caso",
      en: "case-converter",
      es: "convertidor-mayusculas",
      fr: "convertisseur-casse",
      de: "gross-klein-schreibung",
      ru: "konvertor-registra"
    },
    icon: "🔤",
    keywords: ["case converter", "camelcase", "snakecase", "converter caixa", "uppercase lowercase"]
  },
  {
    id: "color-picker",
    category: "generators",
    slugs: {
      pt: "seletor-cor",
      en: "color-picker",
      es: "selector-color",
      fr: "selecteur-couleur",
      de: "farbauswahl",
      ru: "vybor-tsveta"
    },
    icon: "🎨",
    keywords: ["color picker", "hex color", "rgb color", "seletor de cores", "cor hexadecimal"]
  },
  {
    id: "markdown-preview",
    category: "text",
    slugs: {
      pt: "preview-markdown",
      en: "markdown-preview",
      es: "vista-markdown",
      fr: "apercu-markdown",
      de: "markdown-vorschau",
      ru: "prosmotr-markdown"
    },
    icon: "📑",
    keywords: ["markdown preview", "markdown editor", "preview markdown", "editor markdown", "md preview"]
  },
  {
    id: "jwt-decoder",
    category: "text",
    slugs: {
      pt: "jwt-decoder",
      en: "jwt-decoder",
      es: "jwt-decoder",
      fr: "jwt-decoder",
      de: "jwt-decoder",
      ru: "jwt-decoder"
    },
    icon: "🔑",
    keywords: ["jwt", "token", "json web token", "decode jwt", "jwt payload", "jwt header"]
  },
  {
    id: "regex-tester",
    category: "text",
    slugs: {
      pt: "regex-tester",
      en: "regex-tester",
      es: "regex-tester",
      fr: "regex-tester",
      de: "regex-tester",
      ru: "regex-tester"
    },
    icon: "🔍",
    keywords: ["regex", "regular expression", "pattern", "regex tester", "regexp"]
  },
  {
    id: "text-diff",
    category: "text",
    slugs: {
      pt: "text-diff",
      en: "text-diff",
      es: "text-diff",
      fr: "text-diff",
      de: "text-diff",
      ru: "text-diff"
    },
    icon: "📊",
    keywords: ["diff", "compare text", "text diff", "compare", "difference", "side by side"]
  },
  {
    id: "url-encoder",
    category: "text",
    slugs: {
      pt: "codificador-url",
      en: "url-encoder",
      es: "codificador-url",
      fr: "encodeur-url",
      de: "url-kodierer",
      ru: "kodirovshchik-url"
    },
    icon: "🔗",
    keywords: ["url encode", "url decode", "percent encoding", "encodeURIComponent", "codificar url", "decodificar url"]
  },
  {
    id: "unit-converter",
    category: "converters",
    slugs: {
      pt: "conversor-unidades",
      en: "unit-converter",
      es: "convertidor-unidades",
      fr: "convertisseur-unites",
      de: "einheiten-umrechner",
      ru: "konverter-edinits"
    },
    icon: "📐",
    keywords: ["unit converter", "convert units", "km to miles", "kg to lbs", "converter unidades", "unidades"]
  },
  {
    id: "percentage-calculator",
    category: "converters",
    slugs: {
      pt: "calculadora-porcentagem",
      en: "percentage-calculator",
      es: "calculadora-porcentaje",
      fr: "calculatrice-pourcentage",
      de: "prozentrechner",
      ru: "kalkulyator-protsentov"
    },
    icon: "🧮",
    keywords: ["percentage calculator", "calculadora de porcentagem", "percent of", "percent change", "porcentagem"]
  },
  {
    id: "screen-recorder",
    category: "media",
    slugs: {
      pt: "gravador-tela",
      en: "screen-recorder",
      es: "grabador-pantalla",
      fr: "enregistreur-ecran",
      de: "bildschirm-recorder",
      ru: "zapis-ekrana"
    },
    icon: "🎥",
    keywords: ["screen recorder", "record screen", "gravador de tela", "screen capture", "gravar tela"]
  },
  {
    id: "html-entities",
    category: "text",
    slugs: {
      pt: "entidades-html",
      en: "html-entities",
      es: "entidades-html",
      fr: "entites-html",
      de: "html-entities",
      ru: "html-sushchnosti"
    },
    icon: "🧩",
    keywords: ["html entities", "escape html", "html encode", "html decode", "entidades html", "amp"]
  },
  {
    id: "pdf-toolkit",
    category: "files",
    slugs: {
      pt: "ferramenta-pdf",
      en: "pdf-toolkit",
      es: "herramienta-pdf",
      fr: "boite-a-outils-pdf",
      de: "pdf-werkzeuge",
      ru: "pdf-instrumenty"
    },
    icon: "📄",
    keywords: ["merge pdf", "split pdf", "jpg to pdf", "unir pdf", "extrair paginas pdf", "imagem para pdf"]
  },
  {
    id: "image-cropper",
    category: "images",
    slugs: {
      pt: "recortar-imagem",
      en: "image-cropper",
      es: "recortar-imagen",
      fr: "recadrer-image",
      de: "bild-zuschneiden",
      ru: "obrezka-izobrazheniya"
    },
    icon: "✂️",
    keywords: ["crop image", "image cropper", "recortar imagem", "cortar foto", "crop photo online"]
  },
  {
    id: "markdown-table-generator",
    category: "text",
    slugs: {
      pt: "gerador-tabela-markdown",
      en: "markdown-table-generator",
      es: "generador-tabla-markdown",
      fr: "generateur-tableau-markdown",
      de: "markdown-tabellen-generator",
      ru: "generator-markdown-tablits"
    },
    icon: "🧾",
    keywords: ["markdown table", "tabela markdown", "csv to markdown", "generator table", "tabela md"]
  },
  {
    id: "date-calculator",
    category: "converters",
    slugs: {
      pt: "calculadora-datas",
      en: "date-calculator",
      es: "calculadora-fechas",
      fr: "calculatrice-dates",
      de: "datumsrechner",
      ru: "kalkulyator-dat"
    },
    icon: "📅",
    keywords: ["date difference", "days between dates", "idade", "diferença entre datas", "date calculator"]
  },
  {
    id: "base-converter",
    category: "converters",
    slugs: {
      pt: "conversor-bases",
      en: "base-converter",
      es: "convertidor-bases",
      fr: "convertisseur-bases",
      de: "basis-konverter",
      ru: "konverter-sistem-schisleniya"
    },
    icon: "🔟",
    keywords: ["base converter", "binary to decimal", "hex to decimal", "conversor de bases", "binário hexadecimal"]
  },
  {
    id: "work-hours-calculator",
    category: "converters",
    slugs: {
      pt: "calculadora-horas",
      en: "work-hours-calculator",
      es: "calculadora-horas",
      fr: "calculatrice-heures",
      de: "arbeitsstunden-rechner",
      ru: "kalkulyator-chasov"
    },
    icon: "⏰",
    keywords: ["work hours calculator", "calculadora horas", "horas trabalhadas", "timesheet", "valor hora"]
  },
  {
    id: "loan-calculator",
    category: "converters",
    slugs: {
      pt: "calculadora-financiamento",
      en: "loan-calculator",
      es: "calculadora-financiamiento",
      fr: "calculateur-pret",
      de: "kreditrechner",
      ru: "kreditnyy-kalkulyator"
    },
    icon: "🏦",
    keywords: ["loan calculator", "calculadora financiamento", "tabela price", "sac", "amortização"]
  },
  {
    id: "bmi-calculator",
    category: "converters",
    slugs: {
      pt: "calculadora-imc",
      en: "bmi-calculator",
      es: "calculadora-imc",
      fr: "calculatrice-imc",
      de: "bmi-rechner",
      ru: "kalkulyator-imt"
    },
    icon: "⚖️",
    keywords: ["bmi calculator", "calculadora imc", "body mass index", "peso ideal", "indice de massa corporal"]
  },
  {
    id: "document-validator",
    category: "text",
    slugs: {
      pt: "validador-cpf-cnpj",
      en: "cpf-cnpj-validator",
      es: "validador-cpf-cnpj",
      fr: "validateur-cpf-cnpj",
      de: "cpf-cnpj-pruefer",
      ru: "validator-cpf-cnpj"
    },
    icon: "🪪",
    keywords: ["cpf validator", "cnpj validator", "validar cpf", "validar cnpj", "documento brasil"]
  },
  {
    id: "compound-interest-calculator",
    category: "converters",
    slugs: {
      pt: "calculadora-juros-compostos",
      en: "compound-interest-calculator",
      es: "calculadora-interes-compuesto",
      fr: "calculatrice-interets-composes",
      de: "zinseszinsrechner",
      ru: "kalkulyator-slozhnyh-procentov"
    },
    icon: "📈",
    keywords: ["compound interest", "juros compostos", "investment calculator", "calculadora de investimento", "interest calculator"]
  }
];

const pageSlugs = {
  about: { en: "about", pt: "sobre", es: "sobre", fr: "a-propos", de: "ueber-uns", ru: "o-nas" },
  privacy: { en: "privacy-policy", pt: "politica-privacidade", es: "politica-privacidad", fr: "politique-confidentialite", de: "datenschutzrichtlinie", ru: "politika-konfidencialnosti" },
  support: { en: "support", pt: "apoie", es: "apoyar", fr: "soutenir", de: "unterstuetzen", ru: "podderzhat" },
  feedback: { en: "feedback", pt: "feedback", es: "feedback", fr: "retour", de: "feedback", ru: "obratnaya-svyaz" }
};
const toolBasePath = {
  en: "tools",
  pt: "ferramentas",
  es: "herramientas",
  fr: "outils",
  de: "werkzeuge",
  ru: "instrumenty"
};
const langLocale = {
  en: "en-US",
  pt: "pt-BR",
  es: "es-ES",
  fr: "fr-FR",
  de: "de-DE",
  ru: "ru-RU"
};
const ogLocale = {
  en: "en_US",
  pt: "pt_BR",
  es: "es_ES",
  fr: "fr_FR",
  de: "de_DE",
  ru: "ru_RU"
};
const allLangs = ["en", "pt", "es", "fr", "de", "ru"];

const $$Astro$6 = createAstro("https://p3dr-dev.github.io");
const $$LanguageSwitcher = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$6, $$props, $$slots);
  Astro2.self = $$LanguageSwitcher;
  const { lang } = Astro2.props;
  const t = useTranslations(lang);
  const { pathname } = Astro2.url;
  const basePath = "/webutilio".replace(/\/+$/, "");
  const logicalPath = basePath && pathname.startsWith(basePath) ? pathname.slice(basePath.length) || "/" : pathname;
  const logicalParts = logicalPath.split("/").filter(Boolean);
  const blogPostSlug = logicalParts[1] === "blog" && logicalParts.length > 2 ? logicalParts.slice(2).join("/") : null;
  const blogLangs = blogPostSlug ? new Set((await getBlogPosts()).filter((post) => getPostSlug(post) === blogPostSlug).map((post) => post.data.lang)) : null;
  const langLabels = { en: "EN", pt: "PT", es: "ES", fr: "FR", de: "DE", ru: "RU" };
  const langNames = { en: "English", pt: "Português", es: "Español", fr: "Français", de: "Deutsch", ru: "Русский" };
  const getTargetPath = (targetLang) => {
    if (targetLang === lang) return "#";
    const parts = logicalPath.split("/").filter(Boolean);
    const currentLang = parts[0];
    if (parts.length >= 3 && allLangs.includes(currentLang)) {
      const currentSlug = parts[2];
      const tool = tools.find((t2) => Object.values(t2.slugs).includes(currentSlug));
      if (tool) {
        return withBase(`/${targetLang}/${toolBasePath[targetLang]}/${tool.slugs[targetLang]}`);
      }
    }
    if (parts.length === 2 && allLangs.includes(currentLang)) {
      const isToolBase = Object.values(toolBasePath).includes(parts[1]);
      if (isToolBase) {
        return withBase(`/${targetLang}/${toolBasePath[targetLang]}/`);
      }
    }
    if (parts.length === 2 && allLangs.includes(currentLang)) {
      const slug = parts[1];
      const pageKey = Object.keys(pageSlugs).find(
        (key) => Object.values(pageSlugs[key]).includes(slug)
      );
      if (pageKey) {
        return withBase(`/${targetLang}/${pageSlugs[pageKey][targetLang]}`);
      }
    }
    if (parts.length >= 2 && parts[1] === "blog") {
      if (blogPostSlug && blogLangs && !blogLangs.has(targetLang)) {
        return withBase(`/${targetLang}/blog`);
      }
      return withBase(`/${targetLang}/blog${parts.length > 2 ? "/" + parts.slice(2).join("/") : ""}`);
    }
    const pathWithoutLang = allLangs.some((l) => logicalPath.startsWith(`/${l}`)) ? "/" + parts.slice(1).join("/") : logicalPath;
    return withBase(`/${targetLang}${pathWithoutLang}`);
  };
  return renderTemplate`${maybeRenderHead()}<div class="flex items-center space-x-1 border border-gray-300 dark:border-gray-600 rounded-full p-1" role="group"${addAttribute(t("a11y.languageSelector"), "aria-label")}> ${allLangs.map((l) => renderTemplate`<a${addAttribute(getTargetPath(l), "href")}${addAttribute(`${langNames[l]} (${langLabels[l]})`, "aria-label")}${addAttribute(lang === l ? "page" : void 0, "aria-current")}${addAttribute([
    "px-2 py-1 text-xs font-medium rounded-full transition-colors",
    lang === l ? "bg-purple-600 text-white cursor-default" : "hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400"
  ], "class:list")}> ${langLabels[l]} </a>`)} </div>`;
}, "/home/runner/work/webutilio/webutilio/src/components/LanguageSwitcher.astro", void 0);

const logoBlack = new Proxy({"src":"/webutilio/_astro/slit_preto.CcCoTq36.png","width":1024,"height":1024,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/home/runner/work/webutilio/webutilio/src/assets/slit_preto.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/home/runner/work/webutilio/webutilio/src/assets/slit_preto.png");
							return target[name];
						}
					});

const logoWhite = new Proxy({"src":"/webutilio/_astro/slit_branco.BpuWkk9G.png","width":1024,"height":1024,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/home/runner/work/webutilio/webutilio/src/assets/slit_branco.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/home/runner/work/webutilio/webutilio/src/assets/slit_branco.png");
							return target[name];
						}
					});

var __freeze$3 = Object.freeze;
var __defProp$3 = Object.defineProperty;
var __template$3 = (cooked, raw) => __freeze$3(__defProp$3(cooked, "raw", { value: __freeze$3(cooked.slice()) }));
var _a$3;
const $$Astro$5 = createAstro("https://p3dr-dev.github.io");
const $$Header = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$5, $$props, $$slots);
  Astro2.self = $$Header;
  const { lang } = Astro2.props;
  const t = useTranslations(lang);
  return renderTemplate(_a$3 || (_a$3 = __template$3(["", '<header class="bg-white shadow-md dark:bg-gray-800 dark:border-b dark:border-gray-700 relative"> <div class="container mx-auto px-6 py-3 flex justify-between items-center"> <a', ' class="flex items-center space-x-1 text-2xl font-bold text-gray-800 dark:text-gray-100"> ', " ", ' <span>SLIT<span class="text-purple-500">.IO</span></span> </a> <!-- Desktop Nav --> <nav class="hidden md:flex items-center space-x-4 text-sm font-medium text-gray-600 dark:text-gray-300"> <a', ' class="hover:text-purple-500">', "</a> <a", ' class="hover:text-purple-500">', "</a> <a", ' class="hover:text-purple-500">', "</a> <a", ' class="hover:text-purple-500">', "</a> <a", ' class="hover:text-purple-500">', "</a> ", " ", ' </nav> <!-- Mobile Nav Button --> <div class="md:hidden flex items-center space-x-2"> ', ' <button type="button" id="mobile-menu-button" class="text-gray-800 dark:text-gray-200 focus:outline-none"', '> <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7"></path> </svg> </button> </div> </div> <!-- Mobile Nav --> <div id="mobile-menu" class="hidden md:hidden bg-white dark:bg-gray-800 border-t dark:border-gray-700"> <nav class="flex flex-col items-center space-y-4 py-4 text-base font-medium text-gray-600 dark:text-gray-300"> <a', ' class="hover:text-purple-500">', "</a> <a", ' class="hover:text-purple-500">', "</a> <a", ' class="hover:text-purple-500">', "</a> <a", ' class="hover:text-purple-500">', "</a> <a", ' class="hover:text-purple-500">', "</a> ", " </nav> </div> </header> <script>\n  document.addEventListener('DOMContentLoaded', () => {\n    const mobileMenuButton = document.getElementById('mobile-menu-button');\n    const mobileMenu = document.getElementById('mobile-menu');\n\n    mobileMenuButton?.addEventListener('click', () => {\n      mobileMenu.classList.toggle('hidden');\n    });\n  });\n<\/script>"])), maybeRenderHead(), addAttribute(withBase(`/${lang}/`), "href"), renderComponent($$result, "Image", $$Image, { "src": logoBlack, "alt": "SLIT.IO Logo", "class": "h-8 w-auto dark:hidden", "width": 32, "height": 32, "loading": "eager" }), renderComponent($$result, "Image", $$Image, { "src": logoWhite, "alt": "SLIT.IO Logo", "class": "h-8 w-auto hidden dark:block", "width": 32, "height": 32, "loading": "eager" }), addAttribute(withBase(`/${lang}/blog`), "href"), t("nav.blog") || "Blog", addAttribute(withBase(`/${lang}/${pageSlugs.feedback[lang]}`), "href"), t("nav.feedback"), addAttribute(withBase(`/${lang}/${pageSlugs.support[lang]}`), "href"), t("nav.support"), addAttribute(withBase(`/${lang}/${pageSlugs.about[lang]}`), "href"), t("nav.about"), addAttribute(withBase(`/${lang}/${pageSlugs.privacy[lang]}`), "href"), t("nav.privacy"), renderComponent($$result, "ThemeToggle", $$ThemeToggle, { "lang": lang }), renderComponent($$result, "LanguageSwitcher", $$LanguageSwitcher, { "lang": lang }), renderComponent($$result, "ThemeToggle", $$ThemeToggle, { "lang": lang }), addAttribute(t("nav.openMenu"), "aria-label"), addAttribute(withBase(`/${lang}/blog`), "href"), t("nav.blog") || "Blog", addAttribute(withBase(`/${lang}/${pageSlugs.feedback[lang]}`), "href"), t("nav.feedback"), addAttribute(withBase(`/${lang}/${pageSlugs.support[lang]}`), "href"), t("nav.support"), addAttribute(withBase(`/${lang}/${pageSlugs.about[lang]}`), "href"), t("nav.about"), addAttribute(withBase(`/${lang}/${pageSlugs.privacy[lang]}`), "href"), t("nav.privacy"), renderComponent($$result, "LanguageSwitcher", $$LanguageSwitcher, { "lang": lang }));
}, "/home/runner/work/webutilio/webutilio/src/components/Header.astro", void 0);

const $$Astro$4 = createAstro("https://p3dr-dev.github.io");
const $$Footer = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$4, $$props, $$slots);
  Astro2.self = $$Footer;
  const { lang = "pt" } = Astro2.props;
  const t = useTranslations(lang);
  const year = (/* @__PURE__ */ new Date()).getFullYear();
  const navLinks = [
    { label: t("footer.tools"), href: withBase(`/${lang}/${toolBasePath[lang]}/`) },
    { label: t("footer.feedback"), href: withBase(`/${lang}/${pageSlugs.feedback[lang]}`) },
    { label: t("footer.about"), href: withBase(`/${lang}/${pageSlugs.about[lang]}`) },
    { label: t("footer.privacy"), href: withBase(`/${lang}/${pageSlugs.privacy[lang]}`) }
  ];
  const supportUrl = withBase(`/${lang}/${pageSlugs.support[lang]}`);
  return renderTemplate`${maybeRenderHead()}<footer class="bg-gray-100 mt-12 dark:bg-gray-800 dark:border-t dark:border-gray-700"> <div class="container mx-auto px-6 py-12"> <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">  <div> <h3 class="font-bold text-gray-800 dark:text-white mb-4">${t("footer.navigation")}</h3> <ul class="space-y-2"> ${navLinks.map((link) => renderTemplate`<li> <a${addAttribute(link.href, "href")} class="text-sm text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"> ${link.label} </a> </li>`)} </ul> </div>  <div> <h3 class="font-bold text-gray-800 dark:text-white mb-4">${t("footer.community")}</h3> <ul class="space-y-2"> <li> <a href="https://github.com/p3dr-dev/webutilio" target="_blank" rel="noopener noreferrer" class="text-sm text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors flex items-center gap-2"> <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"></path></svg>
GitHub
</a> </li> <li> <a href="https://ko-fi.com/pedrosimoes" target="_blank" rel="noopener noreferrer" class="text-sm text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors flex items-center gap-2">
☕ Ko-fi
</a> </li> </ul> </div>  <div> <h3 class="font-bold text-gray-800 dark:text-white mb-4">${t("footer.supportTitle")}</h3> <p class="text-sm text-gray-600 dark:text-gray-400 mb-4">${t("footer.supportText")}</p> <a${addAttribute(supportUrl, "href")} class="inline-block bg-purple-600 text-white text-sm font-bold py-2 px-5 rounded-lg hover:bg-purple-700 transition-colors"> ${t("nav.support")} </a> </div> </div>  <div class="mb-8 grid grid-cols-1 md:grid-cols-2 gap-4"> <div class="rounded-xl bg-purple-50 dark:bg-gray-900 border border-purple-100 dark:border-gray-700 p-5 flex flex-col justify-between gap-4"> <div> <p class="font-bold text-gray-800 dark:text-white text-sm">Template SLIT.IO</p> <p class="text-xs text-gray-600 dark:text-gray-400">Este site completo: Astro + React + PWA, 24 ferramentas, 6 idiomas. Use como base para o seu projeto.</p> </div> <a href="https://pay.hotmart.com/F108983402Q" target="_blank" rel="noopener noreferrer" class="self-start shrink-0 bg-purple-600 text-white text-sm font-bold py-2 px-5 rounded-lg hover:bg-purple-700 transition-colors">Comprar - R$ 67</a> </div> <div class="rounded-xl bg-purple-50 dark:bg-gray-900 border border-purple-100 dark:border-gray-700 p-5 flex flex-col justify-between gap-4"> <div> <p class="font-bold text-gray-800 dark:text-white text-sm">Painel Financeiro Pessoal</p> <p class="text-xs text-gray-600 dark:text-gray-400">Controle seus gastos em 1 minuto por dia - offline, sem cadastro, seus dados ficam com você.</p> </div> <a href="https://pay.hotmart.com/V108981642F" target="_blank" rel="noopener noreferrer" class="self-start shrink-0 bg-purple-600 text-white text-sm font-bold py-2 px-5 rounded-lg hover:bg-purple-700 transition-colors">Conhecer - R$ 27,90</a> </div> </div>  <div class="mb-8 rounded-xl bg-purple-50 dark:bg-gray-900 border border-purple-100 dark:border-gray-700 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"> <div> <p class="font-bold text-gray-800 dark:text-white text-sm">SLIT.IO - Template do portal</p> <p class="text-xs text-gray-600 dark:text-gray-400">Gostou destas ferramentas? Tenha um portal igual a este, com a sua marca: 12 ferramentas, 6 idiomas e PWA.</p> </div> <a href="https://p3dr-dev.github.io/slitio/" target="_blank" rel="noopener noreferrer" class="shrink-0 bg-purple-600 text-white text-sm font-bold py-2 px-5 rounded-lg hover:bg-purple-700 transition-colors">Ver template - R$ 67</a> </div>  <div class="border-t border-gray-200 dark:border-gray-700 pt-6 text-center"> <p class="text-sm text-gray-500 dark:text-gray-400">&copy; ${year} SLIT.IO. ${t("footer.rights")}</p> </div> </div> </footer>`;
}, "/home/runner/work/webutilio/webutilio/src/components/Footer.astro", void 0);

const DONATION_LINKS = {
  pixKey: "fe17002f-fd15-4a76-be58-b1bf811f799f",
  paypal: "https://www.paypal.com/donate/?business=VTA8G22Q4EM3N&no_recurring=0&currency_code=BRL",
  stripe: "https://buy.stripe.com/dRm5kE9b8fUtdfifev04800",
  kofi: "https://ko-fi.com/pedrosimoes",
  crypto: {
    btc: "15orMP86UUUNZQhGYbb3r6a4aZ2txHfFCw",
    eth: "0x47ab3586092d05416cea695b642effa836a51c25",
    usdt: "TYV5RfNujifsVoLYtuBtqFQUgB6JcaBHzJ"
    // TRC20 usually starts with T
  }
};

var __freeze$2 = Object.freeze;
var __defProp$2 = Object.defineProperty;
var __template$2 = (cooked, raw) => __freeze$2(__defProp$2(cooked, "raw", { value: __freeze$2(cooked.slice()) }));
var _a$2;
const $$Astro$3 = createAstro("https://p3dr-dev.github.io");
const $$SupportFab = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$3, $$props, $$slots);
  Astro2.self = $$SupportFab;
  const { lang = "pt" } = Astro2.props;
  const t = useTranslations(lang);
  const supportPageUrl = withBase(`/${lang}/${pageSlugs.support[lang]}`);
  return renderTemplate(_a$2 || (_a$2 = __template$2(["", '<div id="support-fab-container" class="fixed bottom-6 right-6 z-50">  <div id="support-fab-popover" class="hidden absolute bottom-20 right-0 w-72 bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 p-5 transition-all duration-200" role="dialog"', '> <button id="support-fab-close" type="button" class="absolute top-3 right-3 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"', '> <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path> </svg> </button> <div class="text-center mb-4"> <div class="inline-flex items-center justify-center w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-full mb-2"> <svg class="w-5 h-5 text-purple-600 dark:text-purple-400" fill="currentColor" viewBox="0 0 20 20"> <path fill-rule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clip-rule="evenodd"></path> </svg> </div> <h3 class="font-bold text-gray-800 dark:text-white text-sm">', '</h3> <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">', '</p> </div> <div class="space-y-2">  <a', ' target="_blank" rel="noopener noreferrer" class="flex items-center gap-3 p-2.5 rounded-lg bg-[#FF5E5B]/5 hover:bg-[#FF5E5B]/10 border border-transparent hover:border-[#FF5E5B]/30 transition-all group"> <span class="w-8 h-8 flex items-center justify-center rounded-full bg-white text-[#FF5E5B] font-bold text-sm shadow-sm">\u2615</span> <span class="text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:text-[#FF5E5B] transition-colors">', '</span> </a>  <button type="button" id="support-fab-pix"', ' class="flex items-center gap-3 p-2.5 rounded-lg bg-green-50 dark:bg-green-900/10 hover:bg-green-100 dark:hover:bg-green-900/20 border border-transparent hover:border-green-300 dark:hover:border-green-700 transition-all group w-full text-left"> <span class="w-8 h-8 flex items-center justify-center rounded-full bg-green-500 text-white font-bold text-sm shadow-sm">R$</span> <span class="text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">', "</span> </button>  <a", ' target="_blank" rel="noopener noreferrer" class="flex items-center gap-3 p-2.5 rounded-lg bg-[#0070BA]/5 hover:bg-[#0070BA]/10 border border-transparent hover:border-[#0070BA]/30 transition-all group"> <span class="w-8 h-8 flex items-center justify-center rounded-full bg-white text-[#0070BA] font-bold text-sm shadow-sm">P</span> <span class="text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:text-[#0070BA] transition-colors">', '</span> </a> </div>  <div class="mt-4 pt-3 border-t border-gray-100 dark:border-gray-700 text-center"> <a', ' class="text-sm font-medium text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 transition-colors"> ', ' \u2192\n</a> </div> </div>  <button type="button" id="support-fab-btn" class="bg-purple-600 text-white rounded-full w-14 h-14 shadow-lg hover:bg-purple-700 transition-all hover:scale-110 flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900"', '> <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"> <path fill-rule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clip-rule="evenodd"></path> </svg> </button> </div> <script>(function(){', "\n  document.addEventListener('DOMContentLoaded', () => {\n    const btn = document.getElementById('support-fab-btn');\n    const popover = document.getElementById('support-fab-popover');\n    const closeBtn = document.getElementById('support-fab-close');\n    const pixBtn = document.getElementById('support-fab-pix');\n\n    if (!btn || !popover) return;\n\n    btn.addEventListener('click', (e) => {\n      e.stopPropagation();\n      popover.classList.toggle('hidden');\n    });\n\n    closeBtn?.addEventListener('click', (e) => {\n      e.stopPropagation();\n      popover.classList.add('hidden');\n    });\n\n    document.addEventListener('click', (e) => {\n      if (!popover.contains(e.target) && e.target !== btn) {\n        popover.classList.add('hidden');\n      }\n    });\n\n    pixBtn?.addEventListener('click', async () => {\n      try {\n        await navigator.clipboard.writeText(pixKey);\n        const span = pixBtn.querySelector('span:last-child');\n        if (span) {\n          const original = span.textContent;\n          span.textContent = copiedText;\n          span.classList.add('text-green-600');\n          setTimeout(() => {\n            span.textContent = original;\n            span.classList.remove('text-green-600');\n          }, 2000);\n        }\n      } catch {\n        // clipboard not available\n      }\n    });\n  });\n})();<\/script>"])), maybeRenderHead(), addAttribute(t("supportFab.title"), "aria-label"), addAttribute(t("a11y.close"), "aria-label"), t("supportFab.title"), t("supportFab.description"), addAttribute(DONATION_LINKS.kofi, "href"), t("supportFab.kofi"), addAttribute(DONATION_LINKS.pixKey, "data-pix"), t("supportFab.pix"), addAttribute(DONATION_LINKS.paypal, "href"), t("supportFab.paypal"), addAttribute(supportPageUrl, "href"), t("supportFab.viewAll"), addAttribute(t("supportFab.openLabel"), "aria-label"), defineScriptVars({ pixKey: DONATION_LINKS.pixKey, copiedText: t("supportFab.copied") }));
}, "/home/runner/work/webutilio/webutilio/src/components/SupportFab.astro", void 0);

const $$Astro$2 = createAstro("https://p3dr-dev.github.io");
const $$VercelAnalytics = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$2, $$props, $$slots);
  Astro2.self = $$VercelAnalytics;
  const propsStr = JSON.stringify(Astro2.props);
  const paramsStr = JSON.stringify(Astro2.params);
  return renderTemplate`${renderComponent($$result, "vercel-analytics", "vercel-analytics", { "data-props": propsStr, "data-params": paramsStr, "data-pathname": Astro2.url.pathname })} ${renderScript($$result, "/home/runner/work/webutilio/webutilio/src/components/VercelAnalytics.astro?astro&type=script&index=0&lang.ts")}`;
}, "/home/runner/work/webutilio/webutilio/src/components/VercelAnalytics.astro", void 0);

const $$Astro$1 = createAstro("https://p3dr-dev.github.io");
const $$VercelSpeedInsights = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$VercelSpeedInsights;
  const propsStr = JSON.stringify(Astro2.props);
  const paramsStr = JSON.stringify(Astro2.params);
  return renderTemplate`${renderComponent($$result, "vercel-speed-insights", "vercel-speed-insights", { "data-props": propsStr, "data-params": paramsStr, "data-pathname": Astro2.url.pathname })} ${renderScript($$result, "/home/runner/work/webutilio/webutilio/src/components/VercelSpeedInsights.astro?astro&type=script&index=0&lang.ts")}`;
}, "/home/runner/work/webutilio/webutilio/src/components/VercelSpeedInsights.astro", void 0);

var __freeze$1 = Object.freeze;
var __defProp$1 = Object.defineProperty;
var __template$1 = (cooked, raw) => __freeze$1(__defProp$1(cooked, "raw", { value: __freeze$1(cooked.slice()) }));
var _a$1;
const $$AdSense = createComponent(($$result, $$props, $$slots) => {
  const client = "ca-pub-7123756460622524";
  return renderTemplate`${renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result2) => renderTemplate(_a$1 || (_a$1 = __template$1(['<meta name="google-adsense-account"', "><script async", ' crossorigin="anonymous"></script>'])), addAttribute(client, "content"), addAttribute(`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`, "src")) })}`}`;
}, "/home/runner/work/webutilio/webutilio/src/components/AdSense.astro", void 0);

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Astro = createAstro("https://p3dr-dev.github.io");
const $$Layout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Layout;
  const { title, description, lang, alternates, keywords = [], noindex = false, type = "website", publishedTime } = Astro2.props;
  const canonicalURL = new URL(Astro2.url.pathname, Astro2.site);
  const defaultKeywords = [
    "online tools",
    "ferramentas online",
    "privacy",
    "privacidade",
    "local processing",
    "processamento local",
    "web utilities",
    "utilitarios web",
    "pwa",
    "offline",
    "converter",
    "compressor",
    "editor"
  ];
  const allKeywords = [.../* @__PURE__ */ new Set([...defaultKeywords, ...keywords])].join(", ");
  const stripBase = (pathname) => {
    const base = "/webutilio".replace(/\/+$/, "");
    return base && pathname.startsWith(base) ? pathname.slice(base.length) || "/" : pathname;
  };
  const pathParts = stripBase(Astro2.url.pathname).split("/").filter(Boolean);
  const hasLangSegment = pathParts.length > 0 && allLangs.includes(pathParts[0]);
  const restParts = hasLangSegment ? pathParts.slice(1) : pathParts;
  const trailingSlash = Astro2.url.pathname.endsWith("/") ? "/" : "";
  const translatePageSlug = (target) => {
    const rest = [...restParts];
    if (rest[0]) {
      const pageKey = Object.keys(pageSlugs).find(
        (key) => Object.values(pageSlugs[key]).includes(rest[0])
      );
      if (pageKey) rest[0] = pageSlugs[pageKey][target];
      if (Object.values(toolBasePath).includes(rest[0])) rest[0] = toolBasePath[target];
    }
    return rest.join("/");
  };
  const alternateUrl = (l) => {
    if (alternates?.[l]) return absoluteUrl(alternates[l]);
    const tail = translatePageSlug(l);
    return absoluteUrl(`/${l}/${tail}${tail && trailingSlash ? trailingSlash : ""}`);
  };
  const defaultAlternateUrl = () => {
    if (alternates?.en) return absoluteUrl(alternates.en);
    const first = alternates ? Object.values(alternates)[0] : void 0;
    return first ? absoluteUrl(first) : alternateUrl("en");
  };
  const skipText = {
    en: "Skip to content",
    pt: "Pular para o conteúdo",
    es: "Saltar al contenido",
    fr: "Passer au contenu",
    de: "Zum Inhalt springen",
    ru: "Перейти к содержанию"
  };
  return renderTemplate(_a || (_a = __template(["<html", '> <head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="dark light"><meta name="google-site-verification" content="1RTffR8nOmJXM4zANfuZp4wVtcRpKgrJGJw0VPlNOq0"><link rel="icon" type="image/svg+xml"', '><link rel="icon" type="image/png" sizes="192x192"', '><link rel="icon" type="image/png" sizes="512x512"', '><link rel="apple-touch-icon" sizes="180x180"', '><link rel="manifest"', '><link rel="alternate" type="application/rss+xml"', "", '><link rel="dns-prefetch" href="https://vercel.speed-insights.com"><link rel="dns-prefetch" href="https://va.vercel-scripts.com"><meta name="generator"', '><meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)"><meta name="theme-color" content="#111827" media="(prefers-color-scheme: dark)"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><meta name="robots"', "><script>(function(){", `
			// Register Service Worker
			if ('serviceWorker' in navigator) {
				window.addEventListener('load', () => {
					navigator.serviceWorker.register(swPath).catch(() => {});
				});
			}

			const theme = (() => {
				if (typeof localStorage !== 'undefined' && localStorage.getItem('theme')) {
					return localStorage.getItem('theme');
				}
				if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
					return 'dark';
				}
				return 'light';
			})();

			if (theme === 'light') {
				document.documentElement.classList.remove('dark');
			} else {
				document.documentElement.classList.add('dark');
			}

			const handleToggleClick = () => {
				const element = document.documentElement;
				element.classList.toggle("dark");

				const isDark = element.classList.contains("dark");
				localStorage.setItem("theme", isDark ? "dark" : "light");
			};

			document.addEventListener("click", (e) => {
				if (e.target.closest(".theme-toggle-btn")) {
					handleToggleClick();
				}
			});
		})();</script><title>`, '</title><meta name="description"', '><meta name="keywords"', '><link rel="canonical"', '><meta property="og:title"', '><meta property="og:description"', '><meta property="og:type"', ">", '<meta property="og:url"', '><meta property="og:image"', '><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt"', '><meta property="og:site_name" content="SLIT.IO"><meta property="og:locale"', '><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title"', '><meta name="twitter:description"', '><meta name="twitter:image"', '><meta name="twitter:site" content="@slitio">', '<link rel="alternate" hreflang="x-default"', ">", "", "", "", '</head> <body class="bg-gray-50 font-sans text-gray-900 dark:bg-gray-900 dark:text-gray-100"> <a href="#main-content" class="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:top-0 focus:left-0 focus:p-4 focus:bg-white focus:text-purple-600 focus:font-bold focus:ring-2 focus:ring-purple-500"> ', " </a> ", '  <main id="main-content" class="container mx-auto px-6 py-8 min-h-screen"> ', " </main> ", " ", " </body></html>"])), addAttribute(langLocale[lang], "lang"), addAttribute(withBase("/favicon.svg"), "href"), addAttribute(withBase("/static/images/icon-192.png"), "href"), addAttribute(withBase("/static/images/slit_preto.png"), "href"), addAttribute(withBase("/static/images/icon-192.png"), "href"), addAttribute(withBase("/manifest.json"), "href"), addAttribute(`SLIT.IO Blog (${lang})`, "title"), addAttribute(withBase(`/${lang}/rss.xml`), "href"), addAttribute(Astro2.generator, "content"), addAttribute(noindex ? "noindex, nofollow" : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1", "content"), defineScriptVars({ swPath: withBase("/sw.js") }), title, addAttribute(description, "content"), addAttribute(allKeywords, "content"), addAttribute(canonicalURL, "href"), addAttribute(title, "content"), addAttribute(description, "content"), addAttribute(type, "content"), publishedTime && renderTemplate`<meta property="article:published_time"${addAttribute(publishedTime, "content")}>`, addAttribute(canonicalURL, "content"), addAttribute(absoluteUrl("/og-image.png"), "content"), addAttribute(title, "content"), addAttribute(ogLocale[lang], "content"), addAttribute(title, "content"), addAttribute(description, "content"), addAttribute(absoluteUrl("/og-image.png"), "content"), (alternates ? allLangs.filter((l) => alternates[l]) : allLangs).map((l) => renderTemplate`<link rel="alternate"${addAttribute(langLocale[l], "hreflang")}${addAttribute(alternateUrl(l), "href")}>`), addAttribute(defaultAlternateUrl(), "href"), renderComponent($$result, "VercelAnalytics", $$VercelAnalytics, {}), renderComponent($$result, "VercelSpeedInsights", $$VercelSpeedInsights, {}), renderComponent($$result, "AdSense", $$AdSense, {}), renderHead(), skipText[lang], renderComponent($$result, "Header", $$Header, { "lang": lang }), renderSlot($$result, $$slots["default"]), renderComponent($$result, "Footer", $$Footer, { "lang": lang }), renderComponent($$result, "SupportFab", $$SupportFab, { "lang": lang }));
}, "/home/runner/work/webutilio/webutilio/src/layouts/Layout.astro", void 0);

export { $$Layout as $, DONATION_LINKS as D, tools as a, pageSlugs as p, toolBasePath as t };
