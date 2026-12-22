---
lang: pt
title: "Comparar JSON: Como Achar a Diferença Entre Dois Documentos"
description: "Aprenda a comparar JSON estruturalmente: por que a ordem das chaves não importa, como arrays aparecem no diff, os falsos positivos clássicos e o fluxo para revisar respostas de API."
pubDate: 2026-12-22
author: "SLIT.IO"
tags: ["json", "diff", "api", "desenvolvedor"]
---

## Por que comparar JSON como texto não funciona

Um JSON pode ser escrito de várias formas:

```json
{"a": 1, "b": 2}
{"b": 2, "a": 1}
```

São o **mesmo documento** semanticamente, mas uma comparação textual (diff de linhas) marcaria tudo como diferente. Também há diferenças de formatação: espaços, indentação, quebras.

Comparar estruturalmente significa percorrer os **caminhos** (chaves e índices) e comparar os valores em cada um deles.

## Como funciona o diff de JSON

1. Cada documento é achatado em pares caminho → valor (`user.address.city` = "SP").
2. Caminhos presentes só no original são **removidos**.
3. Caminhos presentes só na versão nova são **adicionados**.
4. Caminhos presentes nos dois com valor diferente são **alterados**.
5. Arrays usam índices numéricos: `list.0`, `list.1`.

## Falsos positivos clássicos

- **1 vs 1.0**: em JSON ambos são o número 1, mas em alguns comparadores de texto aparecem diferentes.
- **null vs ausente**: `{"a": null}` e `{}` não são iguais - o campo existe com valor nulo em um e não existe no outro.
- **Ordem de arrays**: [1, 2] e [2, 1] são diferentes - arrays são ordenados.
- **Chaves duplicadas**: JSON com duas chaves iguais mantém só a última; validadores podem avisar.
- **Tipos**: "1" (string) e 1 (número) são diferentes.

## Passo a passo

1. Abra o [Comparador de JSON](../../ferramentas/comparador-json/).
2. Cole o documento original à esquerda e a versão nova à direita.
3. Se houver erro de sintaxe, ele aparece embaixo do campo - corrija.
4. Leia a lista de diferenças: cada item mostra o tipo (adicionado/removido/alterado), o caminho e os valores.

Tudo roda no navegador - respostas de API com tokens ou dados de clientes não são enviadas para servidor.

## Casos de uso

- Revisar uma resposta de API antes e depois de um deploy.
- Conferir o que mudou em um arquivo de configuração.
- Validar se uma migração preservou os campos.
- Depurar webhooks e payloads.
- Comparar dois ambientes (`staging` x `production`) sem expor segredos.

## Dicas

- Formate os dois lados antes de comparar (o formatador do SLIT.IO faz isso).
- Ignore intencionalmente campos voláteis (timestamp, requestId) mentalmente - ou remova-os antes.
- Em documentos enormes, compare por seções (um objeto raiz por vez).
- Se o diff estiver vazio, os documentos são iguais - mesmo que o texto não seja idêntico.

## Perguntas frequentes

### O diff mostra o JSON inteiro?
Não - mostra só os caminhos que mudaram, o que é muito mais legível.

### Funciona com arrays grandes?
Funciona: cada posição vira um caminho numerado, então mudanças de tamanho aparecem como removidos/adicionados.

### Chaves com caracteres especiais (pontos) quebram o caminho?
O caminho é só um rótulo legível; o valor mostrado ao lado resolve a ambiguidade.

## Conclusão

Comparar JSON é uma tarefa diária de quem integra sistemas. Use o [Comparador de JSON](../../ferramentas/comparador-json/) para ver apenas o que mudou, de forma segura e local.
