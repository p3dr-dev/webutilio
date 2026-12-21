export interface CompoundInterestInput {
  principal: number;
  monthlyContribution?: number;
  monthlyRatePercent: number;
  months: number;
}

export interface CompoundMonth {
  month: number;
  amount: number;
  invested: number;
  interest: number;
}

export interface CompoundInterestResult {
  finalAmount: number;
  totalInvested: number;
  totalInterest: number;
  schedule: CompoundMonth[];
}

const MAX_AMOUNT = 1e15;
const MAX_MONTHS = 1200;

const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(Number.isFinite(value) ? value : 0, min), max);

/**
 * Compound interest with optional monthly contributions (contribution at the
 * end of each month). The rate is a monthly percentage, e.g. 1 means 1% a month.
 */
export function compoundInterest({
  principal,
  monthlyContribution = 0,
  monthlyRatePercent,
  months,
}: CompoundInterestInput): CompoundInterestResult {
  const initial = clamp(principal, 0, MAX_AMOUNT);
  const contribution = clamp(monthlyContribution, 0, MAX_AMOUNT);
  const rate = clamp(monthlyRatePercent, -99, 100) / 100;
  const period = Math.floor(clamp(months, 0, MAX_MONTHS));

  let amount = initial;
  let invested = initial;
  const schedule: CompoundMonth[] = [];

  for (let month = 1; month <= period; month++) {
    amount = Math.min(amount * (1 + rate) + contribution, MAX_AMOUNT);
    invested = Math.min(invested + contribution, MAX_AMOUNT);
    schedule.push({ month, amount, invested, interest: amount - invested });
  }

  return {
    finalAmount: amount,
    totalInvested: invested,
    totalInterest: amount - invested,
    schedule,
  };
}

/** Keeps only the last month of each year (plus the final month) for display. */
export function yearlySchedule(schedule: CompoundMonth[]): CompoundMonth[] {
  return schedule.filter((row) => row.month % 12 === 0 || row.month === schedule.length);
}
