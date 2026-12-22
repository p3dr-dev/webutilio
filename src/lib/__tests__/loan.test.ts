import { describe, expect, it } from 'vitest';
import { compareLoans, loan, pricePayment } from '../loan';

describe('pricePayment', () => {
  it('computes the fixed installment', () => {
    // 100.000 at 1% for 12 months
    expect(pricePayment(100000, 0.01, 12)).toBeCloseTo(8884.88, 1);
  });

  it('handles zero interest', () => {
    expect(pricePayment(1200, 0, 12)).toBe(100);
  });

  it('returns zero without months', () => {
    expect(pricePayment(1000, 0.01, 0)).toBe(0);
  });
});

describe('loan', () => {
  const input = { principal: 10000, monthlyRatePercent: 1, months: 10 };

  it('Price keeps the payment constant', () => {
    const result = loan(input, 'price');
    expect(result.schedule).toHaveLength(10);
    expect(result.firstPayment).toBeCloseTo(result.lastPayment, 6);
    expect(result.schedule[9].balance).toBeCloseTo(0, 6);
  });

  it('SAC decreases the payment over time', () => {
    const result = loan(input, 'sac');
    expect(result.firstPayment).toBeGreaterThan(result.lastPayment);
    expect(result.schedule[0].amortization).toBeCloseTo(1000, 6);
    expect(result.schedule[9].balance).toBeCloseTo(0, 6);
  });

  it('SAC pays less total interest than Price', () => {
    const { price, sac } = compareLoans(input);
    expect(sac.totalInterest).toBeLessThan(price.totalInterest);
    expect(sac.firstPayment).toBeGreaterThan(price.firstPayment);
  });

  it('handles invalid input safely', () => {
    const result = loan({ principal: Number.NaN, monthlyRatePercent: -5, months: -1 }, 'price');
    expect(result.schedule).toHaveLength(0);
    expect(result.totalPaid).toBe(0);
  });

  it('caps the schedule length', () => {
    const result = loan({ principal: 1000, monthlyRatePercent: 1, months: 5000 }, 'price');
    expect(result.schedule).toHaveLength(1200);
  });
});
