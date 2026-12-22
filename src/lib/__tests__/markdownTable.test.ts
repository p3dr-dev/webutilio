import { describe, expect, it } from 'vitest';
import { parseRows, toMarkdownTable } from '../markdownTable';

describe('parseRows', () => {
  it('splits lines and trims cells', () => {
    expect(parseRows('a, b\nc ,d', ',')).toEqual([['a', 'b'], ['c', 'd']]);
  });

  it('ignores empty lines and supports tabs', () => {
    expect(parseRows('x\ty\n\nz\tw\n', '\t')).toEqual([['x', 'y'], ['z', 'w']]);
  });
});

describe('toMarkdownTable', () => {
  const rows = [['Nome', 'Idade'], ['Ana', '30'], ['Bruno', '25']];

  it('builds a GFM table', () => {
    expect(toMarkdownTable(rows)).toBe('| Nome | Idade |\n| --- | --- |\n| Ana | 30 |\n| Bruno | 25 |');
  });

  it('applies alignment to the separator', () => {
    expect(toMarkdownTable(rows, 'center')).toContain('| :-: | :-: |');
    expect(toMarkdownTable(rows, 'right')).toContain('| --: | --: |');
    expect(toMarkdownTable(rows, 'left')).toContain('| :-- | :-- |');
  });

  it('escapes pipes and flattens newlines in cells', () => {
    expect(toMarkdownTable([['a|b', 'c\nd']])).toBe('| a\\|b | c d |\n| --- | --- |');
  });

  it('pads ragged rows to the widest one', () => {
    expect(toMarkdownTable([['a'], ['b', 'c']])).toBe('| a |  |\n| --- | --- |\n| b | c |');
  });

  it('returns an empty string without content', () => {
    expect(toMarkdownTable([])).toBe('');
    expect(toMarkdownTable([[''], ['  ']])).toBe('');
  });
});
