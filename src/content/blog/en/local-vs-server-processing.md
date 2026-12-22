---
lang: en
title: "Are Your Files Uploaded? How to Tell if an Online Tool Processes Locally"
description: "A practical checklist to find out whether a site processes your files in the browser or on a server: network tab, offline test, size limits, policies and red flags."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["privacy", "tools", "security", "local processing"]
---

## Why does it matter?

When you send a PDF, a photo of an ID or a JSON with customer data to an online tool, two very different things may happen:

- **Local processing**: the file is read and transformed in your own tab; nothing travels over the internet.
- **Server processing**: the file is uploaded, processed on another machine and sent back - and may be stored, logged or used for training.

The interface looks identical. The difference is in the background, and it is your responsibility (or your company's) to know.

## Method 1: open the developer tools

1. Open the tool and press **F12** (or Ctrl+Shift+I).
2. Go to the **Network** tab and clear it.
3. Use the tool with a small file.
4. Look for requests with a large body (POST/PUT) to the site's domain or elsewhere.

If no request carries your file's content, it stayed local. Astro and static pages also make JS/CSS requests - what matters is the **body containing your file**.

## Method 2: test offline

Load the page, enable airplane mode/disconnect the internet and try to use the tool.

- **Still works** → local processing (or it was cached).
- **Fails immediately** → it probably depends on the server.

## Method 3: check the limits and the policy

- Tools with small MB limits and "please log in" usually process on the server.
- Does the privacy policy mention "temporary storage" or "retention for X days"? That hints the file was uploaded.
- Open-source sites let you check the code - the best signal possible.

## Method 4: speed and size

Processing 500 MB in your browser is limited by your memory and CPU. If the same huge file "processes in 2 seconds" on a slow connection, something happened outside your computer.

## Red flags

- Upload progress bar proportional to the file size
- "Your file will be deleted in 24h" (if it was uploaded, it exists on a server)
- The tool requires an account for large files
- No mention of browser processing
- Does it fail with the internet off? Then it was a server

## What SLIT.IO does

Every SLIT.IO tool runs with JavaScript and WebAssembly in your browser (Canvas, Web Crypto, FFmpeg.wasm, ONNX). You can go offline after the first load - it is a PWA. There is no file upload for processing.

## FAQ

### Is local processing always safer?
It removes the risk of the file leaking from a server, but it does not protect against malicious browser extensions. Keep your browser and extensions under control.

### How do I know a site saved my file?
From the privacy policy, the network behavior and the absence of an upload. Without an upload, there is nothing to save on a server.

### Can local tools be slower?
For huge files, yes - your computer is the limit. In exchange, nothing leaves your device.

## Bottom line

Before sending sensitive documents, spend 30 seconds: network, offline, policy. If the tool is local, your files stay with you. Start with the [SLIT.IO tools](../../tools/), all local.
