import { describe, expect, it } from 'vitest';
import { convertBase, convertFrom, parseBase } from '../numberBase';

describe('parseBase', () => {
  it('parses each supported base', () => {
    expect(parseBase('1010', 2)).toBe(10n);
    expect(parseBase('777', 8)).toBe(511n);
    expect(parseBase('255', 10)).toBe(255n);
    expect(parseBase('ff', 16)).toBe(255n);
    expect(parseBase('FF', 16)).toBe(255n);
  });

  it('handles negatives and spaces', () => {
    expect(parseBase('-1 010', 2)).toBe(-10n);
  });

  it('handles values beyond Number.MAX_SAFE_INTEGER', () => {
    expect(parseBase('ffffffffffffffff', 16)).toBe(18446744073709551615n);
  });

  it('rejects invalid digits and empty values', () => {
    expect(() => parseBase('102', 2)).toThrow();
    expect(() => parseBase('g', 16)).toThrow();
    expect(() => parseBase('  ', 10)).toThrow();
  });
});

describe('convertBase', () => {
  it('returns all four representations', () => {
    expect(convertBase(255n)).toEqual({ decimal: '255', binary: '11111111', octal: '377', hexadecimal: 'ff' });
  });

  it('keeps the sign', () => {
    expect(convertBase(-10n)).toMatchObject({ decimal: '-10', binary: '-1010', hexadecimal: '-a' });
  });
});

describe('convertFrom', () => {
  it('returns null for invalid input', () => {
    expect(convertFrom('xyz', 16)).toBeNull();
    expect(convertFrom('', 2)).toBeNull();
  });

  it('converts from any base', () => {
    expect(convertFrom('11111111', 2)?.hexadecimal).toBe('ff');
    expect(convertFrom('ff', 16)?.decimal).toBe('255');
  });
});
