---
lang: en
title: "Unix Timestamp: What It Is and How to Convert It (Seconds, Milliseconds and Dates)"
description: "Understand the Unix epoch, seconds vs milliseconds, UTC vs local time, ISO 8601, the 2038 bug and how to debug timestamps from APIs."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["timestamp", "unix", "date", "developer"]
---

## What is a Unix timestamp?

A Unix timestamp (epoch) is the number of seconds since **January 1, 1970, 00:00:00 UTC** - an arbitrary choice that became the standard across operating systems, databases and APIs.

```
1766352000  →  2026-12-21T00:00:00Z
```

It is a simple, sortable number, independent of time zone and easy to store. That is why it shows up in `created_at`, logs, JWT (`exp`, `iat`), cookies and databases.

## Seconds vs milliseconds (mistake #1)

| Language/environment | Default unit |
|---|---|
| Unix, Python (`time.time()`), PHP, JWT | seconds |
| JavaScript (`Date.now()`) | **milliseconds** |

Passing milliseconds where the API expects seconds yields a date around the year ~55,000. Divide by 1000 (and round) when crossing ecosystems.

## UTC vs local time

A timestamp is always UTC - it has no time zone. The zone only appears when you **format** it for humans. `1766352000` is the same instant worldwide; the displayed date changes with the zone (Brazil UTC-3, Germany UTC+1, etc.).

Best practices:
- **Store** in UTC (timestamp or ISO 8601 with `Z`).
- **Display** converted to the user's zone.
- **Never** mix a "local" time with the server's.

## ISO 8601: the format for humans and machines

`2026-12-21T00:00:00Z` is readable, sortable as a string and unambiguous (the `Z` means UTC). It is the preferred format in APIs and logs; `2026-12-21T00:00:00-03:00` means UTC-3.

## Step by step

1. Open the [Timestamp Converter](../../tools/timestamp-converter/).
2. Paste the timestamp (seconds or milliseconds) or a date.
3. See the conversion both ways, with local time and UTC.

Everything is computed in your browser.

## Common debugging mistakes

- **Wrong unit** (s × ms): the most frequent.
- **Server time zone**: a `new Date("2026-12-21")` parsed as local can become the previous day in UTC.
- **Daylight saving**: the offset changes with the date; never subtract (-3h) by hand, use a time-zone library (IANA).
- **Year 2038**: systems storing seconds in signed 32-bit integers overflow on 2038-01-19. Modern databases and APIs already use 64 bits.
- **Rounding**: truncated seconds can make an `exp` look expired early.

## Bottom line

Timestamps are simple until someone swaps seconds for milliseconds. Use the [Timestamp Converter](../../tools/timestamp-converter/) to check both sides and standardize on UTC for storage.
