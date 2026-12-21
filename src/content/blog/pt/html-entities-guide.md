---
lang: pt
title: "Entidades HTML: quando escapar & < > e por que isso evita XSS"
description: "Aprenda o que são entidades HTML, a diferença entre nomeadas e numéricas, quando escapar texto e como decodificar com segurança - tudo no navegador."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["html", "seguranca", "xss", "desenvolvedor"]
---

## O que são entidades HTML?

No HTML, alguns caracteres têm significado próprio. Para exibi-los como texto, usa-se uma **entidade**: um código que começa com `&` e termina com `;`.

| Caractere | Entidade | Para que serve |
|-----------|----------|----------------|
| `&` | `&amp;` | início de entidade |
| `<` | `&lt;` | início de tag |
| `>` | `&gt;` | fim de tag |
| `"` | `&quot;` | atributos |
| `'` | `&#39;` | atributos |

Também existem entidades nomeadas para acentos e símbolos (`&eacute;` = é, `&copy;` = ©) e numéricas (`&#233;` = é, `&#x1F600;` = 😀).

## Por que escapar? O caso de XSS

Imagine que o site monte:

```html
<p>Olá, {nomeDoUsuario}</p>
```

Se `nomeDoUsuario` vier de um formulário sem tratamento e alguém digitar `<script>roubarCookies()</script>`, o navegador executa o código. Isso é **cross-site scripting (XSS)**.

Ao escapar, o navegador recebe `&lt;script&gt;...` e mostra o texto literal em vez de executar. A regra é simples: **escape sempre que conteúdo não confiável for inserido em HTML**.

## Onde escapar

- Texto entre tags: `& < >`
- Valores de atributo entre aspas: adicione `" ' `
- Dentro de `<script>`, CSS ou atributos de URL: entidades HTML **não bastam** - cada contexto exige um escape próprio.

## Nomeadas ou numéricas?

- **Nomeadas** (`&amp;`) são legíveis, mas o conjunto varia.
- **Numéricas** (`&#233;`) funcionam para qualquer caractere Unicode e dispensam tabela.

## Como decodificar com segurança

O [gerador de entidades HTML](../../ferramentas/entidades-html/) escapa os cinco caracteres especiais, converte acentos em entidades numéricas e decodifica texto de volta. A decodificação usa um campo de texto isolado - o navegador interpreta as entidades como texto, sem executar marcação.
