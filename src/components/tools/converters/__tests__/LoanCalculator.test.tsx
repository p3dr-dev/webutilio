import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import LoanCalculator from '../LoanCalculator';

describe('LoanCalculator', () => {
  it('shows the Price metrics by default', () => {
    render(<LoanCalculator lang="pt" />);
    expect(screen.getByText('1ª parcela')).toBeTruthy();
    expect(screen.getByText('Juros totais')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Tabela Price (parcela fixa)' }).getAttribute('aria-pressed')).toBe('true');
  });

  it('switches to SAC and keeps the comparison note', () => {
    render(<LoanCalculator lang="pt" />);
    const sac = screen.getByRole('button', { name: 'SAC (parcela decrescente)' });
    fireEvent.click(sac);
    expect(sac.getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByText(/Juros totais: Price/)).toBeTruthy();
  });

  it('updates when the principal changes', () => {
    render(<LoanCalculator lang="pt" />);
    const before = screen.getAllByText(/^[\d.]+,\d{2}$/).map((el) => el.textContent);
    fireEvent.change(screen.getByLabelText('Valor financiado'), { target: { value: '600000' } });
    const after = screen.getAllByText(/^[\d.]+,\d{2}$/).map((el) => el.textContent);
    expect(after).not.toEqual(before);
  });
});
