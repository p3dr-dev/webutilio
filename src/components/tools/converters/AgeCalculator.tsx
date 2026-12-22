import React, { useState } from 'react';
import { useTranslations } from '../../../i18n/utils';
import type { Language } from '../../../data/tools';
import { ageOn, daysBetween, daysToNextBirthday } from '../../../lib/dates';

const AgeCalculator: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = useTranslations(lang);
  const today = new Date().toISOString().slice(0, 10);
  const [birth, setBirth] = useState('2000-01-01');
  const [reference, setReference] = useState(today);

  const age = ageOn(birth, reference);
  const totalDays = daysBetween(birth, reference);
  const nextBirthday = daysToNextBirthday(birth, reference);

  const fieldClass =
    'w-full p-2 border border-gray-300 rounded-md text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200';

  return (
    <div className="bg-white p-6 rounded-lg shadow-md dark:bg-gray-800 max-w-xl mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="age-birth" className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
            {t('components.ageCalculator.birthLabel')}
          </label>
          <input id="age-birth" type="date" className={fieldClass} value={birth} onChange={(e) => setBirth(e.target.value)} />
        </div>
        <div>
          <label htmlFor="age-reference" className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
            {t('components.ageCalculator.referenceLabel')}
          </label>
          <input id="age-reference" type="date" className={fieldClass} value={reference} onChange={(e) => setReference(e.target.value)} />
        </div>
      </div>

      <div className="mt-6 text-center">
        <p className="text-xs uppercase tracking-wider font-bold text-gray-500 dark:text-gray-400">{t('components.ageCalculator.resultLabel')}</p>
        <output aria-live="polite" className="block text-3xl sm:text-4xl font-black text-purple-700 dark:text-purple-400 mt-1">
          {age
            ? `${age.years}${t('components.ageCalculator.yearsShort')} ${age.months}${t('components.ageCalculator.monthsShort')} ${age.days}${t('components.ageCalculator.daysShort')}`
            : '-'}
        </output>
      </div>

      <dl className="mt-6 space-y-2">
        <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-700 pb-2">
          <dt className="text-sm text-gray-500 dark:text-gray-400">{t('components.ageCalculator.totalDays')}</dt>
          <dd className="font-mono font-bold text-gray-800 dark:text-gray-200">{totalDays !== null ? totalDays : '-'}</dd>
        </div>
        <div className="flex items-center justify-between">
          <dt className="text-sm text-gray-500 dark:text-gray-400">{t('components.ageCalculator.nextBirthday')}</dt>
          <dd className="font-mono font-bold text-gray-800 dark:text-gray-200">{nextBirthday !== null ? nextBirthday : '-'}</dd>
        </div>
      </dl>
    </div>
  );
};

export default AgeCalculator;
