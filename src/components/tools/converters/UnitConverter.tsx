import React, { useMemo, useState } from 'react';
import { useTranslations } from '../../../i18n/utils';
import type { Language } from '../../../data/tools';
import { useToast } from '../../Toast';
import { convert, formatValue, UNITS, UNIT_CATEGORIES, type UnitCategory } from '../../../lib/units';

const UnitConverter: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = useTranslations(lang);
  const { showToast } = useToast();
  const [category, setCategory] = useState<UnitCategory>('length');
  const [from, setFrom] = useState('m');
  const [to, setTo] = useState('km');
  const [value, setValue] = useState('1');

  const units = UNITS[category];

  const changeCategory = (next: UnitCategory) => {
    setCategory(next);
    setFrom(UNITS[next][0].id);
    setTo(UNITS[next][1].id);
  };

  const swap = () => {
    setFrom(to);
    setTo(from);
  };

  const parsed = Number(value.replace(',', '.'));
  const result = useMemo(() => {
    if (value.trim() === '' || Number.isNaN(parsed)) return '';
    try {
      return formatValue(convert(parsed, category, from, to));
    } catch {
      return '';
    }
  }, [parsed, value, category, from, to]);

  const one = useMemo(() => {
    try {
      return formatValue(convert(1, category, from, to));
    } catch {
      return '-';
    }
  }, [category, from, to]);

  const copy = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result);
      showToast(t('components.unitConverter.copied'), 'success');
    } catch {
      // clipboard not available
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md dark:bg-gray-800">
      <div className="flex flex-wrap gap-2 mb-5" role="group" aria-label={t('components.unitConverter.categoryLabel')}>
        {UNIT_CATEGORIES.map((entry) => (
          <button
            key={entry}
            type="button"
            onClick={() => changeCategory(entry)}
            aria-pressed={category === entry}
            className={`px-3 py-1.5 rounded-md text-sm font-semibold transition-colors ${category === entry ? 'bg-purple-600 text-white' : 'bg-gray-200 dark:bg-gray-700 dark:text-gray-300'}`}
          >
            {t(`components.unitConverter.categories.${entry}`)}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label htmlFor="unit-value" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            {t('components.unitConverter.valueLabel')}
          </label>
          <input
            id="unit-value"
            type="text"
            inputMode="decimal"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            className="w-full p-2 border border-gray-300 rounded-md text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
            placeholder="1"
          />
        </div>
        <div className="flex items-end">
          <button
            type="button"
            onClick={swap}
            className="w-full bg-gray-200 dark:bg-gray-700 dark:text-gray-300 font-bold py-2 px-4 rounded-md hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors text-sm"
          >
            ⇄ {t('components.unitConverter.swap')}
          </button>
        </div>
        <div>
          <label htmlFor="unit-from" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            {t('components.unitConverter.fromLabel')}
          </label>
          <select
            id="unit-from"
            value={from}
            onChange={(event) => setFrom(event.target.value)}
            className="w-full p-2 border border-gray-300 rounded-md text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
          >
            {units.map((unit) => (
              <option key={unit.id} value={unit.id}>{unit.id}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="unit-to" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            {t('components.unitConverter.toLabel')}
          </label>
          <select
            id="unit-to"
            value={to}
            onChange={(event) => setTo(event.target.value)}
            className="w-full p-2 border border-gray-300 rounded-md text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
          >
            {units.map((unit) => (
              <option key={unit.id} value={unit.id}>{unit.id}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-md p-4">
        <div className="flex justify-between items-start gap-4">
          <div className="min-w-0">
            <p className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400 mb-1">
              {t('components.unitConverter.resultLabel')}
            </p>
            <output aria-live="polite" className="block text-3xl font-bold text-purple-700 dark:text-purple-400 break-all font-mono">
              {result || '-'}
              {result && <span className="ml-2 text-base font-semibold text-gray-500 dark:text-gray-400">{to}</span>}
            </output>
            <p className="mt-2 text-xs text-gray-500 dark:text-gray-400 font-mono">
              1 {from} = {one} {to}
            </p>
          </div>
          <button
            type="button"
            onClick={copy}
            disabled={!result}
            className="shrink-0 text-xs px-2 py-1 rounded bg-purple-100 text-purple-700 hover:bg-purple-200 disabled:opacity-50 dark:bg-purple-900/30 dark:text-purple-300"
          >
            {t('components.unitConverter.copy')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default UnitConverter;
