---
lang: pt
title: "Tabela Markdown: Como Criar (e Converter CSV) Sem Quebrar o Layout"
description: "Entenda a sintaxe de tabela do GitHub Flavored Markdown, o alinhamento por colunas, os erros que quebram a tabela e como converter CSV/TSV em tabela em segundos."
pubDate: 2026-12-22
author: "SLIT.IO"
tags: ["markdown", "tabela", "csv", "documentação", "desenvolvedor"]
---

## Tabela em Markdown: o básico

O Markdown original não tinha tabelas - elas vieram com o **GitHub Flavored Markdown (GFM)** e hoje funcionam em README, issues, wikis, Notion, Obsidian e a maioria dos editores.

```md
| Nome | Idade |
| --- | --- |
| Ana | 30 |
| Bruno | 25 |
```

Regras essenciais:

- A **segunda linha** é obrigatória e define as colunas (`---`).
- Pipes delimitam as células; a linha de cabeçalho é a primeira.
- Não precisa alinhar os pipes visualmente - só ajuda a ler o código.

## Alinhamento por coluna

```md
| Esquerda | Centro | Direita |
| :-- | :-: | --: |
| a | b | c |
```

Dois pontos no início alinham à esquerda, no fim à direita, nos dois lados ao centro.

## Os erros que quebram a tabela

### Pipe dentro do texto

Uma célula com `|` cria uma coluna falsa. Escape com barra invertida: \`a\\|b\`.

### Número de colunas inconsistente

Linhas com mais ou menos células que o cabeçalho quebram a renderização em muitos editores. Complete com vazios.

### Linha sem o separador

Se a segunda linha não tiver `---`, o Markdown não reconhece a tabela.

### Linha em branco no meio

Ela encerra a tabela - o restante vira parágrafo.

### Quebra de linha dentro da célula

Não existe: transforme em espaço ou use `<br>` (HTML).

## Convertendo CSV em tabela

1. Abra o [Gerador de Tabela Markdown](../../ferramentas/gerador-tabela-markdown/).
2. Cole o CSV (ou TSV, ou texto separado por `;`).
3. Escolha o delimitador e o alinhamento.
4. Copie a tabela gerada.

A ferramenta normaliza colunas diferentes, escapa pipes e aceita dados com acento - tudo no navegador.

## Quando NÃO usar tabela Markdown

- Conteúdo com muitas colunas: fica ilegível no celular.
- Células longas com listas ou código.
- Dados que precisam de ordenação/filtro: use HTML ou planilha.

## Passo a passo manual

1. Cole o CSV em um editor.
2. Substitua o delimitador por ` | `.
3. Envolva cada linha com `|` no início e no fim.
4. Insira `| --- | --- |` após o cabeçalho.

Funciona para tabelas pequenas - para grandes, a ferramenta evita erros de escape.

## Perguntas frequentes

### Funciona no GitHub e GitLab?
Sim, ambos suportam GFM.

### Posso usar HTML dentro da célula?
Sim: `<br>`, `<b>`, `<code>` funcionam em muitos renderizadores.

### A tabela precisa de espaços ao redor dos pipes?
Não é obrigatório, mas melhora muito a leitura do código.

## Conclusão

Tabela Markdown é ótima para dados curtos e alinhados - desde que os pipes sejam escapados e as colunas consistentes. Use o [Gerador de Tabela Markdown](../../ferramentas/gerador-tabela-markdown/) para converter CSV sem dor.
