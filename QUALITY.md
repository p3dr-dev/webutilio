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

`npm audit` (22/12/2026): **52 vulnerabilidades** (3 críticas, 20 altas, 26 moderadas, 3 baixas), todas em dependências de build/dev (cadeia do Astro 5 e integrações). O site publicado é estático - nada de `node_modules` vai para o ar - então a exposição em runtime é mínima.

A correção indicada pelo npm exige **Astro 7** (breaking change). A migração fica registrada como o próximo grande upgrade, a ser validado pela suíte completa e pelo Lighthouse.

Levantamento do ecossistema (22/12/2026): `astro` 7.5.3, `@astrojs/react` 7.1.11, `@astrojs/tailwind` 6.0.2, `@astrojs/sitemap` 3.7.8, `@astrojs/check` 0.9.12, `@vite-pwa/astro` 2.0.5 e `@astrojs/markdown-remark` 7.4.0. O Astro 7 exige Node 22+ (os workflows já usam Node 22), tem compilador mais rígido e usa o processador Markdown Sätteri por padrão.

## Deploy

Push na `main` dispara o CI e o workflow **Deploy to GitHub Pages**
(`.github/workflows/deploy-pages.yml`), que publica o build em
<https://p3dr-dev.github.io/webutilio/> (branch `gh-pages`).
