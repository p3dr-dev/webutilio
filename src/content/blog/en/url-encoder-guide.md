---
lang: en
title: "URL Encoding Explained: What Percent-Encoding Is and How to Use It Without Breaking Links"
description: "Understand when to use encodeURIComponent or encodeURI, why spaces become %20, and how to encode and decode URLs locally without sending data to servers."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["url", "encoding", "developer", "web"]
---

## What does encoding a URL mean?

URLs can only carry a limited set of ASCII characters. When an address contains a space, an accent, an emoji or reserved symbols (`?`, `&`, `=`, `#`), they must become a safe representation: **percent-encoding**, where each byte becomes `%` plus two hexadecimal digits.

- A space becomes `%20`
- `é` (UTF-8: `C3 A9`) becomes `%C3%A9`
- `&` becomes `%26`

Without it, `https://site.com/search?q=café & milk` breaks: the `&` starts a new parameter and the space ends the URL.

## encodeURIComponent vs encodeURI

This is the most common confusion:

- **encodeURIComponent** escapes everything, including `/ ? & = #`. Use it for a parameter **value**, a file name, a search term.
- **encodeURI** keeps the structural characters of the URL (`https://`, `/`, `?`, `&`, `=`). Use it for a **complete URL** whose structure is already in place.

Rule of thumb: if the string becomes part of a URL, use the component version; if the string already is the URL, use the full version.

## Common mistakes

1. **Encoding twice**: `%20` becomes `%2520` (the `%` becomes `%25`). If you received an already encoded value, decode it before encoding again.
2. **`+` is not a space in the URL**: `+` only means space in form data (`application/x-www-form-urlencoded`). In the URL itself, a space is `%20`.
3. **Encoding the whole URL with encodeURIComponent**: `https://` becomes `https%3A%2F%2F` and the link stops working.
4. **Mistaking encoding for security**: it is not. If the value goes into HTML, you need a different escape (see the [HTML entities tool](../../tools/html-entities/)).

## How to encode and decode locally

Open the [URL Encoder](../../tools/url-encoder/), paste the text, choose encode or decode and copy the result. Processing happens entirely in your browser - handy when the URL contains a token, an e-mail or an internal parameter.

## Summary

- Parameter value: `encodeURIComponent`
- Complete URL: `encodeURI`
- Got something encoded? Decode it exactly once.
