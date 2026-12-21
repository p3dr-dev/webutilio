import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import HtmlEntities, { decodeEntities, encodeEntities } from '../HtmlEntities';
import { ToastProvider } from '../../../Toast';

describe('encodeEntities', () => {
  it('escapes the five special characters', () => {
    expect(encodeEntities('<a href="x">Tom & Jerry\'s</a>', 'special')).toBe(
      '&lt;a href=&quot;x&quot;&gt;Tom &amp; Jerry&#39;s&lt;/a&gt;'
    );
  });

  it('escapes non-ASCII as numeric entities in full mode', () => {
    expect(encodeEntities('café', 'all')).toBe('caf&#233;');
  });

  it('does not double-escape ampersands of generated entities', () => {
    expect(encodeEntities('&', 'all')).toBe('&amp;');
  });
});

describe('decodeEntities', () => {
  it('decodes named and numeric entities', () => {
    expect(decodeEntities('&lt;b&gt; caf&eacute; &amp; &#39;ok&#39;')).toBe("<b> café & 'ok'");
  });

  it('leaves unknown entities untouched', () => {
    expect(decodeEntities('&zzz;')).toBe('&zzz;');
  });

  it('does not execute markup', () => {
    expect(decodeEntities('&lt;script&gt;alert(1)&lt;/script&gt;')).toBe('<script>alert(1)</script>');
  });
});

describe('HtmlEntities tool', () => {
  const renderTool = () =>
    render(
      <ToastProvider>
        <HtmlEntities lang="en" />
      </ToastProvider>
    );

  it('updates the output as the user types', () => {
    renderTool();
    fireEvent.change(screen.getByLabelText('Input'), { target: { value: '<p>hi</p>' } });
    expect((screen.getByLabelText('Result') as HTMLTextAreaElement).value).toBe('&lt;p&gt;hi&lt;/p&gt;');
  });

  it('decodes when switching mode and swapping', () => {
    renderTool();
    fireEvent.change(screen.getByLabelText('Input'), { target: { value: '&amp;' } });
    fireEvent.click(screen.getByRole('button', { name: 'Swap' }));
    expect((screen.getByLabelText('Input') as HTMLTextAreaElement).value).toBe('&amp;amp;');
  });
});
