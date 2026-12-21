---
lang: en
title: "Compound Interest: Formula, Example and How to Simulate It in Your Browser"
description: "Understand the compound interest formula (with and without contributions), convert annual to monthly rates, see a numeric example and the most common simulation mistakes."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["compound interest", "investment", "finance", "math"]
---

## What is compound interest?

Compound interest is interest earning interest. Instead of always computing over the initial amount, each period computes over the **accumulated balance** - that is why growth is exponential, not linear.

Einstein (apocryphally) called it "the eighth wonder of the world". The math, however, is simple.

## The formula

Without contributions:

```
M = C × (1 + i)^n
```

- **M**: final amount
- **C**: initial capital
- **i**: rate per period (decimal: 1% = 0.01)
- **n**: number of periods

With a fixed monthly contribution (at the end of each month):

```
M = C × (1 + i)^n + A × [((1 + i)^n - 1) / i]
```

Where **A** is the contribution.

## Numeric example

$1,000 initial, 1% per month, for 24 months:

- No contribution: M = 1000 × 1.01^24 ≈ **$1,269.73**
- With a $200/month contribution: M ≈ 1,269.73 + 200 × [(1.01^24 − 1)/0.01] ≈ **$6,678.05**
- Total invested: 1,000 + 24 × 200 = **$5,800**
- Interest earned: **$878.05**

Notice the interest grows faster near the end - the snowball effect.

## Annual vs monthly rate (the classic mistake)

Never divide the annual rate by 12 to get the monthly equivalent. The correct conversion:

```
i_monthly = (1 + i_annual)^(1/12) - 1
```

Example: 12% a year → (1.12)^(1/12) − 1 ≈ **0.949% a month** (not 1%).

Dividing by 12 overestimates the result. The [Compound Interest Calculator](../../tools/compound-interest-calculator/) uses a monthly rate - convert first.

## Nominal interest is not real return

With 5% annual inflation, 12% nominal return becomes ~6.7% real:

```
real = (1 + nominal) / (1 + inflation) - 1
```

Also subtract taxes and fees before comparing investments.

## Common simulation mistakes

- **Rate in the wrong unit**: monthly in an annual formula (or vice versa).
- **Contribution at the start vs end of the month**: it changes the result (start-of-month earns one extra month).
- **Ignoring taxes and fees**.
- **Confusing percentage with percentage points**: from 1% to 1.5% is +0.5 percentage points, not +0.5%.
- **Assuming fixed returns**: investments vary; a simulation is a scenario, not a promise.

## Step by step

1. Open the [Compound Interest Calculator](../../tools/compound-interest-calculator/).
2. Enter the initial amount and monthly contribution.
3. Type the monthly rate (%) and the term in months.
4. Compare final balance, total invested and interest earned in the year-by-year table.

Everything is computed in your browser.

## Bottom line

Compound interest is the strongest argument for starting early and leaving the money alone. Use the [Compound Interest Calculator](../../tools/compound-interest-calculator/) to test scenarios - and remember past returns do not guarantee future ones.
