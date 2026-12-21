import React, { useMemo, useState } from 'react';
import { useTranslations } from '../../../i18n/utils';
import type { Language } from '../../../data/tools';
import { useToast } from '../../Toast';

type Mode = 'encode' | 'decode';
type Scope = 'component' | 'uri';

const UrlEncoder: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = useTranslations(lang);
  const { showToast } = useToast();
  const [input, setInput] = useState('');
  const [mode, setMode] = useState<Mode>('encode');
  const [scope, setScope] = useState<Scope>('component');

  const { output, error } = useMemo(() => {
    if (!input) return { output: '', error: '' };
    try {
      if (mode === 'encode') {
        return {
          output: scope === 'component' ? encodeURIComponent(input) : encodeURI(input),
          error: '',
        };
      }
      return {
        output: scope === 'component' ? decodeURIComponent(input) : decodeURI(input),
        error: '',
      };
    } catch {
      return { output: '', error: t('components.urlEncoder.error') as string };
    }
  }, [input, mode, scope, t]);

  const handleCopy = async () => {
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output);
      showToast(t('components.urlEncoder.copied'), 'success');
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
      <div className="flex gap-2 mb-4" role="group" aria-label={t('components.urlEncoder.modeLabel')}>
        <button
          type="button"
          onClick={() => setMode('encode')}
          aria-pressed={mode === 'encode'}
          className={`flex-1 py-2 rounded-md font-bold transition-colors ${mode === 'encode' ? 'bg-purple-600 text-white' : 'bg-gray-200 dark:bg-gray-700 dark:text-gray-300'}`}
        >
          {t('components.urlEncoder.encode')}
        </button>
        <button
          type="button"
          onClick={() => setMode('decode')}
          aria-pressed={mode === 'decode'}
          className={`flex-1 py-2 rounded-md font-bold transition-colors ${mode === 'decode' ? 'bg-purple-600 text-white' : 'bg-gray-200 dark:bg-gray-700 dark:text-gray-300'}`}
        >
          {t('components.urlEncoder.decode')}
        </button>
      </div>

      <label htmlFor="url-scope" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
        {t('components.urlEncoder.scopeLabel')}
      </label>
      <select
        id="url-scope"
        value={scope}
        onChange={(e) => setScope(e.target.value as Scope)}
        className="w-full mb-4 p-2 border border-gray-300 rounded-md text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
      >
        <option value="component">{t('components.urlEncoder.scopeComponent')}</option>
        <option value="uri">{t('components.urlEncoder.scopeFull')}</option>
      </select>

      <label htmlFor="url-input" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
        {t('components.urlEncoder.inputLabel')}
      </label>
      <textarea
        id="url-input"
        className="w-full p-3 border border-gray-300 rounded-md font-mono text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
        style={{ resize: 'vertical', minHeight: '8rem' }}
        placeholder={t('components.urlEncoder.inputPlaceholder')}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        spellCheck={false}
      />

      {error && (
        <p role="alert" className="mt-2 text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      )}

      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={handleSwap}
          disabled={!output}
          className="flex-1 bg-gray-200 dark:bg-gray-700 dark:text-gray-300 font-bold py-2 px-4 rounded-md hover:bg-gray-300 dark:hover:bg-gray-600 disabled:opacity-50 transition-colors text-sm"
        >
          {t('components.urlEncoder.swap')}
        </button>
        <button
          type="button"
          onClick={() => setInput('')}
          disabled={!input}
          className="flex-1 bg-gray-200 dark:bg-gray-700 dark:text-gray-300 font-bold py-2 px-4 rounded-md hover:bg-gray-300 dark:hover:bg-gray-600 disabled:opacity-50 transition-colors text-sm"
        >
          {t('components.urlEncoder.clear')}
        </button>
      </div>

      <div className="mt-4">
        <div className="flex justify-between items-center mb-1">
          <label htmlFor="url-output" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            {t('components.urlEncoder.outputLabel')}
          </label>
          <button
            type="button"
            onClick={handleCopy}
            disabled={!output}
            className="text-xs px-2 py-1 rounded bg-purple-100 text-purple-700 hover:bg-purple-200 disabled:opacity-50 dark:bg-purple-900/30 dark:text-purple-300"
          >
            {t('components.urlEncoder.copy')}
          </button>
        </div>
        <textarea
          id="url-output"
          readOnly
          className="w-full p-3 border border-gray-200 rounded-md font-mono text-sm bg-gray-50 dark:bg-gray-900 dark:border-gray-700 dark:text-gray-200"
          style={{ resize: 'vertical', minHeight: '8rem' }}
          placeholder={t('components.urlEncoder.outputPlaceholder')}
          value={output}
          spellCheck={false}
        />
      </div>
    </div>
  );
};

export default UrlEncoder;
