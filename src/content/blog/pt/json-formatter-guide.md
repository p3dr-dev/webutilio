---
lang: pt
title: "Formatar e Validar JSON Online: Guia Rápido (Com Erros Comuns)"
description: "Aprenda a formatar, validar e depurar JSON no navegador: indentação, vírgula sobrando, aspas simples, comentários e os erros que mais quebram APIs."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["json", "formatador json", "validar json", "desenvolvedor", "api"]
---

## Por que formatar JSON?

JSON é o formato padrão de APIs, arquivos de configuração e troca de dados. Um JSON válido pode ser feio: tudo em uma linha, sem indentação, difícil de ler. Formatá-lo (ou "embelezar") apenas reorganiza o texto com indentação e quebras de linha — sem alterar o significado dos dados.

Validar é diferente: significa conferir se o texto é JSON sintaticamente correto. Um JSON inválido quebra `JSON.parse()`, APIs e builds. As duas operações andam juntas: ao formatar, você vê o erro na hora.

## Passo a passo

1. Abra o [Formatador de JSON](../../ferramentas/formatador-json/).
2. Cole o JSON (ou carregue o arquivo).
3. O resultado formatado aparece com indentação e o erro é indicado com a posição quando o JSON é inválido.
4. Copie o resultado ou baixe o arquivo.

Todo o processamento é local: nenhum dado é enviado para servidor, o que importa quando o JSON tem tokens, dados de clientes ou configurações internas.

## Os erros mais comuns (e como corrigir)

### Vírgula sobrando

O clássico `{"a": 1,}` — JSON não aceita vírgula depois do último item de um objeto ou array. Remova a vírgula final.

### Aspas simples

JSON exige aspas duplas em chaves e strings: `{'a': 1}` é inválido; o correto é `{"a": 1}`.

### Comentários

JSON puro não aceita `// comentário` nem `/* ... */`. Se precisar de comentários, use JSONC/JSON5 no editor, mas converta para JSON puro antes de enviar em uma API.

### Vírgula faltando entre itens

`{"a": 1 "b": 2}` → falta a vírgula: `{"a": 1, "b": 2}`.

### Chaves não escapadas em strings

Uma quebra de linha literal dentro de uma string é inválida. Use `\n`. Aspas dentro de texto precisam de `\"`.

### BOM ou caractere invisível

Arquivos salvos com BOM (`\uFEFF`) no início quebram alguns parsers. Reabra o arquivo em UTF-8 sem BOM.

## Dica: indentação não é o problema de ninguém, mas tamanho é

Em produção, JSON minificado (sem espaços) reduz o payload. Use a mesma ferramenta para minificar: formate para ler, minifique para enviar.

## Quando o JSON vem grande demais

Cole o arquivo inteiro de uma vez em vez de trechos: o formatador processa o documento completo e aponta a linha exata do erro. Para arquivos muito grandes, vale dividir por seções válidas.

## Conclusão

Formatar e validar JSON é o primeiro passo do debug de qualquer API. Use o [Formatador de JSON](../../ferramentas/formatador-json/) para ver o erro na hora, sem enviar seus dados para ninguém.
