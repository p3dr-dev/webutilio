---
lang: en
title: "Markdown Table: How to Create One (and Convert CSV) Without Breaking the Layout"
description: "Understand the GitHub Flavored Markdown table syntax, per-column alignment, the mistakes that break a table and how to convert CSV/TSV into a table in seconds."
pubDate: 2026-12-22
author: "SLIT.IO"
tags: ["markdown", "table", "csv", "documentation", "developer"]
---

## Markdown tables: the basics

Original Markdown had no tables - they came with **GitHub Flavored Markdown (GFM)** and today work in READMEs, issues, wikis, Notion, Obsidian and most editors.

```md
| Name | Age |
| --- | --- |
| Ana | 30 |
| Bruno | 25 |
```

Essential rules:

- The **second line** is mandatory and defines the columns (`---`).
- Pipes delimit cells; the first row is the header.
- You do not need to align the pipes visually - it just makes the source easier to read.

## Per-column alignment

```md
| Left | Center | Right |
| :-- | :-: | --: |
| a | b | c |
```

A colon at the start aligns left, at the end right, on both sides center.

## The mistakes that break the table

### Pipe inside the text

A cell with `|` creates a fake column. Escape it with a backslash: \`a\\|b\`.

### Inconsistent column count

Rows with more or fewer cells than the header break rendering in many editors. Pad them with empty values.

### Missing separator line

If the second line has no `---`, Markdown does not recognize a table.

### Blank line in the middle

It ends the table - the rest becomes a paragraph.

### Line break inside a cell

It does not exist: turn it into a space or use `<br>` (HTML).

## Converting CSV into a table

1. Open the [Markdown Table Generator](../../tools/markdown-table-generator/).
2. Paste the CSV (or TSV, or `;`-separated text).
3. Choose the delimiter and alignment.
4. Copy the generated table.

The tool normalizes different column counts, escapes pipes and accepts accented data - all in your browser.

## When NOT to use a Markdown table

- Content with many columns: unreadable on mobile.
- Long cells with lists or code.
- Data that needs sorting/filtering: use HTML or a spreadsheet.

## Manual step by step

1. Paste the CSV into an editor.
2. Replace the delimiter with ` | `.
3. Wrap each line with `|` at the start and end.
4. Insert `| --- | --- |` after the header.

Works for small tables - for big ones, the tool avoids escaping mistakes.

## FAQ

### Does it work on GitHub and GitLab?
Yes, both support GFM.

### Can I use HTML inside a cell?
Yes: `<br>`, `<b>`, `<code>` work in many renderers.

### Do I need spaces around the pipes?
Not mandatory, but it greatly improves source readability.

## Bottom line

Markdown tables are great for short, aligned data - as long as pipes are escaped and columns are consistent. Use the [Markdown Table Generator](../../tools/markdown-table-generator/) to convert CSV painlessly.
