export type BmiCategory = 'underweight' | 'normal' | 'overweight' | 'obesity1' | 'obesity2' | 'obesity3';

export interface BmiResult {
  bmi: number;
  category: BmiCategory;
}

const MAX_WEIGHT = 1000;
const MAX_HEIGHT = 300;

const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(Number.isFinite(value) ? value : 0, min), max);

/** WHO adult classification. */
export function classifyBmi(value: number): BmiCategory {
  if (value < 18.5) return 'underweight';
  if (value < 25) return 'normal';
  if (value < 30) return 'overweight';
  if (value < 35) return 'obesity1';
  if (value < 40) return 'obesity2';
  return 'obesity3';
}

/**
 * Body Mass Index: weight (kg) / height (m)^2.
 * Returns null when weight or height is not usable.
 */
export function bmi(weightKg: number, heightCm: number): BmiResult | null {
  const weight = clamp(weightKg, 0, MAX_WEIGHT);
  const height = clamp(heightCm, 0, MAX_HEIGHT);
  if (weight <= 0 || height <= 0) return null;
  const meters = height / 100;
  const value = weight / (meters * meters);
  return { bmi: Math.round(value * 10) / 10, category: classifyBmi(value) };
}

/** Healthy weight range (WHO normal BMI) for a given height. */
export function healthyWeightRange(heightCm: number): { min: number; max: number } | null {
  const height = clamp(heightCm, 0, MAX_HEIGHT);
  if (height <= 0) return null;
  const meters = height / 100;
  return {
    min: Math.round(18.5 * meters * meters * 10) / 10,
    max: Math.round(24.9 * meters * meters * 10) / 10,
  };
}
