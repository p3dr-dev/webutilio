export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface Bounds {
  width: number;
  height: number;
}

/** Keeps a rectangle fully inside the bounds, preserving its size when possible. */
export function clampRect(rect: Rect, bounds: Bounds): Rect {
  const w = Math.max(1, Math.min(rect.w, bounds.width));
  const h = Math.max(1, Math.min(rect.h, bounds.height));
  return {
    x: Math.max(0, Math.min(rect.x, bounds.width - w)),
    y: Math.max(0, Math.min(rect.y, bounds.height - h)),
    w,
    h,
  };
}

/** A centered rectangle with the given aspect ratio (w / h), as large as fits. */
export function centeredRect(bounds: Bounds, ratio: number | null): Rect {
  if (!ratio || ratio <= 0) {
    const w = Math.round(bounds.width * 0.8);
    const h = Math.round(bounds.height * 0.8);
    return { x: Math.round((bounds.width - w) / 2), y: Math.round((bounds.height - h) / 2), w, h };
  }
  let w = bounds.width;
  let h = Math.round(w / ratio);
  if (h > bounds.height) {
    h = bounds.height;
    w = Math.round(h * ratio);
  }
  return { x: Math.round((bounds.width - w) / 2), y: Math.round((bounds.height - h) / 2), w, h };
}

/**
 * Adapts a rectangle to an aspect ratio (w / h), anchored at its top-left
 * corner, then clamps it into the bounds. A null ratio leaves it untouched.
 */
export function applyAspect(rect: Rect, ratio: number | null, bounds: Bounds): Rect {
  if (!ratio || ratio <= 0) return clampRect(rect, bounds);
  let w = rect.w;
  let h = Math.round(w / ratio);
  if (rect.y + h > bounds.height) {
    h = bounds.height - rect.y;
    w = Math.round(h * ratio);
  }
  if (rect.x + w > bounds.width) {
    w = bounds.width - rect.x;
    h = Math.round(w / ratio);
  }
  return clampRect({ ...rect, w, h }, bounds);
}

/** Converts a point from displayed coordinates to source-image coordinates. */
export function toSource(value: number, displaySize: number, sourceSize: number): number {
  if (displaySize <= 0) return 0;
  return Math.round((value / displaySize) * sourceSize);
}
