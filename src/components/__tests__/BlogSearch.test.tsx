import { beforeEach, describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import BlogSearch from '../BlogSearch';

const addCard = (terms: string) => {
  const card = document.createElement('div');
  card.setAttribute('data-blog-card', '');
  card.setAttribute('data-search-terms', terms);
  document.body.appendChild(card);
  return card;
};

describe('BlogSearch', () => {
  let jsonCard: HTMLElement;
  let qrCard: HTMLElement;

  beforeEach(() => {
    document.body.innerHTML = '';
    jsonCard = addCard('json formatter validate api');
    qrCard = addCard('qr code generator wifi pix');
  });

  const renderSearch = () =>
    render(<BlogSearch placeholder="Search articles..." noResultsText="No articles found." clearText="Clear" />);

  it('shows only cards matching the query', () => {
    renderSearch();
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'json' } });
    expect(jsonCard.style.display).toBe('');
    expect(qrCard.style.display).toBe('none');
  });

  it('restores all cards when the query is cleared', () => {
    renderSearch();
    const input = screen.getByRole('searchbox');
    fireEvent.change(input, { target: { value: 'pix' } });
    expect(jsonCard.style.display).toBe('none');
    fireEvent.change(input, { target: { value: '' } });
    expect(jsonCard.style.display).toBe('');
    expect(qrCard.style.display).toBe('');
  });

  it('shows the empty state when nothing matches', () => {
    renderSearch();
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'zzz' } });
    expect(screen.getByText('No articles found.')).toBeTruthy();
  });
});
