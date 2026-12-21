import { describe, expect, it } from 'vitest';
import { compoundInterest, yearlySchedule } from '../finance';

describe('compoundInterest', () => {
  it('compounds without contributions', () => {
    const result = compoundInterest({ principal: 1000, monthlyRatePercent: 10, months: 2 });
    expect(result.finalAmount).toBeCloseTo(1210, 6);
    expect(result.totalInvested).toBe(1000);
    expect(result.totalInterest).toBeCloseTo(210, 6);
  });

  it('adds monthly contributions at the end of each month', () => {
    const result = compoundInterest({ principal: 0, monthlyContribution: 100, monthlyRatePercent: 1, months: 12 });
    const expected = 100 * ((Math.pow(1.01, 12) - 1) / 0.01);
    expect(result.finalAmount).toBeCloseTo(expected, 6);
    expect(result.totalInvested).toBe(1200);
  });

  it('returns the principal for zero months', () => {
    const result = compoundInterest({ principal: 500, monthlyRatePercent: 1, months: 0 });
    expect(result.finalAmount).toBe(500);
    expect(result.schedule).toHaveLength(0);
  });

  it('treats invalid and out-of-range inputs safely', () => {
    const result = compoundInterest({ principal: Number.NaN, monthlyRatePercent: Number.POSITIVE_INFINITY, months: -5 });
    expect(result.finalAmount).toBe(0);
    expect(result.schedule).toHaveLength(0);
  });

  it('caps the schedule at 1200 months', () => {
    const result = compoundInterest({ principal: 100, monthlyRatePercent: 0.5, months: 5000 });
    expect(result.schedule).toHaveLength(1200);
  });
});

describe('yearlySchedule', () => {
  it('keeps one row per year plus the last month', () => {
    const { schedule } = compoundInterest({ principal: 100, monthlyRatePercent: 1, months: 30 });
    const rows = yearlySchedule(schedule);
    expect(rows.map((row) => row.month)).toEqual([12, 24, 30]);
  });
});
