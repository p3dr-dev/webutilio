import { describe, expect, it } from 'vitest';
import { bmi, classifyBmi, healthyWeightRange } from '../bmi';

describe('bmi', () => {
  it('computes the body mass index', () => {
    expect(bmi(70, 175)?.bmi).toBeCloseTo(22.9, 1);
    expect(bmi(100, 160)?.bmi).toBeCloseTo(39.1, 1);
  });

  it('classifies using WHO ranges', () => {
    expect(bmi(50, 180)?.category).toBe('underweight');
    expect(bmi(70, 175)?.category).toBe('normal');
    expect(bmi(85, 175)?.category).toBe('overweight');
    expect(bmi(100, 175)?.category).toBe('obesity1');
    expect(bmi(115, 175)?.category).toBe('obesity2');
    expect(bmi(130, 175)?.category).toBe('obesity3');
  });

  it('returns null for invalid input', () => {
    expect(bmi(0, 175)).toBeNull();
    expect(bmi(70, 0)).toBeNull();
    expect(bmi(Number.NaN, 175)).toBeNull();
  });

  it('clamps absurd values instead of producing Infinity', () => {
    const result = bmi(99999, 1);
    expect(Number.isFinite(result?.bmi)).toBe(true);
  });
});

describe('classifyBmi', () => {
  it('handles the boundaries', () => {
    expect(classifyBmi(18.4)).toBe('underweight');
    expect(classifyBmi(18.5)).toBe('normal');
    expect(classifyBmi(24.9)).toBe('normal');
    expect(classifyBmi(25)).toBe('overweight');
    expect(classifyBmi(30)).toBe('obesity1');
    expect(classifyBmi(40)).toBe('obesity3');
  });
});

describe('healthyWeightRange', () => {
  it('computes the normal range for a height', () => {
    expect(healthyWeightRange(170)).toEqual({ min: 53.5, max: 72 });
  });

  it('returns null without height', () => {
    expect(healthyWeightRange(0)).toBeNull();
  });
});
