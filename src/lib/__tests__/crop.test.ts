import { describe, it, expect } from 'vitest';
import { applyAspect, centeredRect, clampRect, toSource } from '../crop';

const bounds = { width: 1000, height: 800 };

describe('clampRect', () => {
  it('keeps a rect already inside untouched', () => {
    expect(clampRect({ x: 10, y: 20, w: 100, h: 50 }, bounds)).toEqual({ x: 10, y: 20, w: 100, h: 50 });
  });

  it('moves negative coordinates to zero', () => {
    expect(clampRect({ x: -20, y: -5, w: 100, h: 50 }, bounds)).toEqual({ x: 0, y: 0, w: 100, h: 50 });
  });

  it('caps the size at the bounds', () => {
    expect(clampRect({ x: 0, y: 0, w: 5000, h: 5000 }, bounds)).toEqual({ x: 0, y: 0, w: 1000, h: 800 });
  });

  it('keeps the rect inside when it overflows the right/bottom edge', () => {
    expect(clampRect({ x: 950, y: 780, w: 100, h: 50 }, bounds)).toEqual({ x: 900, y: 750, w: 100, h: 50 });
  });

  it('never returns a zero-sized rect', () => {
    const rect = clampRect({ x: 0, y: 0, w: 0, h: -3 }, bounds);
    expect(rect.w).toBeGreaterThanOrEqual(1);
    expect(rect.h).toBeGreaterThanOrEqual(1);
  });
});

describe('centeredRect', () => {
  it('centers a square when the ratio is 1', () => {
    const rect = centeredRect(bounds, 1);
    expect(rect).toEqual({ x: 100, y: 0, w: 800, h: 800 });
  });

  it('centers a wide rect for 16:9', () => {
    const rect = centeredRect(bounds, 16 / 9);
    expect(rect.w).toBe(1000);
    expect(rect.h).toBe(Math.round(1000 / (16 / 9)));
    expect(rect.x).toBe(0);
  });

  it('falls back to 80% of the bounds for a free ratio', () => {
    expect(centeredRect(bounds, null)).toEqual({ x: 100, y: 80, w: 800, h: 640 });
  });
});

describe('applyAspect', () => {
  it('adjusts the height to the ratio', () => {
    const rect = applyAspect({ x: 0, y: 0, w: 400, h: 100 }, 2, bounds);
    expect(rect.w).toBe(400);
    expect(rect.h).toBe(200);
  });

  it('shrinks the width when the height would overflow', () => {
    const rect = applyAspect({ x: 0, y: 700, w: 500, h: 50 }, 1, bounds);
    expect(rect.h).toBe(100);
    expect(rect.w).toBe(100);
    expect(rect.y + rect.h).toBeLessThanOrEqual(bounds.height);
  });

  it('clamps without changing the ratio for free mode', () => {
    expect(applyAspect({ x: -10, y: 0, w: 200, h: 100 }, null, bounds)).toEqual({ x: 0, y: 0, w: 200, h: 100 });
  });
});

describe('toSource', () => {
  it('maps display coordinates to source pixels', () => {
    expect(toSource(50, 500, 2000)).toBe(200);
  });

  it('rounds to the nearest pixel', () => {
    expect(toSource(1, 3, 100)).toBe(33);
  });

  it('returns 0 for a zero display size', () => {
    expect(toSource(10, 0, 100)).toBe(0);
  });
});
