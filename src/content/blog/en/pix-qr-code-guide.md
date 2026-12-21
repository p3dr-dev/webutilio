---
lang: en
title: "Pix QR Code: How to Generate a Valid BR Code (With and Without an Amount)"
description: "What a Pix QR Code carries, static vs charge codes, how to generate a correct BR Code with CRC16 in your browser and the mistakes that make bank apps reject it."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["pix", "qr code", "payment", "brazil", "developer"]
---

## What is a Pix QR Code?

The Pix QR Code is the visual form of the **BR Code**: an EMV text payload holding the receiver's Pix key, name, city and, optionally, the amount. The bank app reads the text and builds the transfer or charge.

In other words: the QR does not "hold money" or touch your account. It only carries information the payer's app uses to fill a Pix transfer. Anyone with the key can generate a QR for that key - which is why the bank confirmation screen always shows the receiver before paying.

## Static vs amount-bearing

- **No amount (static)**: the payer types how much to send. Good for donations, tips and general receiving.
- **With amount**: the amount is embedded in the payload (field 54). Good for fixed prices, products or payment links.

In the BR Code the initiation indicator changes: reusable when there is no amount, single-use when there is one.

## What is inside the payload

```
00 02 01               format version
01 02 11|12            initiation (11 = reusable, 12 = single use)
26 xx                  00 br.gov.bc.pix + 01 <key>
52 04 0000             merchant category
53 03 986              currency: BRL
54 xx <amount>         amount (optional)
58 02 BR               country
59 xx <name>           receiver (up to 25)
60 xx <city>           city (up to 15)
62 xx 05 xx <txid>     identifier
63 04 <CRC16>          checksum
```

Each field is **ID + length (2 digits) + content**. The last field is the **CRC16/CCITT-FALSE** computed over the whole previous payload - if it is wrong, the bank rejects the code.

## Why a plain QR with the key as text does not work

A generic QR generator will encode something like "my-key@pix.com". The bank app does not recognize that as a BR Code: the EMV structure and CRC are missing. For charging, you need the full payload.

## Step by step

1. Open the [QR Code Generator](../../tools/qr-generator/).
2. Choose the **Pix (Brazil)** tab.
3. Enter the Pix key, receiver name, city and, optionally, amount and txid.
4. Download the PNG and **test it in your bank app before printing or sharing**.

## Tips and safety

- **Key**: it can be a CPF/CNPJ, email, phone or a random key.
- **Name/city**: the spec expects no accents (the tool sanitizes them).
- **Always test**: scan the QR with the bank app and check the receiver.
- **Never use someone else's QR for your own charge** - the money goes to whoever is in the payload.
- **Printing**: high contrast and at least ~2×2 cm.
- **Taxes**: receiving Pix in a personal account does not replace issuing invoices for sales.

## Common mistakes

- Generating a text QR with the Pix key inside (not a charge).
- Invalid CRC because the payload was assembled by hand.
- Amount with a comma instead of a dot (27.90).
- Name or city too long (they truncate and change the payload).
- Sharing a fixed-amount QR without saying the amount - the payer only sees it in the bank screen.

## FAQ

### Does the Pix QR Code expire?
The static one does not. Dynamic charges (created by a PSP) may expire.

### Can I receive from any bank?
Yes, a Pix key works across banks. The payer's app resolves the institution.

### Does the QR show my balance or personal data?
No. It shows only the key, name, city, amount and txid.

### Do I need a card machine or a fee?
For a static QR, no. Fees depend on whoever processes the charge.

## Bottom line

The Pix QR is a well-structured EMV text - and a single wrong character (the CRC) invalidates it. Use the [QR Code Generator](../../tools/qr-generator/) in the Pix tab, test it in your bank, and only then share it.
