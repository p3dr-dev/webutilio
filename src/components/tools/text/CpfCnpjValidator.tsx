import React, { useState } from 'react';
import { useTranslations } from '../../../i18n/utils';
import type { Language } from '../../../data/tools';
import { formatDocument, validateDocument } from '../../../lib/documentValidation';

const CpfCnpjValidator: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = useTranslations(lang);
  const [value, setValue] = useState('');

  const result = value.trim().length > 0 ? validateDocument(value) : null;
  const status = (() => {
    if (!result) return null;
    if (!result.type) return { tone: 'neutral' as const, text: t('components.cpfCnpj.digitsHint') as string };
    if (result.valid) {
      return {
        tone: 'valid' as const,
        text: result.type === 'cpf' ? (t('components.cpfCnpj.validCpf') as string) : (t('components.cpfCnpj.validCnpj') as string),
      };
    }
    return {
      tone: 'invalid' as const,
      text: result.type === 'cpf' ? (t('components.cpfCnpj.invalidCpf') as string) : (t('components.cpfCnpj.invalidCnpj') as string),
    };
  })();

  return (
    <div className="bg-white p-6 rounded-lg shadow-md dark:bg-gray-800 max-w-xl mx-auto">
      <label htmlFor="doc-input" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
        {t('components.cpfCnpj.label')}
      </label>
      <input
        id="doc-input"
        type="text"
        inputMode="numeric"
        autoComplete="off"
        className="w-full p-4 border border-gray-300 rounded-md font-mono text-lg focus:ring-2 focus:ring-purple-500 transition-shadow dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
        placeholder={t('components.cpfCnpj.placeholder')}
        value={value}
        onChange={(event) => setValue(formatDocument(event.target.value))}
        aria-describedby="doc-status"
      />

      <div id="doc-status" aria-live="polite" className="mt-4 min-h-[2.5rem]">
        {status && (
          <p
            className={
              status.tone === 'valid'
                ? 'text-green-600 dark:text-green-400 font-bold'
                : status.tone === 'invalid'
                  ? 'text-red-600 dark:text-red-400 font-bold'
                  : 'text-gray-500 dark:text-gray-400 text-sm'
            }
          >
            {status.tone === 'valid' ? '✓ ' : status.tone === 'invalid' ? '✕ ' : ''}
            {status.text}
          </p>
        )}
      </div>

      {result?.type && (
        <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">{t('components.cpfCnpj.hint')}</p>
      )}
    </div>
  );
};

export default CpfCnpjValidator;
