---
lang: en
title: "camelCase, snake_case and kebab-case: A Guide to Naming Conventions"
description: "Understand the main naming conventions in programming, where each is used (JS, Python, CSS, URLs, databases) and how to convert text between them without breaking acronyms and accents."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["camelcase", "snake_case", "convention", "developer"]
---

## Why naming conventions matter

Consistent names make code predictable: `getUserById` looks like a JavaScript function, `get_user_by_id` looks like Python. Each language/ecosystem has its standard, and mixing styles in the same file is one of the fastest ways to make a project feel foreign.

## The most common conventions

| Convention | Example | Where it is standard |
|---|---|---|
| camelCase | `userProfile` | JavaScript/TS (variables), Java |
| PascalCase | `UserProfile` | Classes, React components, types |
| snake_case | `user_profile` | Python, Rust, SQL, API JSON |
| SCREAMING_SNAKE | `MAX_RETRIES` | Constants |
| kebab-case | `user-profile` | CSS, URLs, file names |
| dot.case | `user.profile` | Objects, configuration |
| Title Case | `User Profile` | Headings, labels |

## Where each one is actually used

- **JavaScript/TypeScript**: camelCase for variables and functions, PascalCase for components and types, SCREAMING_SNAKE for constants.
- **Python**: snake_case everywhere, PascalCase for classes.
- **CSS**: kebab-case in classes and properties (`background-color`).
- **URLs**: kebab-case is the SEO standard (`/tools/case-converter/`) - Google treats hyphens as word separators.
- **Databases**: snake_case for tables and columns.
- **JSON APIs**: it varies - camelCase in JS APIs, snake_case in Python/Ruby. Pick one and stay consistent.
- **File names**: kebab-case avoids problems on case-insensitive systems (Windows/macOS).

## Practical rules when converting

- **Acronyms**: does `HTTPServer` become `http-server` or `http_server`? Define a rule. Most common is treating the acronym as one word: `http_server`.
- **Numbers**: `user2FA`, `user_2fa`, `user-2fa` - decide whether the number separates or sticks.
- **Accents**: in slugs and identifiers, strip accents (`ação` → `acao`). In displayed text, keep them.
- **Multiple spaces and punctuation**: normalize before converting.
- **Case sensitivity**: `UserProfile` and `userprofile` can be the same file on Windows and different on Linux.

## Step by step

1. Open the [Case Converter](../../tools/case-converter/).
2. Paste the text or a list of names.
3. Choose the output format.
4. Copy the result.

Processed locally in your browser.

## Example: from sentence to identifier

```
"My user profile"
  camelCase  -> myUserProfile
  snake_case -> my_user_profile
  kebab-case -> my-user-profile
  CONSTANT   -> MY_USER_PROFILE
```

## Bottom line

Choosing one convention per context (language, URL, database) and converting without manual typos avoids silly bugs. Use the [Case Converter](../../tools/case-converter/) to standardize whole lists at once.
