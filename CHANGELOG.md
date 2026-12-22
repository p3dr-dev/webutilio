# Changelog

All notable changes to SLIT.IO will be documented in this file.

## [Unreleased]

## [1.0.0] - 2026-12-22

Primeira versão estável do SLIT.IO como portal multilíngue completo.

### Destaques
- 37 ferramentas client-side em 6 idiomas (pt, en, es, fr, de, ru)
- PWA instalável com precache otimizado (FFmpeg e modelos de IA sob demanda)
- Blog com SEO completo: hreflang recíproco, FAQPage, BlogPosting, BreadcrumbList, RSS por idioma, sitemap com lastmod
- AdSense integrado e pronto (Auto ads, unidade manual do blog, ads.txt, consentimento)
- Suíte com 272 testes, astro check e ESLint limpos, auditoria SEO própria e Lighthouse 100/100/100 em todos os templates
- Deploy automático no GitHub Pages a cada push na main



### Added
- Screen Recorder tool (getDisplayMedia + MediaRecorder, local WebM/MP4 download) with a PT/EN guide
- `howToUse` step lists for all 29 tools in all 6 languages (the "How to use" section now renders on every tool page)
- ES/FR/DE/RU translations of the unit converter and percentage guides
- Percentage Calculator tool (percent of a value, share, percent change, apply increase/discount) with a PT/EN guide
- Unit Converter tool (length, mass, temperature, area, volume, speed, time, data) with exact factors and a PT/EN guide
- AdSlot component for manual AdSense units, gated by PUBLIC_ADSENSE_SLOT_TOOL / PUBLIC_ADSENSE_SLOT_BLOG, on tool and blog pages
- New tools: URL Encoder/Decoder, HTML Entities Encoder/Decoder, PDF Toolkit (merge, extract pages, images to PDF) and Image Cropper
- PT/EN guides for the new tools (URL encoding, HTML entities, PDF toolkit, image cropping)
- `howItWorks` explanations for all 23 existing tools in all 6 languages
- `howToUse` step lists for the new tools
- i18n completeness test (every tool has title/description/features/howItWorks in every language)
- Versioned encrypted-file header ("SLIT1") with 600k PBKDF2-SHA-256 iterations; legacy 100k files still decrypt
- EXIF Extractor can download a metadata-free copy of the image
- Tool pages link to related blog guides (ToolGuides)
- AdSense integration gated by PUBLIC_ADSENSE_CLIENT, plus ads.txt
- Blog RSS feed per language and automatic related posts
- PT/EN guides for the main tools (JSON, QR, hash, timestamp, regex, diff, UUID, EXIF, Base64, image resize, file encryption, passwords, JWT, word counter)
- SearchAction structured data and shareable search URLs (?q=)
- MIT License
- CONTRIBUTING.md with full contribution guide
- GitHub Actions CI (lint + check + build)
- Issue templates (bug report, feature request)
- Pull request template
- SupportFab floating button (Ko-fi, PIX, PayPal)
- Improved footer with 3-column layout and support CTA
- Tool page support CTA card
- Privacy Policy page (PT/EN)
- About page (PT/EN)
- apple-touch-icon for iOS
- Structured data (JSON-LD WebPage) on support/about/privacy pages
- OG meta tags: og:locale, og:site_name, og:image dimensions
- LanguageSwitcher aria-current="page"
- Accessibility: aria-labels on tool inputs, skip-to-content link
- 192x192 icon for PWA

### Fixed
- Tool pages showed the raw key `howItWorks.<tool>` when the explanation was missing (11 tools x 6 languages)
- Privacy page meta description showed the raw key `privacyPage.description` (6 languages)
- Tool search index included the literal string `tools.<tool>.keywords`
- Header nav links missing language prefix (`/${lang}/`)
- LanguageSwitcher slug mapping for static pages
- Tool page 404 returns real 404 status
- ErrorBoundary wrapping lazy-loaded tools
- CSP: added base-uri and form-action directives
- COEP header removed (broke BackgroundRemover)
- BackgroundRemover originalUrl memory leak
- MediaCompressor PNG transparency preserved
- DonationOptions QR alt text internationalized
- WordCounter trailing space fix
- HashGenerator error cleared on typing
- VercelAnalytics/SpeedInsights warn instead of throw
- PWA manifest id corrected, maskable icon fixed
- x-default hreflang points to EN
- FeedbackForm 5s rate limiting
- All console.error/log removed from production code
- ESLint: process defined for .mjs files, media-has-caption, exhaustive-deps

### Changed
- EN support page slug renamed from `apoie.astro` to `support.astro`
- README.md completely rewritten with badges, tool table, stack info

## [0.0.1] - 2025-01-01

### Added
- Initial release with 12 client-side tools
- i18n support (PT/EN)
- PWA with offline support
- Vercel deployment
