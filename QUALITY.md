# Qualidade e Verificação

Este documento registra os portões de qualidade do SLIT.IO e como reproduzi-los.

## Comandos

```bash
npm run test:run     # Vitest (unitários)
npm run check        # astro check (TypeScript + templates)
npm run lint         # ESLint
npm run build        # build de produção
npm run audit:seo    # auditoria estática do dist/ (SEO, a11y básica, links, hreflang)
```

A auditoria SEO roda **depois** do build e verifica, em cada página gerada:

- `<title>`, meta description, canonical e `lang`
- exatamente um `<h1>`
- `<img>` com `alt` e links `target="_blank"` com `rel`
- links relativos resolvendo para arquivos existentes
- hreflang: existência do destino, auto-referência e reciprocidade

## Lighthouse (GitHub Pages, 22/12/2026)

| Template | Acessibilidade | Boas práticas | SEO |
|---|---|---|---|
| Home (`/pt/`) | 100 | 100 | 100 |
| Hub de ferramentas (`/pt/ferramentas/`) | 100 | 100 | 100 |
| Página de ferramenta (`/pt/ferramentas/gerador-qrcode/`) | 100 | 100 | 100 |
| Validador CPF/CNPJ (`/pt/ferramentas/validador-cpf-cnpj/`) | 100 | 100 | 100 |
| Índice do blog (`/pt/blog/`) | 100 | 100 | 100 |
| Post do blog (`/pt/blog/pix-qr-code-guide/`) | 100 | 100 | 100 |
| Página estática (`/pt/sobre/`) | 100 | 100 | 100 |

## Dependências e segurança

`npm audit` (22/12/2026, após a migração para Astro 7): **17 vulnerabilidades** (0 críticas, 5 altas, 12 moderadas) - eram 52 (3 críticas) no Astro 5. Todas em dependências de build/dev; o site publicado é estático e nada de `node_modules` vai para o ar.

Backlog de atualizações (`npm outdated`, 22/12/2026 - todas major, exigem teste próprio): React 18→19, Tailwind 3→4, TypeScript 5→7, ESLint 9→10, Vitest 4→5, jsdom 24→31, pdfjs-dist 5→6, @ffmpeg/* 0.12→0.13, @vercel/analytics 1→2, @vercel/speed-insights 1→2, prettier plugins e eslint-plugin-astro. Nenhuma é urgente: o site é estático e a suíte atual cobre o comportamento.

Stack atual: **Astro 7.5 + Vite 8**, `@astrojs/react` 7, `@astrojs/sitemap` 3, `@astrojs/check` 0.9, `@vite-pwa/astro` 2 e Tailwind via PostCSS (a integração `@astrojs/tailwind` foi removida no Astro 7). Node 22+ (os workflows já usam Node 22).

## Deploy

Push na `main` dispara o CI e o workflow **Deploy to GitHub Pages**
(`.github/workflows/deploy-pages.yml`), que publica o build em
<https://p3dr-dev.github.io/webutilio/> (branch `gh-pages`).
