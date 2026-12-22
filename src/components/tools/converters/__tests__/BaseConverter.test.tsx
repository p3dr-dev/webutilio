import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import BaseConverter from '../BaseConverter';

describe('BaseConverter', () => {
  it('converts the default decimal value into all bases', () => {
    render(<BaseConverter lang="pt" />);
    expect(screen.getByText('11111111')).toBeTruthy();
    expect(screen.getByText('377')).toBeTruthy();
    expect(screen.getByText('ff')).toBeTruthy();
  });

  it('reads the value in the chosen input base', () => {
    render(<BaseConverter lang="pt" />);
    fireEvent.change(screen.getByLabelText('Número'), { target: { value: 'ff' } });
    fireEvent.change(screen.getByLabelText('Base de entrada'), { target: { value: '16' } });
    expect(screen.getByText('255')).toBeTruthy();
  });

  it('shows an error for an invalid digit', () => {
    render(<BaseConverter lang="pt" />);
    fireEvent.change(screen.getByLabelText('Número'), { target: { value: '102' } });
    fireEvent.change(screen.getByLabelText('Base de entrada'), { target: { value: '2' } });
    expect(screen.getByText('Número inválido para a base escolhida.')).toBeTruthy();
  });
});
