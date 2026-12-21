---
lang: en
title: "JWT Decoder: What a JSON Web Token Is and How to Inspect It Safely"
description: "Understand the header.payload.signature structure of a JWT, the difference between decoding and verifying, common bugs (expired token, alg none) and how to debug without leaking data."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["jwt", "json web token", "authentication", "security", "developer"]
---

## What is a JWT?

A JSON Web Token (JWT) is a compact format for carrying signed information between parties. You find them almost everywhere: `Authorization: Bearer` headers, session cookies, confirmation links, OAuth integrations.

A JWT has three dot-separated parts:

```
header.payload.signature
```

- **header** – algorithm and type: `{"alg":"HS256","typ":"JWT"}`
- **payload** – the claims: `{"sub":"123","exp":1766352000,"role":"admin"}`
- **signature** – cryptographic signature over the first two parts

Each part is Base64URL, not encryption. **Anyone holding the token can read the payload.** JWT provides integrity, not secrecy.

## Decoding vs verifying

This is the most important distinction:

- **Decoding**: converting Base64URL back to JSON. Anyone can do it.
- **Verifying**: checking that the signature is valid with the right key and that claims (`exp`, `iss`, `aud`) are within expectations. That requires the secret/public key, which must never live on the client.

A decoder shows content; it does not authenticate anyone. Never make an authorization decision just because a decoded payload says `"role":"admin"` — without signature verification, anyone can edit the payload.

## Step by step

1. Open the [JWT Decoder](../../tools/jwt-decoder/).
2. Paste the token.
3. Inspect header, formatted payload and converted dates (`exp`, `iat`, `nbf`).

Processing is local: no token leaves your browser. Still, treat production tokens like passwords: prefer test tokens while debugging.

## Common bugs while debugging

### Expired token

`exp` is a Unix timestamp in seconds. If it is in the past, the server should reject it. Compare with `Date.now() / 1000`.

### Clock skew

Server and client with different clocks reject "valid" tokens. Many libraries accept a few seconds of tolerance.

### Header uses another alg

If the token was signed with `RS256` and the server verifies as `HS256` (or accepts `none`), that is a serious vulnerability. Always pin the expected algorithm on the server.

### Weird characters in the payload

Base64URL is not standard Base64: `-` and `_` instead of `+` and `/`, and no `=` padding. Correct decoders handle that.

### Truncated token

Pasting a truncated JWT (common in logs) causes a parse error. Check that all three parts are complete.

## Best practices

- Do not put sensitive data in the payload (it is readable).
- Use short `exp` and refresh tokens.
- Always verify `alg`, `iss` and `aud` on the server.
- Store tokens in `HttpOnly` cookies when possible, not `localStorage`.

## Bottom line

JWTs are easy to read and must be handled carefully. Use the [JWT Decoder](../../tools/jwt-decoder/) to inspect tokens locally, and remember: decoding is not verifying.
