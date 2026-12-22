import { describe, expect, it } from 'vitest';
import { ageOn, businessDaysBetween, dateDifference, daysBetween, daysToNextBirthday, parseIsoDate } from '../dates';

describe('parseIsoDate', () => {
  it('accepts real dates', () => {
    expect(parseIsoDate('2024-02-29')?.toISOString()).toBe('2024-02-29T00:00:00.000Z');
  });

  it('rejects impossible or malformed dates', () => {
    expect(parseIsoDate('2023-02-29')).toBeNull();
    expect(parseIsoDate('2023-13-01')).toBeNull();
    expect(parseIsoDate('01/01/2023')).toBeNull();
  });
});

describe('daysBetween', () => {
  it('counts days across months and years', () => {
    expect(daysBetween('2024-01-01', '2024-01-31')).toBe(30);
    expect(daysBetween('2024-02-28', '2024-03-01')).toBe(2);
    expect(daysBetween('2023-02-28', '2023-03-01')).toBe(1);
    expect(daysBetween('2020-01-01', '2025-01-01')).toBe(1827);
  });

  it('is symmetric and returns null for invalid dates', () => {
    expect(daysBetween('2024-05-10', '2024-04-10')).toBe(daysBetween('2024-04-10', '2024-05-10'));
    expect(daysBetween('x', '2024-01-01')).toBeNull();
  });
});

describe('dateDifference', () => {
  it('splits into years, months and days', () => {
    expect(dateDifference('2000-01-01', '2024-03-15')).toEqual({ years: 24, months: 2, days: 14 });
  });

  it('handles leap days and month ends', () => {
    expect(dateDifference('2024-02-28', '2024-03-01')).toEqual({ years: 0, months: 0, days: 2 });
    expect(dateDifference('2024-01-31', '2024-03-01')).toEqual({ years: 0, months: 1, days: 1 });
    expect(dateDifference('2024-03-31', '2024-04-30')).toEqual({ years: 0, months: 0, days: 30 });
  });

  it('is always positive and null for invalid input', () => {
    expect(dateDifference('2024-03-15', '2000-01-01')).toEqual({ years: 24, months: 2, days: 14 });
    expect(dateDifference('2024-02-30', '2024-01-01')).toBeNull();
  });
});

describe('businessDaysBetween', () => {
  it('counts weekdays excluding weekends', () => {
    // 2024-01-01 (Mon) -> 2024-01-08 (Mon): one full week = 5 business days
    expect(businessDaysBetween('2024-01-01', '2024-01-08')).toBe(5);
    // Friday to Monday: only Friday counts (Saturday/Sunday skipped)
    expect(businessDaysBetween('2024-01-05', '2024-01-08')).toBe(1);
  });

  it('is symmetric and handles invalid dates', () => {
    expect(businessDaysBetween('2024-01-08', '2024-01-01')).toBe(5);
    expect(businessDaysBetween('x', '2024-01-01')).toBeNull();
  });
});

describe('ageOn', () => {
  it('returns years, months and days', () => {
    expect(ageOn('2000-01-01', '2024-03-15')).toEqual({ years: 24, months: 2, days: 14 });
    expect(ageOn('2024-02-29', '2025-02-28')).toEqual({ years: 0, months: 11, days: 30 });
  });

  it('rejects a birth date after the reference', () => {
    expect(ageOn('2025-01-01', '2024-01-01')).toBeNull();
    expect(ageOn('x', '2024-01-01')).toBeNull();
  });
});

describe('daysToNextBirthday', () => {
  it('counts days to the next birthday', () => {
    expect(daysToNextBirthday('2000-06-10', '2024-01-01')).toBe(161);
    expect(daysToNextBirthday('2000-06-10', '2024-06-10')).toBe(0);
  });

  it('rolls over to the next year after the date', () => {
    expect(daysToNextBirthday('2000-01-01', '2024-01-02')).toBe(365);
  });

  it('returns null for invalid dates', () => {
    expect(daysToNextBirthday('x', '2024-01-01')).toBeNull();
  });
});
