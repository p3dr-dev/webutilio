---
lang: pt
title: "Markdown: Guia de Sintaxe e Como Pré-visualizar Online"
description: "Aprenda Markdown do básico ao GitHub Flavored: títulos, listas, links, tabelas, código e os erros que quebram a formatação. Inclui como pré-visualizar no navegador."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["markdown", "sintaxe", "documentação", "desenvolvedor"]
---

## O que é Markdown?

Markdown é uma linguagem de marcação leve criada para escrever texto legível **e** formatável. Você escreve símbolos simples e o resultado vira HTML: títulos, negrito, listas, links, código.

É o padrão de fato em READMEs, issues, wikis, notas (Obsidian, Notion), documentação de API (MkDocs, Docusaurus), mensagens (Slack, Discord) e blogs gerados por arquivos `.md`.

## Sintaxe essencial

### Títulos

```
# Título 1
## Título 2
### Título 3
```

Precisa de um espaço depois do `#`. `#Título` não funciona.

### Ênfase

```
**negrito**
*itálico*
~~riscado~~
```

### Listas

```
- item
- item
  - subitem

1. primeiro
2. segundo
```

### Links e imagens

```
[texto do link](https://exemplo.com)
![alt da imagem](caminho.png)
```

### Código

Use crases para código inline: `const x = 1`. Para blocos, três crases:

````
const soma = (a, b) => a + b;
```

### Citação

```
> texto citado
```

### Tabela (GFM)

```
| Coluna | Valor |
|--------|-------|
| A      | 1     |
| B      | 2     |
```

## Markdown padrão x GitHub Flavored (GFM)

O Markdown original não tinha tabelas nem riscado. O GFM (usado por GitHub, GitLab e muitos editores) adiciona:

- tabelas
- `~~riscado~~`
- listas de tarefas: `- [x] feito`
- autolinks de URL
- código com destaque por linguagem

## Erros comuns

- **Sem espaço depois do `#`**: o título não é reconhecido.
- **Linha em branco antes de lista**: listas coladas em parágrafos podem virar texto.
- **Lista com indentação inconsistente**: subitens exigem 2 ou 4 espaços, dependendo do renderizador.
- **Esquecer linha em branco entre blocos**: dois parágrafos viram um.
- **HTML cru misturado**: muitos renderizadores sanitizam e removem tags.
- **Tabela sem a linha de separação** (`|---|---|`): ela não vira tabela.

## Pré-visualizar antes de publicar

1. Abra o [Preview Markdown](../../ferramentas/preview-markdown/).
2. Cole ou digite o Markdown.
3. Veja o HTML renderizado lado a lado.

Tudo é processado no seu navegador: rascunhos de README, notas internas e documentação não saem do seu computador.

## Markdown no dia a dia

- README de projeto
- Pull request e issues
- Notas pessoais
- Documentação técnica
- Posts de blog gerados por arquivos `.md`

## Perguntas frequentes

### Preciso instalar algo?
Não. Editores online e o preview do SLIT.IO rodam no navegador.

### Markdown aceita HTML?
Muitos renderizadores aceitam HTML parcial, mas por segurança redes e empresas costumam bloquear.

### Qual a diferença de `.md` e `.mdx`?
`.mdx` permite componentes JSX dentro do Markdown.

## Conclusão

Markdown é simples, mas alguns detalhes de espaçamento mudam tudo. Use o [Preview Markdown](../../ferramentas/preview-markdown/) para conferir o resultado antes de publicar.
