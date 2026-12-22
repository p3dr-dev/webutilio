---
lang: en
title: "Glossary: File Formats and Terms You See in the Tools"
description: "From PNG to PBKDF2: a glossary of the formats, protocols and security terms you find in SLIT.IO - with links to the right tool for each one."
pubDate: 2026-12-22
author: "SLIT.IO"
tags: ["glossary", "formats", "security", "web", "reference"]
---

## Images

### JPG/JPEG
Photo format with **lossy** compression. Universal, no transparency. Great for photographs, bad for text and screenshots.

### PNG
**Lossless** compression and transparency. Ideal for logos, icons and text screenshots. Usually larger than JPG for photos.

### WebP
Modern format with transparency and animation, usually 25-35% smaller than JPG/PNG at equivalent quality. Convert it in the [File Converter](../../tools/file-converter/).

### AVIF
Even lighter than WebP in many cases, with HDR and transparency. Slightly less compatible.

### SVG
**Vector** image described in XML: scales infinitely without losing sharpness. For logos and icons; useless for photos.

### HEIC
Default iPhone format. Needs converting to JPG/PNG on many systems.

### EXIF
Metadata embedded in photos: camera, date, **GPS** and more. Inspect it in the [EXIF Extractor](../../tools/exif-extractor/) and strip it before publishing.

### Transparency (alpha channel)
The ability of a pixel to be partially or fully transparent. Only formats like PNG and WebP support it; JPG does not.

## Files and compression

### ZIP
The most universal archive format: groups and compresses files. Create it in the [File Compressor](../../tools/file-compressor/) and open it in the [File Decompressor](../../tools/file-decompressor/).

### TAR
Groups files **without** compressing. Common in Linux backups, often combined (`.tar.gz`).

### GZ
gzip compression, strong for text and logs.

### 7z
High compression ratio, lower compatibility.

### Byte
8 bits. File size is measured in bytes (KB, MB, GB).

### Bit
The smallest unit of information (0 or 1). Internet speed is in **bits** per second: 20 Mbps ≈ 2.5 MB/s.

## Text and data

### JSON
Structured data format of keys and values. Format and validate it in the [JSON Formatter](../../tools/json-formatter/).

### CSV
A plain-text table, values separated by commas (or semicolons). Great for spreadsheets and imports.

### Markdown
Lightweight markup used in READMEs and blogs. Preview it in the [Markdown Preview](../../tools/markdown-preview/).

### Base64
Encoding of bytes into text (not encryption!). Useful in JSON, data URLs and JWT. Use the [Base64](../../tools/base64/) tool.

### JWT
JSON Web Token: a signed token in three parts (header.payload.signature). Decode it in the [JWT Decoder](../../tools/jwt-decoder/) - decoding is not verifying.

### Hash
A data "fingerprint" (SHA-256, MD5...), used for integrity. Generate it in the [Hash Generator](../../tools/hash-generator/).

### Regex
Regular expression: a pattern to search/validate text. Test it in the [Regex Tester](../../tools/regex-tester/).

### UTF-8
Text encoding that represents accents and emoji. It is the web standard.

## Security

### Symmetric encryption
The same key encrypts and decrypts (e.g. AES). Fast, used for files.

### AES-256
A 256-bit symmetric cipher, one of the most used standards. Try it in the [File Encryptor](../../tools/file-encryptor/).

### AES-GCM
An operation mode that encrypts **and** detects tampering (authenticated).

### PBKDF2
A function that slowly turns a password into an encryption key, resisting brute force. It uses a **salt**.

### Salt
A random value per file/user that blocks precomputed tables and makes the same password produce different keys.

### IV
Initialization vector: a random value ensuring the same content encrypted twice does not produce the same output.

### Password hash
For passwords use **slow** functions (Argon2id, bcrypt, scrypt), never plain SHA-256.

## Web and PWA

### PWA
Progressive Web App: an installable site with an icon, its own window and offline use. Install SLIT.IO as an app on mobile or desktop.

### Service Worker
A background script that stores files so the site works offline.

### WebAssembly (WASM)
A binary executed in the browser at high speed, used by tools like FFmpeg.wasm.

### Canvas
The browser's drawing area used to crop, resize and convert images.

### Web Crypto API
The browser's native cryptography API, used by the Encryptor and the Hash Generator.

## Finance and measures

### Compound interest
Interest that earns interest on accumulated interest. Simulate it in the [Compound Interest Calculator](../../tools/compound-interest-calculator/).

### Price table
A fixed-installment loan system.

### SAC
Constant amortization system: decreasing installments and less total interest.

### BMI
Body mass index (weight/height²): screening, not diagnosis. Compute it in the [BMI Calculator](../../tools/bmi-calculator/).

### Bitrate
Amount of data per second in video/audio: the main driver of final size.

## Bottom line

Keeping this glossary handy helps decode any extension or term that shows up in the tools. Something missing? The [tools hub](../../tools/) has the rest.