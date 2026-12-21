import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import PercentageCalculator from '../PercentageCalculator';

const renderTool = () => render(<PercentageCalculator lang="en" />);

describe('PercentageCalculator', () => {
  it('computes the default percentage of a value', () => {
    renderTool();
    // 20% of 150
    expect(screen.getAllByRole('status')[0]).toHaveTextContent('30');
  });

  it('computes what percent a part is of the whole', () => {
    renderTool();
    // 30 of 150
    expect(screen.getAllByRole('status')[1]).toHaveTextContent('20');
  });

  it('computes the percent change', () => {
    renderTool();
    // 150 -> 180
    expect(screen.getAllByRole('status')[2]).toHaveTextContent('+20');
  });

  it('applies a percentage', () => {
    renderTool();
    // 200 + 10%
    expect(screen.getAllByRole('status')[3]).toHaveTextContent('220');
  });

  it('updates the result while typing', () => {
    renderTool();
    fireEvent.change(screen.getAllByLabelText('Percentage (%)')[0], { target: { value: '50' } });
    expect(screen.getAllByRole('status')[0]).toHaveTextContent('75');
  });

  it('accepts comma as decimal separator', () => {
    renderTool();
    fireEvent.change(screen.getAllByLabelText('Percentage (%)')[0], { target: { value: '12,5' } });
    expect(screen.getAllByRole('status')[0]).toHaveTextContent('18.75');
  });

  it('shows a dash for invalid input', () => {
    renderTool();
    fireEvent.change(screen.getAllByLabelText('Percentage (%)')[0], { target: { value: '' } });
    expect(screen.getAllByRole('status')[0]).toHaveTextContent('-');
  });
});
