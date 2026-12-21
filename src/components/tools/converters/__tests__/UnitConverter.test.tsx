import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import UnitConverter from '../UnitConverter';
import { ToastProvider } from '../../../Toast';

const renderTool = () =>
  render(
    <ToastProvider>
      <UnitConverter lang="en" />
    </ToastProvider>
  );

describe('UnitConverter', () => {
  it('converts the default value (1 m to km)', () => {
    renderTool();
    expect(screen.getByRole('status')).toHaveTextContent('0.001');
  });

  it('updates the result when the value changes', () => {
    renderTool();
    fireEvent.change(screen.getByLabelText('Value'), { target: { value: '2500' } });
    expect(screen.getByRole('status')).toHaveTextContent('2.5');
  });

  it('supports comma as decimal separator', () => {
    renderTool();
    fireEvent.change(screen.getByLabelText('Value'), { target: { value: '1,5' } });
    expect(screen.getByRole('status')).toHaveTextContent('0.0015');
  });

  it('switches category and resets the units', () => {
    renderTool();
    fireEvent.click(screen.getByRole('button', { name: 'Temperature' }));
    fireEvent.change(screen.getByLabelText('Value'), { target: { value: '100' } });
    // default pair for temperature is °C -> °F
    expect(screen.getByRole('status')).toHaveTextContent('212');
  });

  it('swaps the units', () => {
    renderTool();
    fireEvent.click(screen.getByRole('button', { name: /Swap/ }));
    fireEvent.change(screen.getByLabelText('Value'), { target: { value: '1' } });
    // now km -> m
    expect(screen.getByRole('status')).toHaveTextContent('1000');
  });
});
