---
lang: en
title: "Merge PDF, Extract Pages and Image to PDF Without Uploading Files"
description: "How to merge PDFs, extract page ranges and convert images to PDF right in your browser, with no upload - and what to do when the PDF is password-protected."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["pdf", "files", "privacy", "utility"]
---

## Why process PDFs locally?

PDFs often hold contracts, exams, invoices or résumés - documents you should not send to a stranger's server. The good news: modern JavaScript libraries (like pdf-lib) do the heavy lifting inside the browser itself.

## What you can do

### 1. Merge several PDFs

Handy for combining invoices, chapters, attachments or scans. The order of the files in the list defines the page order in the final PDF.

### 2. Extract pages

Only need part of a big document? Enter the range, for example:

- `5` - just page 5
- `1-3` - pages 1 to 3
- `2-3,5,8-10` - mixing ranges and single pages

The original PDF is untouched: a new file is generated.

### 3. Images to PDF

Photos and scans (JPG/PNG) become a single PDF, page by page. JPG and PNG keep their original quality; other formats are converted to PNG first.

## Password-protected PDF

If the file asks for a password, the tool may fail or produce a corrupted result. Open the PDF in a reader, save an unprotected copy (printing to PDF also works) and try again.

## Step by step

1. Open the [PDF Toolkit](../../tools/pdf-toolkit/).
2. Choose the mode: merge, extract pages or images to PDF.
3. Add the files (or drag and drop them).
4. Click generate and download the result.

Everything happens in your tab: no file is sent to a server.
