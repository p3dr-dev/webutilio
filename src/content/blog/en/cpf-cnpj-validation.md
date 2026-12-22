---
lang: en
title: "CPF and CNPJ: How the Check Digits Work (and How to Validate Them)"
description: "Understand what CPF/CNPJ are, how the check digit calculation works, why to validate before saving and why you should never paste real documents into random sites."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["cpf", "cnpj", "validation", "document", "privacy"]
---

## What are CPF and CNPJ?

- **CPF**: the Brazilian individual taxpayer registry, 11 digits, identifies a person in the tax system.
- **CNPJ**: the national registry of legal entities, 14 digits, identifies companies.

Both have a masked format (CPF: 000.000.000-00; CNPJ: 00.000.000/0000-00) and two **check digits** computed from the previous ones.

## How the check digit works

The algorithm is simple and public:

1. Multiply each digit by a weight.
2. Sum the results.
3. Compute the remainder of the division by 11.
4. If the remainder is 0 or 1, the digit is 0; otherwise it is 11 − remainder.

For CPF, weights run from 10 down to 2 for the first digit and 11 down to 2 for the second. For CNPJ, two weight sets start at 5 and 6. The second digit is computed after the first exists.

## Why validate before saving?

- **Avoid typos**: a swapped digit passes any length check but fails the check digit.
- **Better forms**: immediate feedback instead of a backend error.
- **Data hygiene**: spreadsheets and CRMs full of invalid documents break integrations and reports.
- **It is not proof of existence**: the validator confirms the mathematical format, not that the number exists or is active - only the Federal Revenue knows that. For that there is the official lookup (with the holder's data).

## Privacy care

CPF is personal data (LGPD). Paste it only into sites you trust and that process locally - the [CPF and CNPJ Validator](../../tools/cpf-cnpj-validator/) runs in your browser without sending anything to a server.

Never paste real documents into random "lookup" or "generator" sites.

## Format and validate

1. Open the [CPF and CNPJ Validator](../../tools/cpf-cnpj-validator/).
2. Type or paste the number - the mask is applied while you type.
3. The type (CPF/CNPJ) is detected by length and the result appears instantly.

## FAQ

### Is 111.111.111-11 valid?
No. Repeated sequences pass the math but are not real documents - the validator rejects them.

### Does validation query the Federal Revenue?
No. It only checks format and check digits.

### Does it handle alphanumeric CNPJ?
Yes. The Revenue's new format (letters in the first 12 positions and 2 numeric check digits) is accepted - the validator maps each character to its ASCII value minus 48, as the official spec does.

### Can I generate a valid CPF for tests?
Use clearly labeled fictional test data; generating documents to impersonate someone can be fraud.

## Bottom line

Validating CPF/CNPJ is a cheap check that avoids bad data and registration errors. Use the [CPF and CNPJ Validator](../../tools/cpf-cnpj-validator/) locally - and treat those numbers as personal data.
