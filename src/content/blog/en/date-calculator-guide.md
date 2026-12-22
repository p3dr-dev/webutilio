---
lang: en
title: "Date Difference: How to Count Days, Weeks and Age (Without Timezone Bugs)"
description: "Understand how to count days between dates, the effect of leap years and 28-31-day months, the classic timezone bug and how to compute exact age safely."
pubDate: 2026-12-22
author: "SLIT.IO"
tags: ["dates", "date difference", "age", "calculator"]
---

## Counting days looks simple, but it is not

How many days are there between January 1 and January 31? 30. Between February 28, 2024 and March 1, 2024? 2 (2024 is a leap year). In 2023, the same interval would be 1 day.

The three villains of date math:

- **Months of different sizes** (28, 29, 30 or 31 days)
- **Leap years** (multiples of 4, except centuries not divisible by 400)
- **Timezone** and daylight saving time

## The classic timezone bug

In JavaScript, `new Date('2024-01-01')` is parsed as **UTC** (for ISO dates), but `new Date(2024, 0, 1)` is **local time**. Mixing the two, or using dates with time, can produce a full-day error.

For calendar date differences, the correct approach is to normalize to UTC midnight (which is what SLIT.IO does):

```js
const d = new Date(Date.UTC(year, month - 1, day));
Math.round((b - a) / 86_400_000); // days
```

## Total days vs "years, months and days"

- **Calendar days**: the total number (e.g. 8,844).
- **Breakdown**: "24 years, 2 months and 14 days" - more readable.

The breakdown needs care: adding months "on the calendar" has ambiguous cases (January 31 + 1 month = February 29 or 28?). The rule used: advance whole months (clamping to the last day of the month when the day does not exist) and count the rest in days.

## Exact age

For age, the same breakdown with today as the end gives years/months/days. The birth year alone is not enough - someone born in December can be one year younger until the exact date.

## Use cases

- Contract and warranty deadlines
- Days until an event or due date
- Exact age in forms and exams
- Project time between dates
- Difference between dates in a spreadsheet

## Step by step

1. Open the [Date Calculator](../../tools/date-calculator/).
2. Pick the start and end dates.
3. See the total in days, in weeks and the years/months/days breakdown.

Everything is computed in your browser, in UTC (no timezone bug).

## FAQ

### Does the order of the dates matter?
No - the result is always positive.

### How do I count business days?
The calculator shows the business days (Monday to Friday) between the dates. Holidays are not discounted - use the official calendar for that.

### Are leap years considered?
Yes, that is one reason the count has a February 29.

## Bottom line

Date differences require care with leap years, month sizes and timezones. Use the [Date Calculator](../../tools/date-calculator/) for the right number in seconds.
