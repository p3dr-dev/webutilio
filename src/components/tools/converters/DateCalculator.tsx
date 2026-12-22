import React, { useState } from 'react';
import { useTranslations } from '../../../i18n/utils';
import type { Language } from '../../../data/tools';
import { businessDaysBetween, dateDifference, daysBetween } from '../../../lib/dates';

const DateCalculator: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = useTranslations(lang);
  const today = new Date().toISOString().slice(0, 10);
  const [start, setStart] = useState('2000-01-01');
  const [end, setEnd] = useState(today);

  const days = daysBetween(start, end);
  const parts = dateDifference(start, end);
  const weeks = days !== null ? Math.floor(days / 7) : null;
  const businessDays = businessDaysBetween(start, end);

  const fieldClass =
    'w-full p-2 border border-gray-300 rounded-md text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200';

  return (
    <div className="bg-white p-6 rounded-lg shadow-md dark:bg-gray-800 max-w-xl mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="date-start" className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
            {t('components.dateCalculator.startLabel')}
          </label>
          <input id="date-start" type="date" className={fieldClass} value={start} onChange={(e) => setStart(e.target.value)} />
        </div>
        <div>
          <label htmlFor="date-end" className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
            {t('components.dateCalculator.endLabel')}
          </label>
          <input id="date-end" type="date" className={fieldClass} value={end} onChange={(e) => setEnd(e.target.value)} />
        </div>
      </div>

      <div className="mt-6 space-y-3">
        <div className="flex items-baseline justify-between border-b border-gray-100 dark:border-gray-700 pb-2">
          <span className="text-sm text-gray-500 dark:text-gray-400">{t('components.dateCalculator.daysLabel')}</span>
          <output aria-live="polite" className="text-2xl font-bold font-mono text-purple-700 dark:text-purple-400">
            {days !== null ? days : '-'}
          </output>
        </div>
        <div className="flex items-baseline justify-between border-b border-gray-100 dark:border-gray-700 pb-2">
          <span className="text-sm text-gray-500 dark:text-gray-400">{t('components.dateCalculator.weeksLabel')}</span>
          <output className="text-lg font-bold font-mono text-blue-600 dark:text-blue-400">{weeks !== null ? weeks : '-'}</output>
        </div>
        <div className="flex items-baseline justify-between border-b border-gray-100 dark:border-gray-700 pb-2">
          <span className="text-sm text-gray-500 dark:text-gray-400">{t('components.dateCalculator.businessDaysLabel')}</span>
          <output className="text-lg font-bold font-mono text-green-600 dark:text-green-400">{businessDays !== null ? businessDays : '-'}</output>
        </div>
        <div className="flex items-baseline justify-between">
          <span className="text-sm text-gray-500 dark:text-gray-400">{t('components.dateCalculator.partsLabel')}</span>
          <output className="text-lg font-bold text-gray-800 dark:text-gray-200">
            {parts
              ? `${parts.years}${t('components.dateCalculator.yearsShort')} ${parts.months}${t('components.dateCalculator.monthsShort')} ${parts.days}${t('components.dateCalculator.daysShort')}`
              : '-'}
          </output>
        </div>
      </div>
    </div>
  );
};

export default DateCalculator;
