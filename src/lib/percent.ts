/** X% of Y. */
export function percentOf(percent: number, value: number): number {
  return (percent / 100) * value;
}

/** How many percent `part` represents of `whole`. NaN when whole is 0. */
export function whatPercent(part: number, whole: number): number {
  if (whole === 0) return Number.NaN;
  return (part / whole) * 100;
}

/** Percent change going from `from` to `to`. NaN when from is 0. */
export function percentChange(from: number, to: number): number {
  if (from === 0) return Number.NaN;
  return ((to - from) / from) * 100;
}

/** Applies a percentage to a value: 200 with 10 becomes 220, with -10 becomes 180. */
export function applyPercent(value: number, percent: number): number {
  return value * (1 + percent / 100);
}
