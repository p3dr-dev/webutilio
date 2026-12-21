---
lang: en
title: "Unit Conversion: Exact Factors, Temperature and the GB vs GiB Confusion"
description: "Why a mile is 1609.344 m, how to convert temperature without missing the offset, and when 1 GB is not 1024 MB - with SLIT.IO's local converter."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["converter", "units", "measurement", "utility"]
---

## Exact factors, not approximations

Many units have an exact definition by international agreement - the value is not rounded:

| Conversion | Exact factor |
|------------|---------------|
| 1 inch | 2.54 cm |
| 1 foot | 0.3048 m |
| 1 mile | 1609.344 m |
| 1 pound | 0.45359237 kg |
| 1 nautical mile | 1852 m |

Approximate factors compound error: converting 100 miles with 1.6 instead of 1.609344 is already 0.9 km off. The [Unit Converter](../../tools/unit-converter/) uses the exact factors and only rounds for display.

## Temperature is different

Length and mass are proportional: multiply and done. Temperature is not:

- `°F = °C × 9/5 + 32`
- `K = °C + 273.15`

The `+ 32` is an offset. That is why 20 °C is not "twice as warm" as 10 °C, and a simple rule of three gives wrong answers.

## GB vs GiB: which one is right?

- **Decimal (SI)**: 1 KB = 1000 B, 1 GB = 1000 MB. Used by drive manufacturers and networking.
- **Binary**: 1 KiB = 1024 B, 1 GiB = 1024 MiB. Used by Windows (which displays "GB" for what is GiB) and some systems.

That is why a "16 GB USB drive" shows up as ~14.9 GiB in Windows: same number, different unit. The converter offers both scales so you can compare.

## Other useful categories

Area (m², hectares, acres), volume (liters, gallons, cups), speed (km/h, mph, knots), time and digital storage.

Open the [Unit Converter](../../tools/unit-converter/) - the math runs in your browser, nothing is sent to servers.
