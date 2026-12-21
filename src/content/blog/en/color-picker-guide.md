---
lang: en
title: "HEX, RGB and HSL Colors: How to Convert and Pick Palettes"
description: "Understand the color models used in CSS and design, how to convert HEX to RGB and HSL, when to use each, accessible contrast and tips for consistent palettes."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["color", "design", "css", "accessibility"]
---

## Why are there several color formats?

A screen color is a mix of red, green and blue light (RGB). Formats are just different ways to write the same mix:

- **HEX** (`#8B5CF6`): compact, the default in CSS and design tools.
- **RGB** (`rgb(139, 92, 246)`): direct, handy when you work with channels.
- **HSL** (`hsl(258, 90%, 66%)`): hue, saturation and lightness - the most intuitive for adjusting a color.
- **OKLCH** (`oklch(0.66 0.18 290)`): modern, perceptually uniform; increasingly used in modern design systems.

## HEX vs RGB: conversion

HEX is RGB in hexadecimal, two digits per channel:

```
#8B5CF6  ->  R: 8B (139)  G: 5C (92)  B: F6 (246)
```

`#FFF` is short for `#FFFFFF` (each digit is doubled). The optional extra channel is alpha: `#8B5CF680` is 50% opacity.

## When to use HSL

HSL separates what the eye understands: `hsl(258, 90%, 66%)` is "purple, very saturated, light". Adjusting lightness to generate hover, disabled or lighter versions of the same color becomes trivial:

- Base: `hsl(258, 90%, 66%)`
- Hover: `hsl(258, 90%, 58%)` (darker)
- Soft background: `hsl(258, 90%, 96%)`

To generate scales from a brand color, this is the fastest path.

## Contrast and accessibility

A pretty color is not a legible one. WCAG defines minimum contrast between text and background:

- **4.5:1** for normal text (AA)
- **3:1** for large text and UI components
- **7:1** for AAA

Practical example: white text on light yellow fails badly. Before publishing, compute the contrast (many checkers exist online) and keep color blindness in mind - never use color as the only state indicator (error/success also need an icon or text).

## Step by step with the picker

1. Open the [Color Picker](../../tools/color-picker/).
2. Pick a color visually or type a HEX/RGB/HSL value.
3. Copy the value in the format your CSS uses.

Processing is local - nothing leaves the browser.

## Tips for consistent palettes

- Pick **1 primary color**, 1 dominant neutral and 1 accent.
- Generate variations in HSL (same hue, different lightness).
- Check contrast before falling in love with the combination.
- Reuse tokens (`--color-primary`, `--color-muted`) instead of scattering HEX through the code.
- Test light and dark mode - the same color reads differently on dark backgrounds.
- Avoid more than 3 competing "loud" colors.

## Common mistakes

- Using pure gray for text on a colored background (looks "dirty").
- Choosing a color by name ("blue") instead of the exact value.
- Ignoring hover/focus states.
- Using low opacity for text (contrast drops).
- Not documenting the palette.

## Bottom line

HEX, RGB and HSL describe the same color - choose the format by task: HEX to write, HSL to adjust, RGB when you need channels. Use the [Color Picker](../../tools/color-picker/) to convert and check values in the browser.
