---
lang: en
title: "Image Cropping: Ratios, Pixels and Why Do It in the Browser"
description: "How to crop photos precisely, when to lock an aspect ratio (1:1, 16:9), what happens to quality when exporting PNG, JPEG or WebP, and why local processing matters."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["image", "crop", "photo", "privacy"]
---

## Cropping is not resizing

- **Crop** picks part of the image and discards the rest - the remaining pixels are untouched.
- **Resize** resamples the whole image to new dimensions - it can blur detail.

If you want to frame a face, trim borders or isolate a detail, crop. If you want a smaller file keeping everything, use the [Image Resizer](../../tools/image-resizer/).

## When to lock an aspect ratio

Locked ratios avoid rework:

| Ratio | Common use |
|-------|------------|
| 1:1 | profile picture, Instagram, marketplaces |
| 4:3 / 3:2 | camera photos, slides |
| 16:9 | video covers, banners |
| 9:16 | stories, reels, TikTok |

With `Free`, you set width and height independently - handy for diagrams and screenshots.

## Quality: PNG, JPEG or WebP

- **PNG**: lossless, ideal for screenshots, logos and transparency. Bigger file.
- **JPEG**: smaller, but it re-encodes - use high quality (90%+) to avoid blur.
- **WebP**: smaller than JPEG at the same perceived quality; great for the web.

The crop itself loses nothing: the chosen area is copied at its original resolution. Loss only comes from re-encoding into lossy formats.

## Pixel coordinates

Serious tools show X, Y, width and height in the original image's pixels - not in screen pixels. That makes crops reproducible (e.g. `x=320, y=180, width=800, height=800`) and lets you reuse the same framing across projects.

## Why in the browser

Document photos, chat screenshots, medical scans: images you do not want to send to a random site's server. Canvas cropping happens on your machine.

Open the [Image Cropper](../../tools/image-cropper/) and try it.
