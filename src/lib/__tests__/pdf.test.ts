import { describe, it, expect } from 'vitest';
import { PDFDocument } from 'pdf-lib';
import { countPdfPages, extractPages, mergePdfs, parsePageRanges } from '../pdf';

const makePdf = async (pages: number): Promise<Blob> => {
  const doc = await PDFDocument.create();
  for (let i = 0; i < pages; i++) doc.addPage([200, 200]);
  const bytes = await doc.save();
  const blob = new Blob([bytes as BlobPart], { type: 'application/pdf' });
  // jsdom's Blob does not implement arrayBuffer() yet (browsers do).
  Object.defineProperty(blob, 'arrayBuffer', { value: async () => bytes.slice().buffer });
  return blob;
};

describe('parsePageRanges', () => {
  it('parses single pages and ranges', () => {
    expect(parsePageRanges('1-3,5,8-10', 10)).toEqual([1, 2, 3, 5, 8, 9, 10]);
  });

  it('deduplicates overlapping ranges', () => {
    expect(parsePageRanges('3,1-2,2-3', 3)).toEqual([3, 1, 2]);
  });

  it('tolerates spaces around separators', () => {
    expect(parsePageRanges(' 1 - 2 , 4 ', 4)).toEqual([1, 2, 4]);
  });

  it('throws on empty input', () => {
    expect(() => parsePageRanges('', 10)).toThrow();
  });

  it('throws on malformed parts', () => {
    expect(() => parsePageRanges('1-', 10)).toThrow();
    expect(() => parsePageRanges('abc', 10)).toThrow();
  });

  it('throws when a page is out of range', () => {
    expect(() => parsePageRanges('1-11', 10)).toThrow();
  });

  it('throws when start is greater than end', () => {
    expect(() => parsePageRanges('5-2', 10)).toThrow();
  });

  it('throws on page zero', () => {
    expect(() => parsePageRanges('0-2', 10)).toThrow();
  });
});

describe('PDF operations', () => {
  it('counts pages of a PDF', async () => {
    expect(await countPdfPages(await makePdf(4))).toBe(4);
  });

  it('merges PDFs preserving the total page count', async () => {
    const merged = await mergePdfs([await makePdf(2), await makePdf(3)]);
    const doc = await PDFDocument.load(merged);
    expect(doc.getPageCount()).toBe(5);
  });

  it('extracts only the requested pages', async () => {
    const output = await extractPages(await makePdf(5), '2-3,5');
    const doc = await PDFDocument.load(output);
    expect(doc.getPageCount()).toBe(3);
  });

  it('rejects a range larger than the document', async () => {
    await expect(extractPages(await makePdf(2), '1-3')).rejects.toThrow();
  });
});
