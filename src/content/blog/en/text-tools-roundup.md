---
lang: en
title: "Free Text Tools: Counter, JSON, Base64, Diff and More (Guide)"
description: "Which tool to use for each text task: count words, format JSON, encode Base64, compare texts, test regex, decode JWT and convert case - all in your browser."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["tools", "text", "developer", "privacy", "json"]
---

## Why so many text tools?

Text is the most common form of sensitive data: logs, tokens, contracts, emails, configuration. Text tools are small but used every day - and that is exactly why processing them locally matters: nothing leaves your browser on SLIT.IO.

## Which tool for each task

| Task | Tool |
|---|---|
| Validate CPF/CNPJ | [open](../../tools/cpf-cnpj-validator/) |
| Count words, characters and reading time | [Word Counter](../../tools/word-counter/) |
| Format/validate JSON | [JSON Formatter](../../tools/json-formatter/) |
| Encode/decode Base64 | [Base64](../../tools/base64/) |
| Compare two versions of a text | [Text Diff](../../tools/text-diff/) |
| Test regular expressions | [Regex Tester](../../tools/regex-tester/) |
| Inspect a JWT | [JWT Decoder](../../tools/jwt-decoder/) |
| Generate hashes (SHA-256, MD5...) | [Hash Generator](../../tools/hash-generator/) |
| Convert case and camelCase | [Case Converter](../../tools/case-converter/) |
| Convert a timestamp into a date | [Timestamp Converter](../../tools/timestamp-converter/) |
| Generate placeholder text | [Lorem Ipsum](../../tools/lorem-generator/) |
| Preview Markdown | [Markdown Preview](../../tools/markdown-preview/) |
| URL-encode | [URL Encoder](../../tools/url-encoder/) |
| HTML entities | [HTML Entities](../../tools/html-entities/) |
| Colors (HEX/RGB/HSL) | [Color Picker](../../tools/color-picker/) |

## Useful workflows

### Debugging a JWT

1. Decode the token in the [JWT Decoder](../../tools/jwt-decoder/).
2. Check `exp` (expired?), `iss` and `aud`.
3. Remember: decoding is not verifying the signature.

### Cleaning up API JSON

1. Format it in the [JSON Formatter](../../tools/json-formatter/).
2. If the error persists, compare it with the previous version in [Text Diff](../../tools/text-diff/).
3. Minify before sending it back.

### Writing to a limit

1. Draft in your editor of choice.
2. Paste into the [Word Counter](../../tools/word-counter/).
3. Tune title (60), meta description (155) and body.

### Investigating odd text

Suspicious Base64? Decode it. Broken accents? Try HTML entities. Invisible characters? Compare both texts in the diff.

## Privacy first

Access tokens, contracts and customer data should not pass through third-party servers. Because every SLIT.IO tool runs in JavaScript/WebAssembly in the browser, you can even go offline after opening the page (the site is a PWA).

## Tip: install it as an app

In your phone or desktop browser, use "Install app" / "Add to home screen" to open the tools like an app, with no store.

## FAQ

### Are they all free?
Yes, no signup.

### Are my texts uploaded?
No. Processing is local in the browser.

### Does it work offline?
After the first load, yes, for most tools.

## Bottom line

Keep the text kit handy: start at the [tools hub](../../tools/) and pick by task. Fewer tabs, less upload, less risk.
