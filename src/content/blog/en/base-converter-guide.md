---
lang: en
title: "Binary, Decimal and Hexadecimal: How to Convert (and Why Programmers Use Hex)"
description: "Understand number bases, how to convert by hand, the hex↔binary relation (4 bits per digit), why hexadecimal shows up in colors, permissions and IPv6, and the common mistakes."
pubDate: 2026-12-22
author: "SLIT.IO"
tags: ["binary", "hexadecimal", "number base", "developer", "converter"]
---

## Bases: the same quantity, written differently

Our decimal system is just a convention: ten symbols and each position multiplied by powers of 10. Any integer greater than 1 can be a base:

```
255 (decimal) = 11111111 (binary) = 377 (octal) = ff (hexadecimal)
```

The computer works in binary (a bit is 0 or 1). Octal and hexadecimal exist so humans can write binary briefly.

## The hex ↔ binary magic relation

Each hexadecimal digit is exactly **4 bits**:

```
f    = 1111
a    = 1010
0xff = 1111 1111 = 255
```

Likewise, each octal digit is 3 bits. That is why hex is the natural format for bytes: **2 digits = 1 byte**.

## Where hexadecimal shows up

- **CSS colors**: `#8B5CF6` = three bytes (R, G, B)
- **Unix file permissions**: `755`
- **IPv6 addresses**: `2001:db8::1`
- **MAC address**: `00:1A:2B:3C:4D:5E`
- **Memory dumps and debugging**
- **Hash identifiers**: SHA-256 as 64 hex digits

## Converting by hand

**Decimal → binary**: divide by 2, note the remainders bottom-up.

```
13 / 2 = 6 remainder 1
 6 / 2 = 3 remainder 0
 3 / 2 = 1 remainder 1
 1 / 2 = 0 remainder 1
13 = 1101
```

**Binary → hex**: group 4 bits from the right.

```
1101 0110 = d6
```

## Common mistakes

- **Confusing prefix with number**: `0x` (hex), `0b` (binary), `0o` (octal) are language conventions. `010` in old JavaScript was octal; today it is 10.
- **Leading zero**: `0010` is not "ten in binary" - it is 2.
- **Bit vs byte**: 8 bits = 1 byte. A "20 Mbps" connection is 20 megabits per second ≈ 2.5 MB/s.
- **Negative numbers**: two's complement is not "just a sign".
- **Precision overflow**: numbers above 2^53 lose precision in JavaScript (`Number`); use BigInt.

## Step by step

1. Open the [Base Converter](../../tools/base-converter/).
2. Paste the number.
3. Choose the input base.
4. See binary, octal, decimal and hexadecimal at once.

Everything runs in your browser, with BigInt (no 32/64-bit limit).

## FAQ

### Which base does the computer use?
Binary internally; hex and octal are readable shortcuts.

### Is hex case-sensitive?
No: `ff` and `FF` are the same value.

### How do I convert a huge number?
Use the converter (BigInt) - ordinary calculators lose precision above 2^53.

## Bottom line

Understanding bases is understanding how the computer represents data. Use the [Base Converter](../../tools/base-converter/) to check instantly, and remember: hex is not "other math", it is binary written compactly.
