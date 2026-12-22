export type TableAlignment = 'left' | 'center' | 'right' | 'none';

/** Splits pasted text into rows: one line per row, cells by the delimiter. */
export function parseRows(text: string, delimiter: string): string[][] {
  return text
    .split(/\r?\n/)
    .filter((line) => line.trim() !== '')
    .map((line) => line.split(delimiter).map((cell) => cell.trim()));
}

/** Escapes characters that would break a Markdown table cell. */
const escapeCell = (cell: string): string => cell.replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');

/**
 * Builds a GitHub-flavored Markdown table.
 * The first row is the header; ragged rows are padded to the widest one.
 */
export function toMarkdownTable(rows: string[][], alignment: TableAlignment = 'none'): string {
  const valid = rows.filter((row) => row.some((cell) => cell.trim() !== ''));
  if (valid.length === 0) return '';

  const columns = Math.max(...valid.map((row) => row.length));
  const normalized = valid.map((row) => [...row, ...Array(columns - row.length).fill('')].map(escapeCell));

  const separator =
    alignment === 'none'
      ? Array(columns).fill('---')
      : Array(columns).fill(alignment === 'left' ? ':--' : alignment === 'right' ? '--:' : ':-:');

  const [header, ...body] = normalized;
  return [
    '| ' + header.join(' | ') + ' |',
    '| ' + separator.join(' | ') + ' |',
    ...body.map((row) => '| ' + row.join(' | ') + ' |'),
  ].join('\n');
}
