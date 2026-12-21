import { describe, it, expect } from 'vitest';
import { extensionFor, formatDuration, MIME_CANDIDATES, pickMimeType } from '../recording';

describe('pickMimeType', () => {
  it('returns the first supported candidate', () => {
    const supported = new Set(['video/webm']);
    expect(pickMimeType((mime) => supported.has(mime))).toBe('video/webm');
  });

  it('prefers mp4 when supported', () => {
    expect(pickMimeType(() => true)).toBe(MIME_CANDIDATES[0]);
  });

  it('returns an empty string when nothing is supported', () => {
    expect(pickMimeType(() => false)).toBe('');
  });
});

describe('extensionFor', () => {
  it('maps webm and mp4', () => {
    expect(extensionFor('video/webm;codecs=vp9')).toBe('webm');
    expect(extensionFor('video/mp4;codecs=avc1')).toBe('mp4');
    expect(extensionFor('')).toBe('webm');
  });
});

describe('formatDuration', () => {
  it('formats minutes and seconds', () => {
    expect(formatDuration(0)).toBe('00:00');
    expect(formatDuration(65)).toBe('01:05');
  });

  it('includes hours past one hour', () => {
    expect(formatDuration(3725)).toBe('1:02:05');
  });

  it('clamps negatives and floors fractions', () => {
    expect(formatDuration(-5)).toBe('00:00');
    expect(formatDuration(59.9)).toBe('00:59');
  });
});
