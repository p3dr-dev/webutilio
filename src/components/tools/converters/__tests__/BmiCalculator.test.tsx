import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import BmiCalculator from '../BmiCalculator';

describe('BmiCalculator', () => {
  it('shows the BMI and its classification', () => {
    render(<BmiCalculator lang="pt" />);
    fireEvent.change(screen.getByLabelText('Peso'), { target: { value: '70' } });
    fireEvent.change(screen.getByLabelText('Altura'), { target: { value: '175' } });
    expect(screen.getByText('22.9')).toBeTruthy();
    expect(screen.getByText('Peso normal')).toBeTruthy();
  });

  it('shows the healthy weight range for the height', () => {
    render(<BmiCalculator lang="pt" />);
    fireEvent.change(screen.getByLabelText('Altura'), { target: { value: '170' } });
    expect(screen.getByText(/53.5 - 72.0 kg/)).toBeTruthy();
  });

  it('classifies obesity for high values', () => {
    render(<BmiCalculator lang="pt" />);
    fireEvent.change(screen.getByLabelText('Peso'), { target: { value: '105' } });
    fireEvent.change(screen.getByLabelText('Altura'), { target: { value: '170' } });
    expect(screen.getByText('Obesidade grau II')).toBeTruthy();
  });
});
