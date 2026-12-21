---
lang: en
title: "JSON to CSV: How to Convert (and When Each Format Makes Sense)"
description: "Convert JSON to CSV without losing data: arrays of objects, nested fields, quotes and commas, accents and what to do when JSON is not tabular. Step by step in your browser."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["json", "csv", "converter", "developer", "data"]
---

## Why convert JSON to CSV?

JSON is great for APIs and nested structures. CSV is great for spreadsheets, Excel, Google Sheets, database imports and quick reports. Converting between them is a common task when you get JSON from an API and want to analyze it in a spreadsheet.

## Shape matters: "tabular" JSON

CSV can only represent a table (rows and columns). The ideal JSON for conversion is a **list of objects with the same keys**:

```json
[
  { "id": 1, "name": "Ana", "city": "São Paulo" },
  { "id": 2, "name": "Bruno", "city": "Recife" }
]
```

Becomes:

```csv
id,name,city
1,Ana,São Paulo
2,Bruno,Recife
```

If the JSON is a single object, wrap it in a list (`[{ ... }]`). If it is deeply nested, decide what to do with sub-objects before converting.

## Classic conversion problems

### Nested fields

```json
{ "id": 1, "address": { "city": "SP", "state": "SP" } }
```

Options: flatten the keys (`address.city`), serialize the sub-object into a cell, or drop it. The SLIT.IO tool flattens fields so nothing is lost.

### Commas and quotes inside values

If a value contains a comma, newline or quote, CSV must wrap it in double quotes and double the inner quotes:

```csv
"...text, with comma..."
"...inner ""quotes""..."
```

Converting "by eye" breaks the file. Use a tool that escapes correctly.

### Accents and encoding

Save as UTF-8. Excel on Windows sometimes needs a **BOM** to recognize accents - if words look garbled, import via "Data > From Text/CSV" and pick UTF-8.

### Delimiter

Excel in some locales uses `;` as separator; standard CSV uses `,`. Many tools let you choose the delimiter.

## Step by step

1. Open the [File Converter](../../tools/file-converter/).
2. Load the JSON file (or paste the content).
3. Choose CSV as output.
4. Download it and open the spreadsheet, checking the encoding.

Everything happens in your browser: API data, customer sheets and reports are sent to no server.

## When NOT to convert

- Deeply nested structure: CSV loses hierarchy.
- Fields with mixed types (a list inside an object): flatten first.
- Data that will go back to the API: keep JSON.
- Huge files: prefer processing with code (Node/Python) over the spreadsheet.

## JSON vs CSV in one sentence

JSON preserves structure; CSV preserves simplicity. Convert when the destination is a spreadsheet or a tabular import, and keep JSON as the source of truth.

## FAQ

### Does conversion lose data?
Only if the JSON has structures that do not fit columns - that is why nested fields are flattened.

### Does it work with big API JSON?
It works, limited by browser memory.

### Is my file uploaded?
No, conversion is local.
