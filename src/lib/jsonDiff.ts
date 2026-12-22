export type DiffType = 'added' | 'removed' | 'changed';

export interface JsonDiff {
  path: string;
  type: DiffType;
  before?: unknown;
  after?: unknown;
}

/** Flattens nested objects/arrays into a path -> value map (arrays use numeric keys). */
export function flatten(value: unknown, prefix = ''): Map<string, unknown> {
  const out = new Map<string, unknown>();
  const walk = (current: unknown, path: string) => {
    if (current !== null && typeof current === 'object') {
      const entries: Array<[string, unknown]> = Array.isArray(current)
        ? current.map((item, index) => [String(index), item])
        : Object.entries(current as Record<string, unknown>);
      if (entries.length === 0) out.set(path || '$', current);
      for (const [key, child] of entries) walk(child, path ? `${path}.${key}` : key);
      return;
    }
    out.set(path || '$', current);
  };
  walk(value, prefix);
  return out;
}

const same = (a: unknown, b: unknown): boolean => JSON.stringify(a) === JSON.stringify(b);

/** Structural diff between two parsed JSON values. */
export function diffJson(a: unknown, b: unknown): JsonDiff[] {
  const left = flatten(a);
  const right = flatten(b);
  const diffs: JsonDiff[] = [];

  for (const [path, before] of left) {
    if (!right.has(path)) diffs.push({ path, type: 'removed', before });
    else if (!same(before, right.get(path))) diffs.push({ path, type: 'changed', before, after: right.get(path) });
  }
  for (const [path, after] of right) {
    if (!left.has(path)) diffs.push({ path, type: 'added', after });
  }
  return diffs.sort((x, y) => x.path.localeCompare(y.path));
}

/** Parses JSON text; returns the value or an error message. */
export function parseJsonText(text: string): { value: unknown } | { error: string } {
  try {
    return { value: JSON.parse(text) };
  } catch (error) {
    return { error: (error as Error).message };
  }
}
