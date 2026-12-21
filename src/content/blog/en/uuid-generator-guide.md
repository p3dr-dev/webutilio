---
lang: en
title: "UUID: What It Is, Versions (v4, v7) and When to Use It in Databases"
description: "Understand the UUID format, the difference between random v4 and time-ordered v7, collision risks, use as a primary key and why v1 can leak data."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["uuid", "database", "developer", "security"]
---

## What is a UUID?

A UUID (Universally Unique Identifier) is a 128-bit identifier written as 32 hexadecimal digits in five groups:

```
123e4567-e89b-12d3-a456-426614174000
```

The idea is to be unique without central coordination - two offline computers can generate IDs with no practical collision risk.

## The versions that matter

### UUID v4 (random)

122 random bits. The most common: no embedded meaning, great for public identifiers, API keys and resource IDs. Collisions are statistically irrelevant (like drawing the same grain of sand twice).

Generate it with `crypto.randomUUID()` in the browser or `uuid.uuid4()` in Python - never with `Math.random()`, which is not cryptographic.

### UUID v7 (time-ordered)

The first 48 bits are a millisecond timestamp, followed by randomness. That makes it **sortable**, which matters enormously in databases: inserts land at the end of the B-tree index instead of scattered around, avoiding fragmentation and performance loss.

If you need a UUID as a primary key, **v7 is usually the modern best choice**.

### UUID v1 (time + MAC)

Includes the machine's MAC address and a timestamp. Besides being predictable, it **can leak device information**. Avoid it for identifiers exposed to the public.

## UUID vs auto-increment

| | UUID | Auto-increment |
|---|---|---|
| Distributed uniqueness | yes | depends on the database |
| Size | 16 bytes (36 as text) | 4-8 bytes |
| Index performance | version-dependent | excellent |
| Security/enumeration | hard to guess | easy (1, 2, 3...) |
| Merging databases | trivial | painful |

For IDs exposed in URLs (to avoid enumeration), UUID v4/v7 is better. For huge internal tables, an integer or ULID may be more efficient.

## Step by step

1. Open the [UUID Generator](../../tools/uuid-generator/).
2. Choose how many IDs you need.
3. Copy the list.

Generation uses secure browser randomness and is local - nothing is sent anywhere.

## Common mistakes

- Using `Math.random()` instead of `crypto`.
- Truncating the UUID "to make it shorter" - every removed bit increases collision odds.
- Using v1 in a public URL.
- Using v4 as a primary key on a table with millions of inserts per day (prefer v7/ULID).

## Bottom line

UUID solves distributed uniqueness. Pick v4 for public IDs and v7 for primary keys. Generate them in the [UUID Generator](../../tools/uuid-generator/) with secure randomness.
