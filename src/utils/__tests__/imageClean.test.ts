import { describe, expect, it } from 'vitest';
import { getCleanImageTarget } from '../imageClean';

describe('getCleanImageTarget', () => {
  it('keeps PNG as PNG (lossless)', () => {
    expect(getCleanImageTarget('photo.png', 'image/png')).toEqual({
      mime: 'image/png',
      fileName: 'photo-clean.png',
    });
  });

  it('re-encodes other formats as JPEG', () => {
    expect(getCleanImageTarget('IMG_1234.heic', 'image/heic')).toEqual({
      mime: 'image/jpeg',
      fileName: 'IMG_1234-clean.jpg',
    });
  });

  it('falls back to the extension when the MIME type is missing', () => {
    expect(getCleanImageTarget('scan.PNG')).toEqual({ mime: 'image/png', fileName: 'scan-clean.png' });
  });
});
