---
lang: pt
title: "Comparar Textos Online: Como Usar um Diff (e Quando Ele Salva)"
description: "Veja o que um diff faz, como ler as linhas adicionadas e removidas, os casos em que comparar texto evita erro (contratos, configs, traduções, código) e dicas para não se perder no ruído."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["diff", "comparar texto", "desenvolvedor", "revisão"]
---

## O que é um diff?

Diff é o resultado da comparação entre duas versões de um texto: o que foi adicionado, removido ou alterado. É a mesma ideia do `git diff`, só que aplicada a qualquer conteúdo - não apenas código.

A base técnica é o problema da maior subsequência comum (LCS): encontrar o maior trecho que aparece nas duas versões na mesma ordem e marcar as diferenças em volta.

## Por que comparar textos?

- **Contratos**: confirmar o que mudou entre a versão enviada e a assinada.
- **Configuração**: comparar `.env` de ambientes (produção x staging) antes de um deploy.
- **Traduções**: ver o que mudou no original desde a última tradução.
- **Código**: revisar um patch antes de aplicar.
- **Documentos**: detectar alteração silenciosa em uma política ou termo.

## Passo a passo

1. Abra a ferramenta [Text Diff](../../ferramentas/text-diff/).
2. Cole o texto original à esquerda e a versão nova à direita.
3. Leia o resultado: linhas verdes são adicionadas, vermelhas removidas, e trechos alterados aparecem lado a lado.

A comparação acontece no navegador - importante para contratos, documentos internos e chaves de configuração, que não devem sair do seu computador.

## Como ler o resultado

- `-` (ou vermelho): estava na versão antiga e saiu.
- `+` (ou verde): entrou na versão nova.
- Linha sem marcação: igual nas duas.
- Um bloco "alterado" pode aparecer como uma linha removida + uma adicionada - é o mesmo conteúdo com mudança pontual.

## Dicas para diffs úteis

- **Formate antes de comparar**: JSON e XML comparam muito melhor indentados (use o Formatador de JSON no SLIT.IO).
- **Normalize espaços e quebras de linha** quando a diferença é só formatação.
- **Compare em blocos menores**: um arquivo de 10 mil linhas gera um diff ilegível; separe por seção.
- **Ignore mudanças de timestamp/versão** para focar no essencial.
- **Diff não é merge**: ele mostra diferenças, não resolve conflitos automaticamente.

## Armadilhas

- Comparar textos com codificações diferentes (UTF-8 x Latin-1) gera diffs falsos.
- Mudança de fim de linha (LF x CRLF) pode marcar todas as linhas como diferentes.
- Em arquivos grandes, um único caractere insertado desloca o alinhamento do diff - revise com calma.

## Conclusão

Comparar texto é uma verificação barata que evita erros caros. Use o [Text Diff](../../ferramentas/text-diff/) localmente e lembre: um diff bom depende de entradas parecidas em formato, não só de conteúdo.
