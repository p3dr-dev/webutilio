const MINUTES_IN_DAY = 24 * 60;

/** Parses "HH:MM" (or "H:MM") into minutes since midnight; null when invalid. */
export function parseTime(value: string): number | null {
  const match = value.trim().match(/^(\d{1,2}):(\d{2})$/);
  if (!match) return null;
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  if (hours > 23 || minutes > 59) return null;
  return hours * 60 + minutes;
}

/**
 * Minutes worked between two clock times, minus the break.
 * When the end is earlier than the start the shift is assumed to cross midnight.
 */
export function workedMinutes(start: string, end: string, breakMinutes = 0): number | null {
  const startMinutes = parseTime(start);
  const endMinutes = parseTime(end);
  if (startMinutes === null || endMinutes === null) return null;
  const raw = (endMinutes - startMinutes + MINUTES_IN_DAY) % MINUTES_IN_DAY;
  const pause = Number.isFinite(breakMinutes) ? Math.max(breakMinutes, 0) : 0;
  return Math.max(raw - pause, 0);
}

/** "8h 30min" (or "45min" when under an hour). */
export function formatDuration(minutes: number): string {
  const safe = Number.isFinite(minutes) ? Math.max(Math.round(minutes), 0) : 0;
  const hours = Math.floor(safe / 60);
  const rest = safe % 60;
  if (hours === 0) return `${rest}min`;
  return rest === 0 ? `${hours}h` : `${hours}h ${rest}min`;
}

export function decimalHours(minutes: number): number {
  return Number.isFinite(minutes) ? Math.round((minutes / 60) * 100) / 100 : 0;
}

export function payFor(minutes: number, hourlyRate: number): number {
  const rate = Number.isFinite(hourlyRate) ? Math.max(hourlyRate, 0) : 0;
  return Math.round(decimalHours(minutes) * rate * 100) / 100;
}
