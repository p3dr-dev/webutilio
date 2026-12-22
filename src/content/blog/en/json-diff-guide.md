---
lang: en
title: "Compare JSON: How to Find the Difference Between Two Documents"
description: "Learn to compare JSON structurally: why key order does not matter, how arrays show up in the diff, the classic false positives and the workflow for reviewing API responses."
pubDate: 2026-12-22
author: "SLIT.IO"
tags: ["json", "diff", "api", "developer"]
---

## Why comparing JSON as text does not work

The same JSON can be written in several ways:

```json
{"a": 1, "b": 2}
{"b": 2, "a": 1}
```

They are the **same document** semantically, but a textual comparison (line diff) would mark everything as different. Formatting differences (spaces, indentation, breaks) add noise too.

Comparing structurally means walking the **paths** (keys and indexes) and comparing the value at each one.

## How the JSON diff works

1. Each document is flattened into path → value pairs (`user.address.city` = "SP").
2. Paths only in the original are **removed**.
3. Paths only in the new version are **added**.
4. Paths in both with a different value are **changed**.
5. Arrays use numeric indexes: `list.0`, `list.1`.

## Classic false positives

- **1 vs 1.0**: in JSON both are the number 1, but some text comparators show them as different.
- **null vs missing**: `{"a": null}` and `{}` are not equal - the field exists with a null value in one and does not exist in the other.
- **Array order**: [1, 2] and [2, 1] are different - arrays are ordered.
- **Duplicate keys**: JSON with two equal keys keeps only the last; validators may warn.
- **Types**: "1" (string) and 1 (number) are different.

## Step by step

1. Open the [JSON Diff](../../tools/json-diff/).
2. Paste the original document on the left and the new version on the right.
3. If there is a syntax error it appears below the field - fix it.
4. Read the difference list: each item shows the type (added/removed/changed), the path and the values.

Everything runs in your browser - API responses with tokens or customer data are not sent to a server.

## Use cases

- Reviewing an API response before and after a deploy.
- Checking what changed in a configuration file.
- Validating that a migration preserved fields.
- Debugging webhooks and payloads.
- Comparing two environments (`staging` vs `production`) without exposing secrets.

## Tips

- Format both sides before comparing (the SLIT.IO formatter does that).
- Mentally ignore volatile fields (timestamp, requestId) - or remove them beforehand.
- For huge documents, compare by sections (one root object at a time).
- If the diff is empty, the documents are equal - even if the text is not identical.

## FAQ

### Does the diff show the whole JSON?
No - it shows only the paths that changed, which is far more readable.

### Does it work with big arrays?
Yes: each position becomes a numbered path, so size changes appear as removed/added.

### Do keys with special characters (dots) break the path?
The path is just a readable label; the value shown next to it resolves ambiguity.

## Bottom line

Comparing JSON is a daily task for anyone integrating systems. Use the [JSON Diff](../../tools/json-diff/) to see only what changed, safely and locally.
