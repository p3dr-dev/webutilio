import { describe, it, expect } from 'vitest';
import { applyPercent, percentChange, percentOf, whatPercent } from '../percent';

describe('percentOf', () => {
  it('computes a percentage of a value', () => {
    expect(percentOf(20, 150)).toBe(30);
    expect(percentOf(7.5, 200)).toBe(15);
  });

  it('handles zero and negatives', () => {
    expect(percentOf(50, 0)).toBe(0);
    expect(percentOf(-10, 50)).toBe(-5);
  });
});

describe('whatPercent', () => {
  it('computes the share', () => {
    expect(whatPercent(30, 150)).toBe(20);
    expect(whatPercent(1, 4)).toBe(25);
  });

  it('returns NaN when the whole is zero', () => {
    expect(Number.isNaN(whatPercent(5, 0))).toBe(true);
  });
});

describe('percentChange', () => {
  it('computes increases and decreases', () => {
    expect(percentChange(150, 180)).toBeCloseTo(20, 10);
    expect(percentChange(200, 150)).toBeCloseTo(-25, 10);
  });

  it('returns NaN when the starting value is zero', () => {
    expect(Number.isNaN(percentChange(0, 10))).toBe(true);
  });
});

describe('applyPercent', () => {
  it('applies increases and discounts', () => {
    expect(applyPercent(200, 10)).toBeCloseTo(220, 10);
    expect(applyPercent(200, -10)).toBeCloseTo(180, 10);
  });

  it('round-trips with percentChange', () => {
    const changed = applyPercent(123.45, 17);
    expect(percentChange(123.45, changed)).toBeCloseTo(17, 10);
  });
});
