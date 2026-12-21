---
lang: en
title: "Markdown: Syntax Guide and How to Preview It Online"
description: "Learn Markdown from basics to GitHub Flavored: headings, lists, links, tables, code and the mistakes that break formatting. Includes how to preview it in your browser."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["markdown", "syntax", "documentation", "developer"]
---

## What is Markdown?

Markdown is a lightweight markup language made for writing text that is readable **and** formattable. You write simple symbols and the result becomes HTML: headings, bold, lists, links, code.

It is the de facto standard in READMEs, issues, wikis, notes (Obsidian, Notion), API docs (MkDocs, Docusaurus), chat (Slack, Discord) and blogs generated from `.md` files.

## Essential syntax

### Headings

```
# Heading 1
## Heading 2
### Heading 3
```

You need a space after `#`. `#Heading` does not work.

### Emphasis

```
**bold**
*italic*
~~strikethrough~~
```

### Lists

```
- item
- item
  - subitem

1. first
2. second
```

### Links and images

```
[link text](https://example.com)
![image alt](path.png)
```

### Code

Backticks for inline code: `const x = 1`. For blocks, three backticks:

```
const sum = (a, b) => a + b;
```

### Quote

```
> quoted text
```

### Table (GFM)

```
| Column | Value |
|--------|-------|
| A      | 1     |
| B      | 2     |
```

## Standard Markdown vs GitHub Flavored (GFM)

Original Markdown had no tables or strikethrough. GFM (used by GitHub, GitLab and many editors) adds:

- tables
- `~~strikethrough~~`
- task lists: `- [x] done`
- URL autolinks
- language-highlighted code

## Common mistakes

- **No space after `#`**: the heading is not recognized.
- **Missing blank line before a list**: lists glued to paragraphs can become text.
- **Inconsistent list indentation**: subitems need 2 or 4 spaces depending on the renderer.
- **Forgetting a blank line between blocks**: two paragraphs become one.
- **Mixing raw HTML**: many renderers sanitize and drop tags.
- **Table without the separator row** (`|---|---|`): it stays text.

## Preview before publishing

1. Open the [Markdown Preview](../../tools/markdown-preview/).
2. Paste or type the Markdown.
3. See the rendered HTML side by side.

Everything is processed in your browser: README drafts, internal notes and documentation never leave your computer.

## Markdown day to day

- Project READMEs
- Pull requests and issues
- Personal notes
- Technical documentation
- Blog posts generated from `.md` files

## FAQ

### Do I need to install anything?
No. Online editors and the SLIT.IO preview run in the browser.

### Does Markdown accept HTML?
Many renderers accept partial HTML, but for safety networks and companies often block it.

### What is the difference between `.md` and `.mdx`?
`.mdx` allows JSX components inside Markdown.

## Bottom line

Markdown is simple, but a few spacing details change everything. Use the [Markdown Preview](../../tools/markdown-preview/) to check the result before publishing.
