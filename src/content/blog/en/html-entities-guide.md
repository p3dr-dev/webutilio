---
lang: en
title: "HTML Entities: When to Escape & < > and Why It Prevents XSS"
description: "Learn what HTML entities are, the difference between named and numeric ones, when to escape text, and how to decode safely - all in your browser."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["html", "security", "xss", "developer"]
---

## What are HTML entities?

In HTML, some characters have a meaning of their own. To display them as text you use an **entity**: a code that starts with `&` and ends with `;`.

| Character | Entity | Purpose |
|-----------|--------|---------|
| `&` | `&amp;` | start of an entity |
| `<` | `&lt;` | start of a tag |
| `>` | `&gt;` | end of a tag |
| `"` | `&quot;` | attributes |
| `'` | `&#39;` | attributes |

There are also named entities for accents and symbols (`&eacute;` = é, `&copy;` = ©) and numeric ones (`&#233;` = é, `&#x1F600;` = 😀).

## Why escape? The XSS case

Imagine a site builds:

```html
<p>Hello, {userName}</p>
```

If `userName` comes from a form without treatment and someone types `<script>stealCookies()</script>`, the browser runs the code. That is **cross-site scripting (XSS)**.

When escaped, the browser receives `&lt;script&gt;...` and shows the literal text instead of running it. The rule is simple: **always escape when untrusted content is inserted into HTML**.

## Where to escape

- Text between tags: `& < >`
- Quoted attribute values: add `" ' `
- Inside `<script>`, CSS or URL attributes: HTML entities are **not enough** - each context needs its own escape.

## Named or numeric?

- **Named** (`&amp;`) are readable, but the set varies.
- **Numeric** (`&#233;`) work for any Unicode character and need no table.

## How to decode safely

The [HTML entities tool](../../tools/html-entities/) escapes the five special characters, converts accents to numeric entities and decodes text back. Decoding uses an isolated text field - the browser resolves the entities as text without executing any markup.
