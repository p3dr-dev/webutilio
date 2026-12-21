import React, { useMemo, useState } from 'react';
import { useTranslations } from '../../../i18n/utils';
import type { Language } from '../../../data/tools';
import { useToast } from '../../Toast';

type Mode = 'encode' | 'decode';
type Scope = 'special' | 'all';

const SPECIAL_CHARS: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

export const encodeEntities = (input: string, scope: Scope): string => {
  const escaped = input.replace(/[&<>"']/g, (char) => SPECIAL_CHARS[char]);
  if (scope === 'special') return escaped;
  // Every remaining non-ASCII character becomes a numeric entity.
  return Array.from(escaped)
    .map((char) => {
      const code = char.codePointAt(0) ?? 0;
      return code > 127 ? `&#${code};` : char;
    })
    .join('');
};

export const decodeEntities = (input: string): string => {
  // A textarea decodes entities as text without ever executing markup.
  const textarea = document.createElement('textarea');
  textarea.innerHTML = input;
  return textarea.value;
};

const HtmlEntities: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = useTranslations(lang);
  const { showToast } = useToast();
  const [input, setInput] = useState('');
  const [mode, setMode] = useState<Mode>('encode');
  const [scope, setScope] = useState<Scope>('special');

  const output = useMemo(() => {
    if (!input) return '';
    return mode === 'encode' ? encodeEntities(input, scope) : decodeEntities(input);
  }, [input, mode, scope]);

  const handleCopy = async () => {
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output);
      showToast(t('components.htmlEntities.copied'), 'success');
    } catch {
      // clipboard not available
    }
  };

  const handleSwap = () => {
    if (!output) return;
    setInput(output);
    setMode(mode === 'encode' ? 'decode' : 'encode');
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md dark:bg-gray-800">
      <div className="flex gap-2 mb-4" role="group" aria-label={t('components.htmlEntities.modeLabel')}>
        <button
          type="button"
          onClick={() => setMode('encode')}
          aria-pressed={mode === 'encode'}
          className={`flex-1 py-2 rounded-md font-bold transition-colors ${mode === 'encode' ? 'bg-purple-600 text-white' : 'bg-gray-200 dark:bg-gray-700 dark:text-gray-300'}`}
        >
          {t('components.htmlEntities.encode')}
        </button>
        <button
          type="button"
          onClick={() => setMode('decode')}
          aria-pressed={mode === 'decode'}
          className={`flex-1 py-2 rounded-md font-bold transition-colors ${mode === 'decode' ? 'bg-purple-600 text-white' : 'bg-gray-200 dark:bg-gray-700 dark:text-gray-300'}`}
        >
          {t('components.htmlEntities.decode')}
        </button>
      </div>

      {mode === 'encode' && (
        <>
          <label htmlFor="entities-scope" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            {t('components.htmlEntities.scopeLabel')}
          </label>
          <select
            id="entities-scope"
            value={scope}
            onChange={(e) => setScope(e.target.value as Scope)}
            className="w-full mb-4 p-2 border border-gray-300 rounded-md text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
          >
            <option value="special">{t('components.htmlEntities.scopeSpecial')}</option>
            <option value="all">{t('components.htmlEntities.scopeAll')}</option>
          </select>
        </>
      )}

      <label htmlFor="entities-input" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
        {t('components.htmlEntities.inputLabel')}
      </label>
      <textarea
        id="entities-input"
        className="w-full p-3 border border-gray-300 rounded-md font-mono text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
        style={{ resize: 'vertical', minHeight: '8rem' }}
        placeholder={t('components.htmlEntities.inputPlaceholder')}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        spellCheck={false}
      />

      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={handleSwap}
          disabled={!output}
          className="flex-1 bg-gray-200 dark:bg-gray-700 dark:text-gray-300 font-bold py-2 px-4 rounded-md hover:bg-gray-300 dark:hover:bg-gray-600 disabled:opacity-50 transition-colors text-sm"
        >
          {t('components.htmlEntities.swap')}
        </button>
        <button
          type="button"
          onClick={() => setInput('')}
          disabled={!input}
          className="flex-1 bg-gray-200 dark:bg-gray-700 dark:text-gray-300 font-bold py-2 px-4 rounded-md hover:bg-gray-300 dark:hover:bg-gray-600 disabled:opacity-50 transition-colors text-sm"
        >
          {t('components.htmlEntities.clear')}
        </button>
      </div>

      <div className="mt-4">
        <div className="flex justify-between items-center mb-1">
          <label htmlFor="entities-output" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            {t('components.htmlEntities.outputLabel')}
          </label>
          <button
            type="button"
            onClick={handleCopy}
            disabled={!output}
            className="text-xs px-2 py-1 rounded bg-purple-100 text-purple-700 hover:bg-purple-200 disabled:opacity-50 dark:bg-purple-900/30 dark:text-purple-300"
          >
            {t('components.htmlEntities.copy')}
          </button>
        </div>
        <textarea
          id="entities-output"
          readOnly
          className="w-full p-3 border border-gray-200 rounded-md font-mono text-sm bg-gray-50 dark:bg-gray-900 dark:border-gray-700 dark:text-gray-200"
          style={{ resize: 'vertical', minHeight: '8rem' }}
          placeholder={t('components.htmlEntities.outputPlaceholder')}
          value={output}
          spellCheck={false}
        />
      </div>
    </div>
  );
};

export default HtmlEntities;
