---
lang: en
title: "How to Calculate Work Hours (and Hourly Pay) Without Mistakes"
description: "Learn to add hours and minutes, subtract breaks, handle night shifts and convert 8h30 into 8.5 decimal hours to compute the pay you are owed."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["work hours", "timesheet", "freelancer", "calculator"]
---

## The basics: hours are not decimal

The most common mistake is adding 8h30 + 8h45 and saying "16h75". There is no 75 minutes: 60 minutes become 1 hour.

```
8h30 + 8h45 = 17h15
```

The same applies to pay: 8h30 is **not** 8.30 hours - it is **8.5** hours (8 + 30/60). For payment, always convert.

## Manual step by step

1. Convert clock-in and clock-out to minutes since 00:00.
2. Subtract (if the end is earlier than the start, add 24h - night shift).
3. Subtract the break in minutes.
4. Convert to decimal hours: minutes ÷ 60.
5. Multiply by the hourly rate.

Example: 09:00 → 18:00, 60-minute break:

```
18:00 - 09:00 = 540 min
540 - 60 = 480 min
480 / 60 = 8 hours
8 h × $20 = $160
```

## Automate it

1. Open the [Work Hours Calculator](../../tools/work-hours-calculator/).
2. Enter start and end (HH:MM).
3. Type the break in minutes.
4. See the total, decimal hours and pay.

Everything runs in the browser - your times and salary go to no server.

## Night shift

Someone working 22:00 → 06:00 needs the rule "if end < start, it is the next day". The calculator does that automatically. Night premiums and reduced hours are specific labor rules - the calculator shows actual time, not the premium.

## Cautions

- **Break**: use the real one, not the "estimated" one.
- **Overtime**: compute separately and apply the multiplier (50%, 100%).
- **Rounding**: time systems often round to 5 or 10 min - check company policy.
- **Holidays and Sundays**: may have their own multiplier.
- **Freelancer**: keep a daily record; decimal hours avoid disputes at invoicing.

## FAQ

### How do I turn 7h45 into decimal?
45/60 = 0.75 → **7.75 h**.
### Does a shift past midnight work?
Yes, the calculator adds 24h when needed.
### Can I use it for a monthly salary?
Add the days worked and multiply by the hourly rate; for a fixed salary, use the contractual schedule.

## Bottom line

Adding hours requires converting minutes correctly and subtracting the break. Use the [Work Hours Calculator](../../tools/work-hours-calculator/) to avoid timesheet mistakes.
