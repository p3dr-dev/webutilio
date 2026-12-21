export type UnitCategory =
  | 'length'
  | 'mass'
  | 'temperature'
  | 'area'
  | 'volume'
  | 'speed'
  | 'time'
  | 'data';

export interface UnitDef {
  /** Symbol shown in the UI (mostly language-neutral). */
  id: string;
  /** Multiplier to the category base unit (unused for temperature). */
  factor: number;
}

export const UNIT_CATEGORIES: UnitCategory[] = [
  'length',
  'mass',
  'temperature',
  'area',
  'volume',
  'speed',
  'time',
  'data',
];

export const UNITS: Record<UnitCategory, UnitDef[]> = {
  length: [
    { id: 'm', factor: 1 },
    { id: 'km', factor: 1000 },
    { id: 'cm', factor: 0.01 },
    { id: 'mm', factor: 0.001 },
    { id: 'in', factor: 0.0254 },
    { id: 'ft', factor: 0.3048 },
    { id: 'yd', factor: 0.9144 },
    { id: 'mi', factor: 1609.344 },
    { id: 'nmi', factor: 1852 },
  ],
  mass: [
    { id: 'kg', factor: 1 },
    { id: 'g', factor: 0.001 },
    { id: 'mg', factor: 0.000001 },
    { id: 't', factor: 1000 },
    { id: 'lb', factor: 0.45359237 },
    { id: 'oz', factor: 0.028349523125 },
    { id: 'st', factor: 6.35029318 },
  ],
  temperature: [
    { id: '°C', factor: 1 },
    { id: '°F', factor: 1 },
    { id: 'K', factor: 1 },
  ],
  area: [
    { id: 'm²', factor: 1 },
    { id: 'km²', factor: 1000000 },
    { id: 'cm²', factor: 0.0001 },
    { id: 'ha', factor: 10000 },
    { id: 'ft²', factor: 0.09290304 },
    { id: 'in²', factor: 0.00064516 },
    { id: 'ac', factor: 4046.8564224 },
    { id: 'mi²', factor: 2589988.110336 },
  ],
  volume: [
    { id: 'L', factor: 1 },
    { id: 'mL', factor: 0.001 },
    { id: 'm³', factor: 1000 },
    { id: 'gal', factor: 3.785411784 },
    { id: 'qt', factor: 0.946352946 },
    { id: 'pt', factor: 0.473176473 },
    { id: 'fl oz', factor: 0.0295735295625 },
    { id: 'cup', factor: 0.2365882365 },
  ],
  speed: [
    { id: 'm/s', factor: 1 },
    { id: 'km/h', factor: 1 / 3.6 },
    { id: 'mph', factor: 0.44704 },
    { id: 'kn', factor: 0.514444 },
    { id: 'ft/s', factor: 0.3048 },
  ],
  time: [
    { id: 's', factor: 1 },
    { id: 'ms', factor: 0.001 },
    { id: 'min', factor: 60 },
    { id: 'h', factor: 3600 },
    { id: 'd', factor: 86400 },
    { id: 'wk', factor: 604800 },
  ],
  data: [
    { id: 'B', factor: 1 },
    { id: 'KB', factor: 1000 },
    { id: 'MB', factor: 1000000 },
    { id: 'GB', factor: 1000000000 },
    { id: 'TB', factor: 1000000000000 },
    { id: 'KiB', factor: 1024 },
    { id: 'MiB', factor: 1048576 },
    { id: 'GiB', factor: 1073741824 },
    { id: 'TiB', factor: 1099511627776 },
  ],
};

const toCelsius = (value: number, from: string): number => {
  if (from === '°F') return ((value - 32) * 5) / 9;
  if (from === 'K') return value - 273.15;
  return value;
};

const fromCelsius = (celsius: number, to: string): number => {
  if (to === '°F') return (celsius * 9) / 5 + 32;
  if (to === 'K') return celsius + 273.15;
  return celsius;
};

/** Converts a value between two units of the same category. */
export function convert(value: number, category: UnitCategory, from: string, to: string): number {
  if (!Number.isFinite(value)) return Number.NaN;
  if (category === 'temperature') return fromCelsius(toCelsius(value, from), to);
  const units = UNITS[category];
  const fromUnit = units.find((unit) => unit.id === from);
  const toUnit = units.find((unit) => unit.id === to);
  if (!fromUnit || !toUnit) throw new Error('unknown unit');
  return (value * fromUnit.factor) / toUnit.factor;
}

/**
 * Human-readable number: keeps up to 6 significant decimals, trims zeros and
 * switches to exponential notation for very small or very large values.
 */
export function formatValue(value: number): string {
  if (!Number.isFinite(value)) return '-';
  if (value === 0) return '0';
  const abs = Math.abs(value);
  if (abs < 1e-6 || abs >= 1e15) return value.toExponential(6).replace(/\.?0+e/, 'e');
  const rounded = Number(value.toPrecision(10));
  return String(rounded);
}
