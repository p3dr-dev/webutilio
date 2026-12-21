---
lang: pt
title: "Base64: O Que É, Quando Usar (e Quando Evitar)"
description: "Base64 não é criptografia. Entenda o que é codificação Base64, para que serve de verdade (JSON, data URLs, anexos, JWT), os erros comuns e como codificar/decodificar localmente."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["base64", "codificação", "segurança", "desenvolvedor"]
---

## O que é Base64?

Base64 é uma **codificação** que representa dados binários usando apenas 64 caracteres seguros para texto: `A-Z`, `a-z`, `0-9`, `+` e `/` (com `=` de padding). Ela existe para transportar bytes em sistemas que só aceitam texto.

O conteúdo não é alterado: decodificar devolve exatamente os bytes originais. É uma conversão de formato, como traduzir um número para outra base.

## Base64 NÃO é criptografia

Este é o erro mais comum: Base64 parece embaralhado, mas qualquer pessoa decodifica em segundos. Nunca use Base64 para esconder senha, token ou dado sensível. Se precisa de sigilo, use criptografia de verdade (AES-256, por exemplo, no Criptografador de Arquivos).

## Para que serve de verdade

- **JSON e APIs**: enviar bytes (imagem, PDF, certificado) dentro de um texto JSON.
- **Data URLs**: `data:image/png;base64,...` embutido em HTML/CSS.
- **E-mail (MIME)**: anexos viajam em Base64.
- **JWT**: header e payload são Base64URL (variação com `-` e `_`, sem padding).
- **Basic Auth**: `usuario:senha` codificado - sempre com HTTPS por cima.
- **SVG inline e certificados** (PEM): `-----BEGIN CERTIFICATE-----` é Base64 de DER.

## O custo: ~33% maior

Cada 3 bytes viram 4 caracteres, então o texto fica cerca de 33% maior que o binário. Em arquivos grandes, prefira enviar o binário direto (multipart) em vez de Base64 no JSON.

## Passo a passo

1. Abra a ferramenta [Base64](../../ferramentas/base64/).
2. Cole o texto ou carregue o arquivo.
3. Escolha codificar ou decodificar.
4. Copie o resultado.

Tudo roda localmente: seus dados não são enviados para servidor nenhum.

## Erros comuns

- **Decodificar texto que não é Base64**: só 64 caracteres são válidos; qualquer outro gera erro.
- **Confundir variantes**: Base64URL usa `-` e `_`; padding `=` pode faltar.
- **Caracteres de acento**: codifique os bytes em UTF-8, não a string em algum encoding antigo.
- **Linhas quebradas**: MIME usa quebras a cada 76 caracteres; remova-as antes de decodificar.

## Conclusão

Base64 serve para **transportar**, não para proteger. Use a ferramenta [Base64](../../ferramentas/base64/) para codificar e decodificar localmente, e lembre: se o objetivo é segurança, Base64 não resolve.
