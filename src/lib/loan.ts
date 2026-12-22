export type AmortizationSystem = 'price' | 'sac';

export interface LoanInput {
  principal: number;
  monthlyRatePercent: number;
  months: number;
}

export interface LoanRow {
  month: number;
  payment: number;
  interest: number;
  amortization: number;
  balance: number;
}

export interface LoanResult {
  system: AmortizationSystem;
  firstPayment: number;
  lastPayment: number;
  totalPaid: number;
  totalInterest: number;
  schedule: LoanRow[];
}

const MAX_PRINCIPAL = 1e12;
const MAX_MONTHS = 1200;

const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(Number.isFinite(value) ? value : 0, min), max);

/** Fixed installment (Tabela Price / French amortization). */
export function pricePayment(principal: number, monthlyRate: number, months: number): number {
  if (months <= 0) return 0;
  if (monthlyRate === 0) return principal / months;
  return (principal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -months));
}

export function loan({ principal, monthlyRatePercent, months }: LoanInput, system: AmortizationSystem): LoanResult {
  const amount = clamp(principal, 0, MAX_PRINCIPAL);
  const rate = clamp(monthlyRatePercent, 0, 100) / 100;
  const period = Math.floor(clamp(months, 0, MAX_MONTHS));

  const schedule: LoanRow[] = [];
  let balance = amount;
  const fixedPayment = pricePayment(amount, rate, period);
  const amortization = period > 0 ? amount / period : 0;

  for (let month = 1; month <= period; month++) {
    const interest = balance * rate;
    let amort = system === 'price' ? fixedPayment - interest : amortization;
    amort = Math.min(Math.max(amort, 0), balance);
    const payment = amort + interest;
    balance = Math.max(balance - amort, 0);
    schedule.push({ month, payment, interest, amortization: amort, balance });
  }

  const totalPaid = schedule.reduce((sum, row) => sum + row.payment, 0);
  return {
    system,
    firstPayment: schedule[0]?.payment ?? 0,
    lastPayment: schedule[schedule.length - 1]?.payment ?? 0,
    totalPaid,
    totalInterest: totalPaid - amount,
    schedule,
  };
}

/**
 * Compares the two systems for the same loan.
 * SAC starts higher and ends lower; Price keeps the payment constant.
 */
export function compareLoans(input: LoanInput): { price: LoanResult; sac: LoanResult } {
  return { price: loan(input, 'price'), sac: loan(input, 'sac') };
}
