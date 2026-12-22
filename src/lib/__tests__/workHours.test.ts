import { describe, expect, it } from 'vitest';
import { decimalHours, formatDuration, parseTime, payFor, workedMinutes } from '../workHours';

describe('parseTime', () => {
  it('parses valid times', () => {
    expect(parseTime('08:30')).toBe(510);
    expect(parseTime('8:05')).toBe(485);
    expect(parseTime('23:59')).toBe(1439);
  });

  it('rejects invalid times', () => {
    expect(parseTime('24:00')).toBeNull();
    expect(parseTime('12:60')).toBeNull();
    expect(parseTime('abc')).toBeNull();
    expect(parseTime('')).toBeNull();
  });
});

describe('workedMinutes', () => {
  it('computes a normal shift', () => {
    expect(workedMinutes('09:00', '18:00')).toBe(540);
  });

  it('subtracts the break', () => {
    expect(workedMinutes('09:00', '18:00', 60)).toBe(480);
  });

  it('handles overnight shifts', () => {
    expect(workedMinutes('22:00', '06:00')).toBe(480);
  });

  it('never returns negative values', () => {
    expect(workedMinutes('10:00', '10:00', 30)).toBe(0);
  });

  it('returns null for invalid input', () => {
    expect(workedMinutes('25:00', '18:00')).toBeNull();
  });
});

describe('formatDuration', () => {
  it('formats hours and minutes', () => {
    expect(formatDuration(510)).toBe('8h 30min');
    expect(formatDuration(480)).toBe('8h');
    expect(formatDuration(45)).toBe('45min');
    expect(formatDuration(0)).toBe('0min');
  });
});

describe('decimalHours and payFor', () => {
  it('converts minutes to decimal hours', () => {
    expect(decimalHours(510)).toBe(8.5);
  });

  it('computes pay from the hourly rate', () => {
    expect(payFor(510, 20)).toBe(170);
    expect(payFor(480, 12.5)).toBe(100);
  });
});
