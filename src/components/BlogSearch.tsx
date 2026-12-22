import React, { useCallback, useEffect, useState } from 'react';

interface Props {
  placeholder: string;
  noResultsText: string;
  clearText: string;
}

/**
 * Filters the blog cards already rendered by Astro (data-blog-card).
 * Client-side only: no index is shipped, the DOM is the index.
 */
export default function BlogSearch({ placeholder, noResultsText, clearText }: Props) {
  const [term, setTerm] = useState('');
  const [matchCount, setMatchCount] = useState<number | null>(null);

  const filter = useCallback((value: string) => {
    const query = value.toLowerCase().trim();
    const cards = document.querySelectorAll<HTMLElement>('[data-blog-card]');
    let visible = 0;
    cards.forEach((card) => {
      const haystack = (card.dataset.searchTerms || '').toLowerCase();
      const show = !query || haystack.includes(query);
      card.style.display = show ? '' : 'none';
      if (show) visible++;
    });
    setMatchCount(query ? visible : null);
  }, []);

  useEffect(() => {
    filter(term);
  }, [term, filter]);

  return (
    <div className="mx-auto w-full max-w-2xl px-4 mb-10">
      <div className="relative group">
        <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
          <svg className="w-5 h-5 text-gray-400 group-focus-within:text-purple-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0" />
          </svg>
        </div>
        <input
          type="search"
          className="block w-full rounded-2xl border-gray-200 bg-white py-4 pl-12 pr-4 text-gray-900 placeholder-gray-400 shadow-sm focus:border-purple-500 focus:ring-purple-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder-gray-500 transition-all hover:shadow-md"
          placeholder={placeholder}
          value={term}
          onChange={(event) => setTerm(event.target.value)}
          aria-label={placeholder}
        />
        {term && (
          <button
            onClick={() => setTerm('')}
            className="absolute inset-y-0 right-0 flex items-center pr-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
            aria-label={clearText}
            type="button"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {matchCount === 0 && (
        <div className="mt-6 text-center text-gray-500 dark:text-gray-400">
          <p>{noResultsText}</p>
          <button onClick={() => setTerm('')} className="mt-3 text-sm text-purple-600 hover:text-purple-700 font-medium hover:underline" type="button">
            {clearText}
          </button>
        </div>
      )}
    </div>
  );
}
