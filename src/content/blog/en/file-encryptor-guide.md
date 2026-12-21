---
lang: en
title: "Encrypt Files in Your Browser with AES-256: A Practical Guide"
description: "How to protect sensitive files with AES-256-GCM without sending them to a server: strong password, what happens if you forget it, when to use it and the step by step."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["encryption", "aes-256", "security", "file", "privacy"]
---

## Why encrypt a file?

Cloud backup, a document with customer data, a contract, a photo of an ID: at some point the file leaves your computer and passes through third-party services. Encrypting before sending means that even if the file leaks, it is useless without the password.

Encryption is not the same as a ZIP password. A password-protected ZIP uses a weak scheme vulnerable to dictionary attacks; AES-256-GCM is authenticated, professional-grade encryption.

## How the tool does it

The [File Encryptor](../../tools/file-encryptor/) uses the Web Crypto API in your browser, inside a Web Worker:

1. Generates a random **salt** and **IV** for each file.
2. Derives the key from your password with **PBKDF2-SHA-256** (the salt blocks precomputed tables and makes the same password produce different keys).
3. Encrypts with **AES-256-GCM**, which hides the data and detects tampering.

Salt and IV sit at the start of the `.enc` file; without them, even the right password fails. The password itself is never stored.

## What if I forget the password?

Nothing can be done: the file is unrecoverable. That is not a bug, it is what makes encryption work - nobody, not even you, has access without the password. Save the password in a manager before encrypting.

## Step by step

1. Open the [File Encryptor](../../tools/file-encryptor/).
2. Select the file.
3. Type a long password (16+ characters, ideally a unique passphrase).
4. Download the `.enc` and store it wherever you want.
5. To restore, use decrypt mode with the same password.

Nothing is uploaded: all processing happens in the browser tab.

## When to use it

- Before uploading sensitive backups/files to Drive, Dropbox, email or WhatsApp.
- Sending documents to someone over an insecure channel (send the password through another channel).
- Keeping local copies of documents with personal data.
- Archiving things you do not want exposed if an account is compromised.

## Password tips

- Use a long, unique passphrase (`blue-night-train-sand-42`), not "password123".
- Never reuse your email or banking password.
- If you must share the password, use a channel other than the file (voice, a separate messenger).

## Honest limitations

- If the browser is compromised (malicious extension), the password can be captured while you type.
- Encryption does not replace backups: a corrupted file stays corrupted.
- Very large files depend on device memory.

## Bottom line

Encrypting locally is one of the best effort/protection ratios you can get. Use the [File Encryptor](../../tools/file-encryptor/), keep the password in your manager and sleep better.
