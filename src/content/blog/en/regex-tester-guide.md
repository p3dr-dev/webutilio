---
lang: en
title: "Regex Tester: How to Test Regular Expressions Without Breaking Anything"
description: "Learn to test regex online safely: flags, anchors, greediness, groups, backtracking traps (ReDoS) and a checklist before shipping the pattern to code."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["regex", "regular expression", "developer", "security"]
---

## What is regex?

A regular expression is a mini-language to describe patterns in text: validating email, extracting numbers from logs, renaming files, finding snippets in code. Nearly every language supports it natively.

The catch: regex is easy to write and hard to read. A tester lets you see the pattern working (or breaking) on real cases before it reaches production.

## Concepts that show up in every test

- **Flags**: `i` (ignore case), `g` (all matches), `m` (multiline), `s` (dot matches newline), `u` (unicode).
- **Anchors**: `^` start, `$` end. Without them, the pattern matches in the middle of the text.
- **Classes**: `[a-z]`, `\d`, `\w`, `\s`.
- **Quantifiers**: `*` (0+), `+` (1+), `?` (0 or 1), `{2,5}`.
- **Greedy vs lazy**: `.*` takes as much as possible; `.*?` takes as little as possible.
- **Groups**: `(...)` captures, `(?:...)` groups without capturing.

## Step by step

1. Open the [Regex Tester](../../tools/regex-tester/).
2. Type the pattern and the test text.
3. Toggle flags and see matches and captured groups.

Everything runs in your browser - handy when the tested text has real data you would not send to a server.

## Common mistakes

### Wrong escaping

In code, a regex is often a string: `"\\d+"` instead of `\d+`. That becomes `\\d+` and the pattern stops working. Test the final pattern, not the intermediate one.

### Forgetting anchors

`\d{3}` matches "abc123def". If you want exactly three digits, use `^\d{3}$`.

### Dot does not match newlines

Without the `s` flag, `.` stops at `\n`. In multiline texts that changes the result.

### Greediness

`<.*>` on `<b>a</b>` matches the whole string. Use `<.*?>` or a negated class `<[^>]+>`.

## Security: beware of ReDoS

Some patterns have exponential backtracking. `(a+)+$` on a long run of `a` can freeze the process - an attack known as ReDoS. On a server, that becomes denial of service.

Tips:
- Avoid nested groups with quantifiers.
- Prefer explicit classes over `.*`.
- Cap the input size before applying regex.
- In critical systems, use non-backtracking engines (RE2, Rust regex).

## Validating email with regex?

A simple regex covers most cases (`^[^@\s]+@[^@\s]+\.[^@\s]+$`), but the email RFC is absurdly complex. Validate the basic shape and confirm with a sent email - do not try to prove the impossible with regex.

## Checklist before shipping the pattern

1. Test valid, invalid and edge cases (empty string, unicode, very long).
2. Confirm flags in the real environment (JavaScript, Python, Go and PHP differ).
3. Use anchors.
4. Think about the worst possible input (ReDoS).
5. Leave an automated test case in your code.

## Bottom line

Test before trusting. The [Regex Tester](../../tools/regex-tester/) shows matches, groups and flags locally - and the checklist above avoids the bugs that only appear in production.
