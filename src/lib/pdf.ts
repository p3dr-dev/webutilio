import { PDFDocument } from 'pdf-lib';

/**
 * Parses a page range list like "1-3,5,8-10" (1-based) into page numbers.
 * Throws when the input is malformed or references pages outside 1..max.
 */
export function parsePageRanges(input: string, max: number): number[] {
  const parts = input
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean);
  if (parts.length === 0) throw new Error('empty');
  const pages: number[] = [];
  const seen = new Set<number>();
  for (const part of parts) {
    const match = part.match(/^(\d+)(?:\s*-\s*(\d+))?$/);
    if (!match) throw new Error('invalid');
    const start = Number(match[1]);
    const end = match[2] ? Number(match[2]) : start;
    if (start < 1 || end < start || end > max) throw new Error('range');
    for (let page = start; page <= end; page++) {
      if (!seen.has(page)) {
        seen.add(page);
        pages.push(page);
      }
    }
  }
  return pages;
}

/** Returns the number of pages of a PDF file. */
export async function countPdfPages(file: Blob): Promise<number> {
  const doc = await PDFDocument.load(await file.arrayBuffer(), { ignoreEncryption: true });
  return doc.getPageCount();
}

/** Merges PDFs in the given order into a single PDF. */
export async function mergePdfs(files: Blob[]): Promise<Uint8Array> {
  const merged = await PDFDocument.create();
  for (const file of files) {
    const source = await PDFDocument.load(await file.arrayBuffer(), { ignoreEncryption: true });
    const pages = await merged.copyPages(source, source.getPageIndices());
    pages.forEach((page) => merged.addPage(page));
  }
  return merged.save();
}

/** Builds a new PDF containing only the pages in `range` (e.g. "1-3,5"). */
export async function extractPages(file: Blob, range: string): Promise<Uint8Array> {
  const source = await PDFDocument.load(await file.arrayBuffer(), { ignoreEncryption: true });
  const pageNumbers = parsePageRanges(range, source.getPageCount());
  const extracted = await PDFDocument.create();
  const pages = await extracted.copyPages(source, pageNumbers.map((page) => page - 1));
  pages.forEach((page) => extracted.addPage(page));
  return extracted.save();
}
