export type SupportedBase = 2 | 8 | 10 | 16;

export interface BaseConversion {
  decimal: string;
  binary: string;
  octal: string;
  hexadecimal: string;
}

const DIGITS = '0123456789abcdef';

/** Parses a value in the given base into a BigInt; throws on invalid input. */
export function parseBase(raw: string, base: SupportedBase): bigint {
  const value = raw.trim().toLowerCase().replace(/\s+/g, '');
  if (!value) throw new Error('Empty value');
  const negative = value.startsWith('-');
  const body = negative ? value.slice(1) : value;
  if (!body) throw new Error('Invalid value');
  let result = 0n;
  const radix = BigInt(base);
  for (const char of body) {
    const digit = DIGITS.indexOf(char);
    if (digit < 0 || digit >= base) throw new Error(`Invalid digit "${char}" for base ${base}`);
    result = result * radix + BigInt(digit);
  }
  return negative ? -result : result;
}

/** Converts a BigInt into every supported base (lowercase, no prefix). */
export function convertBase(value: bigint): BaseConversion {
  const format = (base: SupportedBase) => (value < 0n ? '-' : '') + (value < 0n ? -value : value).toString(base);
  return {
    decimal: format(10),
    binary: format(2),
    octal: format(8),
    hexadecimal: format(16),
  };
}

/** Convenience: parse in one base and return all representations, or null when invalid. */
export function convertFrom(raw: string, base: SupportedBase): BaseConversion | null {
  try {
    return convertBase(parseBase(raw, base));
  } catch {
    return null;
  }
}
