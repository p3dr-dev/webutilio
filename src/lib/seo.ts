const BRAND = 'SLIT.IO';

/**
 * Appends the brand to a page title only when the result still fits in a
 * search result snippet (~60 characters). Long titles stay clean instead of
 * being truncated by Google.
 */
export function seoTitle(base: string, brand: string = BRAND, max = 60): string {
  const clean = base.trim();
  if (!clean) return brand;
  return clean.length + 3 + brand.length <= max ? `${clean} - ${brand}` : clean;
}
