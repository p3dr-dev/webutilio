---
lang: en
title: "Percentages: How to Calculate by Hand, Discounts and the Increase-Then-Decrease Trap"
description: "The four percentage formulas that solve almost everything, why +10% then -10% does not return to the original value, and the difference between percentage points and percent."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["percentage", "math", "calculator", "finance"]
---

## The four formulas that solve almost everything

| Question | Formula | Example |
|----------|---------|---------|
| What is X% of Y? | `(X / 100) × Y` | 20% of 150 = 30 |
| X is what percent of Y? | `(X / Y) × 100` | 30 of 150 = 20% |
| Change from A to B | `((B - A) / A) × 100` | 150 → 180 = +20% |
| Apply X% to Y | `Y × (1 + X/100)` | 200 + 10% = 220 |

A discount is the last formula with a negative X: `200 × (1 - 0.15) = 170`.

## The trap: +10% then −10%

A $100 product rises 10% → $110. Then drops 10% → $99, not $100.

Each percentage applies to a different base. Multiplicatively: `1.10 × 0.90 = 0.99`. That is why successive discounts never add up: 10% + 10% off = `0.9 × 0.9 = 0.81`, i.e. 19% total - not 20%.

## Percentage points vs percent

An interest rate goes from 2% to 3%:

- It rose **1 percentage point** (2 → 3).
- It rose **50%** in relative terms `((3-2)/2)×100`.

Both statements are true and mean different things. In news and contracts, check which metric is being used.

## Percentages in daily life

- **Tip**: 10% = value ÷ 10.
- **Discount**: multiply by `(1 - discount/100)`.
- **Raise**: multiply by `(1 + raise/100)`.
- **Compound interest**: apply the formula repeatedly (or `(1+i)^n`).

## Do the math in your browser

The [Percentage Calculator](../../tools/percentage-calculator/) runs all four calculations live, accepts decimal commas - and nothing is sent to servers.
