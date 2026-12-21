---
lang: pt
title: "Codificar URL: o que é percent-encoding e como usar sem quebrar links"
description: "Entenda quando usar encodeURIComponent ou encodeURI, por que espaços viram %20 e como codificar e decodificar URLs localmente, sem enviar dados a servidores."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["url", "encoding", "desenvolvedor", "web"]
---

## O que é codificar uma URL?

URLs só podem conter um conjunto limitado de caracteres ASCII. Quando um endereço tem espaço, acento, emoji ou símbolos reservados (`?`, `&`, `=`, `#`), eles precisam virar uma representação segura: o **percent-encoding**, em que cada byte vira `%` seguido de dois dígitos hexadecimais.

- Espaço vira `%20`
- `ç` (UTF-8: `C3 A7`) vira `%C3%A7`
- `&` vira `%26`

Sem isso, `https://site.com/busca?q=café & leite` quebra: o `&` separa um novo parâmetro e o espaço encerra a URL.

## encodeURIComponent x encodeURI

Essa é a confusão mais comum:

- **encodeURIComponent** escapa tudo, inclusive `/ ? & = #`. Use para um **valor** de parâmetro, um nome de arquivo, um termo de busca.
- **encodeURI** preserva os caracteres estruturais da URL (`https://`, `/`, `?`, `&`, `=`). Use para **montar uma URL completa** que já está com a estrutura pronta.

Regra prática: se a string vai virar parte de uma URL, use o componente; se a string já é a URL, use a versão completa.

## Erros comuns

1. **Codificar duas vezes**: `%20` vira `%2520` (o `%` vira `%25`). Ao receber um valor já codificado, decodifique antes de codificar de novo.
2. **`+` não é espaço na URL**: o `+` só significa espaço em dados de formulário (`application/x-www-form-urlencoded`). Na URL em si, espaço é `%20`.
3. **Codificar a URL inteira com encodeURIComponent**: o `https://` vira `https%3A%2F%2F` e o link deixa de funcionar.
4. **Achar que codificação é segurança**: não é. Se o valor vai para HTML, o escape correto é outro (veja o [gerador de entidades HTML](../../ferramentas/entidades-html/)).

## Como codificar e decodificar localmente

Abra o [Codificador de URL](../../ferramentas/codificador-url/), cole o texto, escolha codificar ou decodificar e copie o resultado. O processamento é feito inteiramente no navegador - útil quando a URL contém token, e-mail ou parâmetro interno.

## Resumo

- Valor de parâmetro: `encodeURIComponent`
- URL completa: `encodeURI`
- Recebeu algo codificado? Decodifique uma única vez.
