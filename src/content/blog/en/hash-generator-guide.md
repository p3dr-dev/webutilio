---
lang: en
title: "Hash Generator: SHA-256, MD5 and SHA-1 - Which One Should You Use?"
description: "Understand what a hash is, what each algorithm (SHA-256, SHA-1, MD5) is good for, when they are still useful and why you should never store passwords with a plain hash."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["hash", "sha-256", "md5", "security", "developer"]
---

## What is a hash?

A hash function turns any input (text, file, password) into a fixed-size output. SHA-256 always produces 64 hexadecimal characters, whether the input is 1 byte or 1 GB.

Three properties matter:

- **Deterministic**: the same input always yields the same hash.
- **One-way**: you cannot "undo" a hash and recover the input.
- **Sensitive**: changing a single bit changes the result completely (avalanche effect).

## What hashing is used for in practice

- **Integrity checks**: comparing a download's hash with the published one detects corruption or tampering.
- **Duplicate detection**: two files with the same hash are (almost certainly) identical.
- **Content identity in caches/CDNs**: ETags and signatures.
- **Signing data**: together with keys (HMAC, digital signatures, JWT).
- **Blockchain and git**: commits are identified by hashes.

## Comparing the algorithms

### MD5 (128 bits)

Fast and astronomically broken for security: collisions are trivial to produce. Still fine for casual checksums (detecting a corrupted download), but never for integrity against an adversary or for passwords.

### SHA-1 (160 bits)

Also broken for collisions (practical attacks since 2017). Git still uses it for historical compatibility. Avoid it in new systems.

### SHA-256 (256 bits)

The current standard of the SHA-2 family. Safe for integrity, signatures and identification. It is the default choice.

### SHA-512

Similar to SHA-256 with a larger output; useful in specific contexts, not practically "more secure" for common use.

## The trap: passwords are NOT stored with SHA-256

Fast hashing is great for files and terrible for passwords: GPUs try billions of SHA-256 per second, and hashes are deterministic - two people with the same password share a hash, and common ones like "123456" are publicly known.

For passwords use slow, salted functions: **Argon2id**, **bcrypt** or **scrypt**. They are deliberately expensive and unique per user.

## Step by step

1. Open the [Hash Generator](../../tools/hash-generator/).
2. Paste text or pick a file.
3. Choose the algorithm (SHA-256 by default).
4. Copy the result.

Hashing is local - no data or file is sent to a server.

## How to verify a download

1. Download the file and the official hash (usually in `SHA256SUMS`).
2. Compute the hash of the downloaded file.
3. Compare character by character. Different? The download was corrupted or tampered with: download again.

## Bottom line

Use SHA-256 for integrity, MD5 only for casual checksums, and never a plain hash for passwords. The [Hash Generator](../../tools/hash-generator/) does it all locally.
