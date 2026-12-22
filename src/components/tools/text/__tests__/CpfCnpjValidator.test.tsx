import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import CpfCnpjValidator from '../CpfCnpjValidator';

describe('CpfCnpjValidator', () => {
  it('formats the input while typing', () => {
    render(<CpfCnpjValidator lang="pt" />);
    const input = screen.getByLabelText('CPF ou CNPJ') as HTMLInputElement;
    fireEvent.change(input, { target: { value: '52998224725' } });
    expect(input.value).toBe('529.982.247-25');
  });

  it('accepts a valid CPF', () => {
    render(<CpfCnpjValidator lang="pt" />);
    fireEvent.change(screen.getByLabelText('CPF ou CNPJ'), { target: { value: '52998224725' } });
    expect(screen.getByText(/CPF válido/)).toBeTruthy();
  });

  it('rejects repeated digits', () => {
    render(<CpfCnpjValidator lang="pt" />);
    fireEvent.change(screen.getByLabelText('CPF ou CNPJ'), { target: { value: '11111111111' } });
    expect(screen.getByText(/CPF inválido/)).toBeTruthy();
  });

  it('accepts an alphanumeric CNPJ', () => {
    render(<CpfCnpjValidator lang="pt" />);
    fireEvent.change(screen.getByLabelText('CPF ou CNPJ'), { target: { value: '12ABC34501DE35' } });
    expect(screen.getByText(/CNPJ válido/)).toBeTruthy();
  });
});
