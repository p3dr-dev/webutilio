import React, { useState } from 'react';
import { useTranslations } from '../../../i18n/utils';
import type { Language } from '../../../data/tools';
import { convertFrom, type SupportedBase } from '../../../lib/numberBase';

const BaseConverter: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = useTranslations(lang);
  const [value, setValue] = useState('255');
  const [base, setBase] = useState<SupportedBase>(10);

  const result = convertFrom(value, base);

  const outputs: Array<{ id: keyof NonNullable<typeof result>; label: string; base: SupportedBase }> = [
    { id: 'binary', label: t('components.baseConverter.base2') as string, base: 2 },
    { id: 'octal', label: t('components.baseConverter.base8') as string, base: 8 },
    { id: 'decimal', label: t('components.baseConverter.base10') as string, base: 10 },
    { id: 'hexadecimal', label: t('components.baseConverter.base16') as string, base: 16 },
  ];

  return (
    <div className="bg-white p-6 rounded-lg shadow-md dark:bg-gray-800 max-w-xl mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-3 items-end">
        <div>
          <label htmlFor="base-input" className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
            {t('components.baseConverter.label')}
          </label>
          <input
            id="base-input"
            type="text"
            inputMode="text"
            autoComplete="off"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder={t('components.baseConverter.placeholder')}
            className="w-full p-3 border border-gray-300 rounded-md font-mono focus:ring-2 focus:ring-purple-500 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
          />
        </div>
        <div>
          <label htmlFor="base-select" className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
            {t('components.baseConverter.inputBase')}
          </label>
          <select
            id="base-select"
            value={base}
            onChange={(event) => setBase(Number(event.target.value) as SupportedBase)}
            className="p-3 border border-gray-300 rounded-md text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
          >
            <option value={2}>2</option>
            <option value={8}>8</option>
            <option value={10}>10</option>
            <option value={16}>16</option>
          </select>
        </div>
      </div>

      {result ? (
        <dl className="mt-6 space-y-2">
          {outputs.map((item) => (
            <div key={item.id} className="flex items-center justify-between gap-3 border-b border-gray-100 dark:border-gray-700 py-2 last:border-0">
              <dt className="text-xs uppercase font-bold tracking-wider text-gray-500 dark:text-gray-400">
                {item.label} <span className="font-mono normal-case">({item.base})</span>
              </dt>
              <dd className="font-mono text-sm text-gray-800 dark:text-gray-200 break-all text-right">{result[item.id]}</dd>
            </div>
          ))}
        </dl>
      ) : (
        <p className="mt-6 text-sm text-red-600 dark:text-red-400">{t('components.baseConverter.invalid')}</p>
      )}
    </div>
  );
};

export default BaseConverter;
