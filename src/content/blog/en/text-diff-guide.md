---
lang: en
title: "Compare Text Online: How to Use a Diff (and When It Saves You)"
description: "See what a diff does, how to read added and removed lines, the cases where comparing text avoids mistakes (contracts, configs, translations, code) and tips to avoid noise."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["diff", "compare text", "developer", "review"]
---

## What is a diff?

A diff is the result of comparing two versions of a text: what was added, removed or changed. It is the same idea as `git diff`, applied to any content - not just code.

The underlying technique is the longest common subsequence (LCS) problem: find the largest stretch that appears in both versions in the same order and mark the differences around it.

## Why compare texts?

- **Contracts**: confirm what changed between the sent and signed versions.
- **Configuration**: compare `.env` across environments (production vs staging) before a deploy.
- **Translations**: see what changed in the source since the last translation.
- **Code**: review a patch before applying it.
- **Documents**: detect silent changes in a policy or terms.

## Step by step

1. Open the [Text Diff](../../tools/text-diff/) tool.
2. Paste the original text on the left and the new version on the right.
3. Read the result: green lines are added, red removed, and changed sections appear side by side.

Comparison happens in your browser - important for contracts, internal documents and config keys that should not leave your computer.

## How to read the result

- `-` (or red): was in the old version and left.
- `+` (or green): entered the new version.
- Unmarked line: identical in both.
- A "changed" block may appear as one removed + one added line - same content with a small edit.

## Tips for useful diffs

- **Format before comparing**: JSON and XML compare far better indented (use the JSON Formatter in SLIT.IO).
- **Normalize spaces and line endings** when the only difference is formatting.
- **Compare smaller blocks**: a 10,000-line file produces an unreadable diff; split by section.
- **Ignore timestamp/version changes** to focus on what matters.
- **A diff is not a merge**: it shows differences, it does not resolve conflicts for you.

## Pitfalls

- Comparing texts with different encodings (UTF-8 vs Latin-1) creates false diffs.
- A line-ending change (LF vs CRLF) can mark every line as different.
- In large files, a single inserted character shifts the diff alignment - review carefully.

## Bottom line

Comparing text is a cheap check that avoids expensive mistakes. Use [Text Diff](../../tools/text-diff/) locally, and remember: a good diff depends on inputs that match in format, not only in content.
