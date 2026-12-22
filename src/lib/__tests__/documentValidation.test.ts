import { describe, expect, it } from 'vitest';
import { formatDocument, isValidCnpj, isValidCpf, validateDocument } from '../documentValidation';

describe('isValidCpf', () => {
  it('accepts a valid CPF (with or without mask)', () => {
    expect(isValidCpf('52998224725')).toBe(true);
    expect(isValidCpf('529.982.247-25')).toBe(true);
  });

  it('rejects repeated digits, wrong check digits and wrong length', () => {
    expect(isValidCpf('11111111111')).toBe(false);
    expect(isValidCpf('52998224724')).toBe(false);
    expect(isValidCpf('123')).toBe(false);
  });
});

describe('isValidCnpj', () => {
  it('accepts a valid CNPJ', () => {
    expect(isValidCnpj('11.222.333/0001-81')).toBe(true);
    expect(isValidCnpj('11222333000181')).toBe(true);
  });

  it('rejects repeated digits and wrong check digits', () => {
    expect(isValidCnpj('00000000000000')).toBe(false);
    expect(isValidCnpj('11222333000180')).toBe(false);
  });

  it('accepts the alphanumeric CNPJ format (official example)', () => {
    expect(isValidCnpj('12.ABC.345/01DE-35')).toBe(true);
    expect(isValidCnpj('12abc34501de35')).toBe(true);
    expect(isValidCnpj('12.ABC.345/01DE-34')).toBe(false);
  });
});

describe('formatDocument', () => {
  it('masks CPF and CNPJ progressively', () => {
    expect(formatDocument('52998224725')).toBe('529.982.247-25');
    expect(formatDocument('11222333000181')).toBe('11.222.333/0001-81');
    expect(formatDocument('12345')).toBe('123.45');
    expect(formatDocument('12ABC34501DE35')).toBe('12.ABC.345/01DE-35');
  });
});

describe('validateDocument', () => {
  it('detects the type by length and validates', () => {
    expect(validateDocument('529.982.247-25')).toMatchObject({ type: 'cpf', valid: true });
    expect(validateDocument('11.222.333/0001-81')).toMatchObject({ type: 'cnpj', valid: true });
  });

  it('returns type null for unsupported lengths', () => {
    expect(validateDocument('123')).toMatchObject({ type: null, valid: false });
  });

  it('validates an alphanumeric CNPJ', () => {
    expect(validateDocument('12.ABC.345/01DE-35')).toMatchObject({ type: 'cnpj', valid: true, formatted: '12.ABC.345/01DE-35' });
  });
});
