export interface DateParts {
  years: number;
  months: number;
  days: number;
}

const MS_PER_DAY = 86_400_000;

/** Parses an ISO date (YYYY-MM-DD) as UTC; null for invalid or impossible dates. */
export function parseIsoDate(value: string): Date | null {
  const match = value.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return null;
  const [year, month, day] = [Number(match[1]), Number(match[2]), Number(match[3])];
  const date = new Date(Date.UTC(year, month - 1, day));
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) return null;
  return date;
}

/** Absolute number of days between two ISO dates (timezone-safe, UTC). */
export function daysBetween(a: string, b: string): number | null {
  const first = parseIsoDate(a);
  const second = parseIsoDate(b);
  if (!first || !second) return null;
  return Math.round(Math.abs(second.getTime() - first.getTime()) / MS_PER_DAY);
}

/** Calendar difference (years, months, days) between two ISO dates, always positive. */
export function dateDifference(a: string, b: string): DateParts | null {
  const first = parseIsoDate(a);
  const second = parseIsoDate(b);
  if (!first || !second) return null;
  const [from, to] = first <= second ? [first, second] : [second, first];

  let months = (to.getUTCFullYear() - from.getUTCFullYear()) * 12 + (to.getUTCMonth() - from.getUTCMonth());
  if (to.getUTCDate() < from.getUTCDate()) months -= 1;

  // Anchor: from-date shifted by whole months, clamped to the end of the month.
  const anchorYear = from.getUTCFullYear();
  const anchorMonth = from.getUTCMonth() + months;
  const daysInTargetMonth = new Date(Date.UTC(anchorYear, anchorMonth + 1, 0)).getUTCDate();
  const anchor = Date.UTC(anchorYear, anchorMonth, Math.min(from.getUTCDate(), daysInTargetMonth));

  const days = Math.round((to.getTime() - anchor) / MS_PER_DAY);
  return { years: Math.floor(months / 12), months: months % 12, days };
}

/** Weekdays (Mon-Fri) from the earlier date (inclusive) to the later one (exclusive). */
export function businessDaysBetween(a: string, b: string): number | null {
  const first = parseIsoDate(a);
  const second = parseIsoDate(b);
  if (!first || !second) return null;
  const [from, to] = first <= second ? [first, second] : [second, first];
  let count = 0;
  const cursor = new Date(from.getTime());
  while (cursor < to) {
    const day = cursor.getUTCDay();
    if (day !== 0 && day !== 6) count++;
    cursor.setUTCDate(cursor.getUTCDate() + 1);
  }
  return count;
}

/** Age (years, months, days) on a reference date; null when the birth is after it. */
export function ageOn(birthIso: string, referenceIso: string): DateParts | null {
  const birth = parseIsoDate(birthIso);
  const reference = parseIsoDate(referenceIso);
  if (!birth || !reference || birth > reference) return null;
  return dateDifference(birthIso, referenceIso);
}

/** Days until the next birthday (0 when it is today). */
export function daysToNextBirthday(birthIso: string, referenceIso: string): number | null {
  const birth = parseIsoDate(birthIso);
  const reference = parseIsoDate(referenceIso);
  if (!birth || !reference) return null;
  const at = (year: number) => new Date(Date.UTC(year, birth.getUTCMonth(), birth.getUTCDate()));
  let next = at(reference.getUTCFullYear());
  if (next < reference) next = at(reference.getUTCFullYear() + 1);
  return Math.round((next.getTime() - reference.getTime()) / MS_PER_DAY);
}
