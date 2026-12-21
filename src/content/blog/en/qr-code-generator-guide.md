---
lang: en
title: "Free QR Code Generator: How to Create, Test and Use One (2026 Guide)"
description: "Create QR codes for links, Wi-Fi, business cards and text right in your browser. Understand size, error correction and how to test before printing."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["qr code", "qr generator", "marketing", "browser", "wifi"]
---

## What does a QR code carry?

A QR code is just a visual way to store text. The reader decodes the pixels and returns exactly what was encoded: a URL, a phone number, a text, a Wi-Fi configuration. There is no "magic QR code" — the destination is always the embedded content.

So generating a QR code is trivial; what matters is **what you put inside it**.

## Step by step

1. Open the [QR Code Generator](../../tools/qr-generator/).
2. Paste the text or URL.
3. Adjust size and error-correction level if needed.
4. Download the image (PNG/SVG) and test it with your phone before printing.

Everything is generated in your browser: the link never touches a server.

## What to put in each kind of QR code

- **Links:** use the final URL, including `https://`, and shorten it if it is very long. The more text, the denser (and harder to read) the code.
- **Pix (Brazil):** the Pix QR is a specific EMV payload with a CRC16 checksum - the SLIT.IO generator builds the correct BR Code in the Pix tab.
- **Wi-Fi:** the format is `WIFI:T:WPA;S:networkName;P:password;;` — handy for guests. The generator builds that payload for you (Wi-Fi tab).
- **Business card:** `BEGIN:VCARD ... END:VCARD` with name, phone and email.
- **Text:** great for quick notes and slides.

## Size and error correction

QR codes have built-in redundancy (levels L, M, Q, H). The higher the correction, the more readable the code stays with dirt, scratches or bad printing — at the cost of density.

Rules of thumb:
- **Screen/digital card:** level M is enough.
- **Printed paper, stickers, products:** use Q or H.
- **Minimum size:** about 2×2 cm for scanning at ~30 cm; scale up for posters.

**Contrast matters:** dark background on light simply does not scan. Always dark-on-light, with a white margin around the code.

## Test before sharing

Scan the code with two different phones and check the destination. A QR code pointing to a broken link is worse than no QR code.

## Bottom line

Creating QR codes is free and local. Use the [QR Code Generator](../../tools/qr-generator/), test before printing, and remember: the embedded content defines the result.
