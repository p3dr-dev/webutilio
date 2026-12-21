import { describe, it, expect } from 'vitest';
import { convert, formatValue, UNITS, UNIT_CATEGORIES } from '../units';

describe('convert', () => {
  it('converts length units', () => {
    expect(convert(1, 'length', 'km', 'm')).toBe(1000);
    expect(convert(1, 'length', 'mi', 'km')).toBeCloseTo(1.609344, 6);
    expect(convert(12, 'length', 'in', 'cm')).toBeCloseTo(30.48, 6);
  });

  it('converts mass units', () => {
    expect(convert(1, 'mass', 'kg', 'lb')).toBeCloseTo(2.2046226218, 6);
    expect(convert(1, 'mass', 'oz', 'g')).toBeCloseTo(28.349523125, 6);
  });

  it('converts temperatures with offsets', () => {
    expect(convert(0, 'temperature', '°C', '°F')).toBe(32);
    expect(convert(100, 'temperature', '°C', '°F')).toBe(212);
    expect(convert(32, 'temperature', '°F', '°C')).toBeCloseTo(0, 10);
    expect(convert(0, 'temperature', '°C', 'K')).toBeCloseTo(273.15, 10);
    expect(convert(373.15, 'temperature', 'K', '°C')).toBeCloseTo(100, 10);
  });

  it('converts data units (decimal and binary)', () => {
    expect(convert(1, 'data', 'GB', 'MB')).toBe(1000);
    expect(convert(1, 'data', 'GiB', 'MiB')).toBe(1024);
    expect(convert(1, 'data', 'KiB', 'B')).toBe(1024);
  });

  it('converts speed units', () => {
    expect(convert(100, 'speed', 'km/h', 'm/s')).toBeCloseTo(27.7778, 3);
    expect(convert(1, 'speed', 'mph', 'km/h')).toBeCloseTo(1.609344, 6);
  });

  it('converts time units', () => {
    expect(convert(1, 'time', 'h', 'min')).toBe(60);
    expect(convert(1, 'time', 'wk', 'd')).toBe(7);
  });

  it('returns NaN for non-finite values', () => {
    expect(Number.isNaN(convert(Number.NaN, 'length', 'm', 'km'))).toBe(true);
    expect(Number.isNaN(convert(Infinity, 'length', 'm', 'km'))).toBe(true);
  });

  it('throws for unknown units', () => {
    expect(() => convert(1, 'length', 'parsec', 'm')).toThrow();
  });

  it('round-trips every unit of every category', () => {
    for (const category of UNIT_CATEGORIES) {
      const units = UNITS[category];
      for (const unit of units) {
        const there = convert(42, category, units[0].id, unit.id);
        const back = convert(there, category, unit.id, units[0].id);
        expect(back).toBeCloseTo(42, 6);
      }
    }
  });
});

describe('formatValue', () => {
  it('trims floating noise', () => {
    expect(formatValue(1000.0000000001)).toBe('1000');
  });

  it('handles zero', () => {
    expect(formatValue(0)).toBe('0');
  });

  it('uses exponential notation for tiny values', () => {
    expect(formatValue(0.0000001)).toContain('e-');
  });

  it('uses exponential notation for huge values', () => {
    expect(formatValue(1e16)).toContain('e+');
  });

  it('returns a dash for non-finite values', () => {
    expect(formatValue(Number.NaN)).toBe('-');
    expect(formatValue(Infinity)).toBe('-');
  });
});
