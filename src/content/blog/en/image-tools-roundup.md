---
lang: en
title: "Free Image Tools in Your Browser: Resize, Crop, Compress and Remove Background"
description: "Which tool to use for each image task, the order to apply them (crop, resize, compress, convert) and why processing everything locally protects your photos."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["image", "tools", "privacy", "compress image", "image resizer"]
---

## The golden rule: order matters

To get an image ready, the right sequence is:

1. **Crop** the desired framing
2. **Resize** to display size
3. **Compress** to reduce weight
4. **Convert** to the final format (WebP/AVIF when compatibility allows)

Compressing before resizing wastes quality: you compress pixels you are about to discard. And converting before compressing may lock you into a format that compresses worse.

## Which tool for each task

| Task | Tool | Guide |
|---|---|---|
| Change ratio/framing | [Image Cropper](../../tools/image-cropper/) | [guide](../image-cropper-guide/) |
| Adjust width/height | [Image Resizer](../../tools/image-resizer/) | [guide](../image-resizer-guide/) |
| Reduce weight (image or video) | [Media Compressor](../../tools/media-compressor/) | [guide](../compress-media-in-browser/) |
| Make the background transparent | [Background Remover](../../tools/background-remover/) | [guide](../remove-image-background/) |
| Change format (PNG, JPG, WebP...) | [File Converter](../../tools/file-converter/) | [guide](../image-format-conversion/) |

All of them run in your browser: no image is sent to a server.

## Crop: framing comes first

Cropping removes excess and changes the ratio (1:1 for avatars, 16:9 for covers, 4:3 for old photos). It is the step that saves the most useless pixels - a good crop already makes the image lighter.

## Resize: display size

Rule of thumb: resize to 2× the size the image will be displayed at (retina) and never above the original resolution. Scaling down preserves quality; upscaling blurs.

## Compress: find the balance

Product images, profile photos and thumbnails accept high-quality lossy compression. Text screenshots need lossless. Compare visually at zoom before publishing.

## Remove background: when it makes sense

Product photos, avatars and documents look better with a transparent background. Hair, fur and backgrounds similar to the subject are the hard case - always review at zoom.

## Convert: the final format

- WebP for the web in general
- PNG when transparency and text sharpness matter
- JPG for maximum compatibility
- SVG only for vectors (not photos)

Convert **after** adjusting size and compression: the final file should be exactly what gets published.

## Privacy: why do everything locally

A document photo, a family picture, a chat screenshot: these are files that should not pass through unknown servers. Local processing in SLIT.IO keeps everything in your tab. After processing you can even go offline - the site is a PWA.

## Full workflow in 30 seconds

1. Open the image in the cropper and adjust framing.
2. Resize to the final size.
3. Compress and compare the result.
4. Convert to the destination format.
5. Download and inspect at zoom.

## FAQ

### Do I need an account?
No. All tools are free and require no signup.

### Are the images uploaded?
No - processing happens in your browser.

### Does it work on mobile?
Yes, in modern browsers; very large images depend on device memory.

## Bottom line

Use each tool for its step, in the right order: crop → resize → compress → convert. Start at the [tools hub](../../tools/).
