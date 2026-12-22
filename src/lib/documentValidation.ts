export type DocumentType = 'cpf' | 'cnpj';

export interface DocumentResult {
  /** Detected document type by length, null when the length is neither 11 nor 14. */
  type: DocumentType | null;
  valid: boolean;
  digits: string;
  formatted: string;
}

const onlyDigits = (value: string): string => value.replace(/\D/g, '');

const allSameDigits = (digits: string): boolean => /^(\d)\1+$/.test(digits);

const cpfCheckDigit = (digits: string, length: number): number => {
  let sum = 0;
  for (let i = 0; i < length; i++) sum += Number(digits[i]) * (length + 1 - i);
  const rest = (sum * 10) % 11;
  return rest === 10 ? 0 : rest;
};

const CNPJ_WEIGHTS_1 = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
const CNPJ_WEIGHTS_2 = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];

const cnpjCheckDigit = (digits: string, length: number): number => {
  const weights = length === 12 ? CNPJ_WEIGHTS_1 : CNPJ_WEIGHTS_2;
  let sum = 0;
  for (let i = 0; i < length; i++) sum += Number(digits[i]) * weights[i];
  const rest = sum % 11;
  return rest < 2 ? 0 : 11 - rest;
};

export function isValidCpf(value: string): boolean {
  const digits = onlyDigits(value);
  if (digits.length !== 11 || allSameDigits(digits)) return false;
  return cpfCheckDigit(digits, 9) === Number(digits[9]) && cpfCheckDigit(digits, 10) === Number(digits[10]);
}

export function isValidCnpj(value: string): boolean {
  const digits = onlyDigits(value);
  if (digits.length !== 14 || allSameDigits(digits)) return false;
  return cnpjCheckDigit(digits, 12) === Number(digits[12]) && cnpjCheckDigit(digits, 13) === Number(digits[13]);
}

/** Formats CPF (000.000.000-00) or CNPJ (00.000.000/0000-00); other lengths are returned unchanged. */
export function formatDocument(value: string): string {
  const digits = onlyDigits(value).slice(0, 14);
  if (digits.length <= 11) {
    return digits
      .replace(/^(\d{3})(\d)/, '$1.$2')
      .replace(/^(\d{3})\.(\d{3})(\d)/, '$1.$2.$3')
      .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
  }
  return digits
    .replace(/^(\d{2})(\d)/, '$1.$2')
    .replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3')
    .replace(/^(\d{2})\.(\d{3})\.(\d{3})(\d)/, '$1.$2.$3/$4')
    .replace(/(\d{4})(\d{1,2})$/, '$1-$2');
}

export function validateDocument(value: string): DocumentResult {
  const digits = onlyDigits(value);
  const type: DocumentType | null = digits.length === 11 ? 'cpf' : digits.length === 14 ? 'cnpj' : null;
  const valid = type === 'cpf' ? isValidCpf(digits) : type === 'cnpj' ? isValidCnpj(digits) : false;
  return { type, valid, digits, formatted: formatDocument(digits) };
}
