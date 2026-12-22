export type DocumentType = 'cpf' | 'cnpj';

export interface DocumentResult {
  /** Detected document type by shape, null when it is neither CPF nor CNPJ. */
  type: DocumentType | null;
  valid: boolean;
  /** Uppercase value with mask removed (CPF is numeric, CNPJ may contain A-Z). */
  digits: string;
  formatted: string;
}

const normalize = (value: string): string => value.toUpperCase().replace(/[^0-9A-Z]/g, '');

const allSameDigits = (digits: string): boolean => /^(\d)\1+$/.test(digits);

const cpfCheckDigit = (digits: string, length: number): number => {
  let sum = 0;
  for (let i = 0; i < length; i++) sum += Number(digits[i]) * (length + 1 - i);
  const rest = (sum * 10) % 11;
  return rest === 10 ? 0 : rest;
};

const CNPJ_WEIGHTS_1 = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
const CNPJ_WEIGHTS_2 = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];

/** Alphanumeric CNPJ: each character is worth its ASCII code minus 48 (0-9 => 0-9, A => 17 ...). */
const charValue = (char: string): number => char.charCodeAt(0) - 48;

const cnpjCheckDigit = (chars: string, length: number): number => {
  const weights = length === 12 ? CNPJ_WEIGHTS_1 : CNPJ_WEIGHTS_2;
  let sum = 0;
  for (let i = 0; i < length; i++) sum += charValue(chars[i]) * weights[i];
  const rest = sum % 11;
  return rest < 2 ? 0 : 11 - rest;
};

export function isValidCpf(value: string): boolean {
  const digits = normalize(value);
  if (!/^\d{11}$/.test(digits) || allSameDigits(digits)) return false;
  return cpfCheckDigit(digits, 9) === Number(digits[9]) && cpfCheckDigit(digits, 10) === Number(digits[10]);
}

/** Accepts numeric and alphanumeric CNPJ (12 alphanumeric chars + 2 numeric check digits). */
export function isValidCnpj(value: string): boolean {
  const chars = normalize(value);
  if (chars.length !== 14 || !/^[A-Z0-9]{12}\d{2}$/.test(chars)) return false;
  if (allSameDigits(chars)) return false;
  return cnpjCheckDigit(chars, 12) === Number(chars[12]) && cnpjCheckDigit(chars, 13) === Number(chars[13]);
}

/** Formats CPF (000.000.000-00) or CNPJ (00.000.000/0000-00) progressively. */
export function formatDocument(value: string): string {
  const chars = normalize(value).slice(0, 14);
  if (/^\d{0,11}$/.test(chars)) {
    return chars
      .replace(/^(\d{3})(\d)/, '$1.$2')
      .replace(/^(\d{3})\.(\d{3})(\d)/, '$1.$2.$3')
      .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
  }
  return chars
    .replace(/^([A-Z0-9]{2})([A-Z0-9])/, '$1.$2')
    .replace(/^([A-Z0-9]{2})\.([A-Z0-9]{3})([A-Z0-9])/, '$1.$2.$3')
    .replace(/^([A-Z0-9]{2})\.([A-Z0-9]{3})\.([A-Z0-9]{3})([A-Z0-9])/, '$1.$2.$3/$4')
    .replace(/([A-Z0-9]{4})([A-Z0-9]{1,2})$/, '$1-$2');
}

export function validateDocument(value: string): DocumentResult {
  const digits = normalize(value);
  const type: DocumentType | null =
    /^\d{11}$/.test(digits) ? 'cpf' : digits.length === 14 ? 'cnpj' : null;
  const valid = type === 'cpf' ? isValidCpf(digits) : type === 'cnpj' ? isValidCnpj(digits) : false;
  return { type, valid, digits, formatted: formatDocument(digits) };
}
