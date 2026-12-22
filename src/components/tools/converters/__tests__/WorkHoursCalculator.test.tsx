import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import WorkHoursCalculator from '../WorkHoursCalculator';

describe('WorkHoursCalculator', () => {
  it('shows the default shift total, decimal hours and pay', () => {
    render(<WorkHoursCalculator lang="pt" />);
    expect(screen.getByText('8h')).toBeTruthy();
    expect(screen.getByText('8,00')).toBeTruthy();
    expect(screen.getByText('160,00')).toBeTruthy();
  });

  it('subtracts a longer break', () => {
    render(<WorkHoursCalculator lang="pt" />);
    fireEvent.change(screen.getByLabelText('Intervalo'), { target: { value: '120' } });
    expect(screen.getByText('7h')).toBeTruthy();
  });

  it('handles overnight shifts', () => {
    render(<WorkHoursCalculator lang="pt" />);
    fireEvent.change(screen.getByLabelText('Entrada'), { target: { value: '22:00' } });
    fireEvent.change(screen.getByLabelText('Saída'), { target: { value: '06:00' } });
    fireEvent.change(screen.getByLabelText('Intervalo'), { target: { value: '0' } });
    expect(screen.getByText('8h')).toBeTruthy();
  });
});
