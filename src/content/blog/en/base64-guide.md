---
lang: en
title: "Base64: What It Is, When to Use It (and When Not To)"
description: "Base64 is not encryption. Understand what Base64 encoding is, what it is really for (JSON, data URLs, attachments, JWT), common mistakes and how to encode/decode locally."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["base64", "encoding", "security", "developer"]
---

## What is Base64?

Base64 is an **encoding** that represents binary data using only 64 text-safe characters: `A-Z`, `a-z`, `0-9`, `+` and `/` (with `=` padding). It exists to carry bytes through systems that only accept text.

The content is not changed: decoding returns the exact original bytes. It is a format conversion, like writing a number in another base.

## Base64 is NOT encryption

This is the most common mistake: Base64 looks scrambled, but anyone decodes it in seconds. Never use Base64 to hide a password, token or sensitive data. If you need secrecy, use real encryption (AES-256, for example in the File Encryptor).

## What it is really for

- **JSON and APIs**: sending bytes (image, PDF, certificate) inside JSON text.
- **Data URLs**: `data:image/png;base64,...` embedded in HTML/CSS.
- **Email (MIME)**: attachments travel as Base64.
- **JWT**: header and payload are Base64URL (a variant with `-` and `_`, no padding).
- **Basic Auth**: `user:password` encoded - always behind HTTPS.
- **Inline SVG and certificates** (PEM): the `-----BEGIN CERTIFICATE-----` block is Base64 of DER.

## The cost: ~33% larger

Every 3 bytes become 4 characters, so text is about 33% bigger than the binary. For large files, prefer sending the binary directly (multipart) instead of Base64 inside JSON.

## Step by step

1. Open the [Base64 tool](../../tools/base64/).
2. Paste text or load a file.
3. Choose encode or decode.
4. Copy the result.

Everything runs locally: your data is not sent to any server.

## Common mistakes

- **Decoding text that is not Base64**: only 64 characters are valid; anything else errors.
- **Mixing variants**: Base64URL uses `-` and `_`; `=` padding may be missing.
- **Accented characters**: encode the UTF-8 bytes, not a legacy-encoded string.
- **Broken lines**: MIME wraps every 76 characters; strip line breaks before decoding.

## Bottom line

Base64 is for **transport**, not protection. Use the [Base64 tool](../../tools/base64/) to encode and decode locally, and remember: if the goal is security, Base64 does not solve it.
