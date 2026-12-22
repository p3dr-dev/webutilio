import React, { useState, useEffect, useCallback } from 'react';
import { tools, type Language } from '../data/tools';

interface Props {
  initialQuery?: string;
  placeholder: string;
  noResultsText: string;
  clearText: string;
  lang: Language;
  feedbackUrl: string;
  noResultsFeedbackText: string;
}

interface ToolCardInfo {
  id: string;
  slug: string;
  icon: string;
  keywords: string[];
}

export default function HomeSearch({ initialQuery = '', placeholder, noResultsText, clearText, lang, feedbackUrl, noResultsFeedbackText }: Props) {
  const [searchTerm, setSearchTerm] = useState(initialQuery);
  const [matchCount, setMatchCount] = useState<number | null>(null);

  // Build searchable index from tools data
  const toolIndex: ToolCardInfo[] = tools.map(tool => ({
    id: tool.id,
    slug: tool.slugs[lang],
    icon: tool.icon,
    keywords: tool.keywords,
  }));

  // Search and filter tool cards by querying the DOM directly
  const handleSearch = useCallback((term: string) => {
    const normalizedTerm = term.toLowerCase().trim();

    // Keep the URL shareable: /pt/?q=json
    try {
      const url = new URL(window.location.href);
      if (term) url.searchParams.set('q', term);
      else url.searchParams.delete('q');
      window.history.replaceState(null, '', url.toString());
    } catch {
      // history unavailable
    }

    // Find all tool card elements rendered by Astro
    const cards = document.querySelectorAll<HTMLElement>('[data-tool-card]');

    if (!normalizedTerm) {
      // Show all cards
      cards.forEach(card => { card.style.display = ''; });
      setMatchCount(null);
      return;
    }

    let count = 0;
    cards.forEach(card => {
      // Prefer data-search-terms from the Astro component, fall back to index
      const searchTerms = card.dataset.searchTerms || '';
      const toolId = card.dataset.toolId || '';
      const tool = toolIndex.find(t => t.id === toolId);
      const indexTerms = tool
        ? [tool.id, tool.icon, ...tool.keywords].join(' ').toLowerCase()
        : '';
      const haystack = (searchTerms + ' ' + indexTerms).toLowerCase();

      if (haystack.includes(normalizedTerm)) {
        card.style.display = '';
        count++;
      } else {
        card.style.display = 'none';
      }
    });

    // Hide category sections that end up with no visible card.
    document.querySelectorAll<HTMLElement>('[data-tool-section]').forEach((section) => {
      const hasVisible = [...section.querySelectorAll<HTMLElement>('[data-tool-card]')].some(
        (card) => card.style.display !== 'none'
      );
      section.style.display = hasVisible ? '' : 'none';
    });

    setMatchCount(count);
  }, [toolIndex]);

  useEffect(() => {
    handleSearch(searchTerm);
  }, [searchTerm, handleSearch]);

  return (
    <div className="mx-auto w-full max-w-2xl px-4 mb-12">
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
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          aria-label={placeholder}
        />
        {searchTerm && (
          <button
            onClick={() => setSearchTerm('')}
            className="absolute inset-y-0 right-0 flex items-center pr-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
            aria-label={clearText}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {matchCount !== null && matchCount === 0 && (
        <div className="mt-8 text-center animate-fade-in">
          <div className="inline-block p-4 rounded-full bg-gray-100 dark:bg-gray-800 mb-4">
            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <p className="text-gray-500 dark:text-gray-400">{noResultsText}</p>
          <button 
            onClick={() => setSearchTerm('')}
            className="mt-4 text-sm text-purple-600 hover:text-purple-700 font-medium hover:underline"
          >
            {clearText}
          </button>
          <a 
            href={feedbackUrl}
            className="mt-3 inline-flex items-center gap-2 px-4 py-2 bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors text-sm font-medium"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {noResultsFeedbackText}
          </a>
        </div>
      )}
    </div>
  );
}
