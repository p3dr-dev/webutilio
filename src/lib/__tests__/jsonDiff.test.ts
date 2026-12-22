import { describe, expect, it } from 'vitest';
import { diffJson, flatten, parseJsonText } from '../jsonDiff';

describe('flatten', () => {
  it('maps nested paths to leaf values', () => {
    const map = flatten({ a: 1, b: { c: [2, 3] }, d: {} });
    expect([...map.keys()]).toEqual(['a', 'b.c.0', 'b.c.1', 'd']);
    expect(map.get('b.c.1')).toBe(3);
  });
});

describe('diffJson', () => {
  it('detects added, removed and changed paths', () => {
    const diffs = diffJson({ a: 1, b: 2, c: { d: 3 } }, { a: 1, b: 5, c: { d: 3 }, e: true });
    expect(diffs).toEqual([
      { path: 'b', type: 'changed', before: 2, after: 5 },
      { path: 'e', type: 'added', after: true },
    ]);
  });

  it('detects removed keys and array length changes', () => {
    const diffs = diffJson({ list: [1, 2, 3], gone: 'x' }, { list: [1, 2] });
    expect(diffs).toEqual([
      { path: 'gone', type: 'removed', before: 'x' },
      { path: 'list.2', type: 'removed', before: 3 },
    ]);
  });

  it('treats type changes as changes', () => {
    expect(diffJson({ v: 1 }, { v: '1' })).toEqual([{ path: 'v', type: 'changed', before: 1, after: '1' }]);
  });

  it('returns nothing for equal documents', () => {
    expect(diffJson({ a: [1, { b: 2 }] }, { a: [1, { b: 2 }] })).toEqual([]);
  });
});

describe('parseJsonText', () => {
  it('parses valid JSON and reports errors', () => {
    expect(parseJsonText('{"a":1}')).toEqual({ value: { a: 1 } });
    expect('error' in parseJsonText('{a:1}')).toBe(true);
  });
});
