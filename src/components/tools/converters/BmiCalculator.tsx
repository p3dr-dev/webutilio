import React, { useState } from 'react';
import { useTranslations } from '../../../i18n/utils';
import type { Language } from '../../../data/tools';
import { bmi, healthyWeightRange } from '../../../lib/bmi';

const toNumber = (raw: string): number => Number(raw.replace(',', '.'));

const Field: React.FC<{ id: string; label: string; value: string; onChange: (value: string) => void; suffix: string }> = ({
  id,
  label,
  value,
  onChange,
  suffix,
}) => (
  <div>
    <label htmlFor={id} className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
      {label}
    </label>
    <div className="flex items-center gap-2">
      <input
        id={id}
        type="text"
        inputMode="decimal"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full p-2 border border-gray-300 rounded-md text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
      />
      <span className="text-sm text-gray-500 dark:text-gray-400">{suffix}</span>
    </div>
  </div>
);

const BmiCalculator: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = useTranslations(lang);
  const [weight, setWeight] = useState('70');
  const [height, setHeight] = useState('175');

  const ready = (raw: string) => raw.trim() !== '' && !Number.isNaN(toNumber(raw));
  const result = ready(weight) && ready(height) ? bmi(toNumber(weight), toNumber(height)) : null;
  const range = ready(height) ? healthyWeightRange(toNumber(height)) : null;

  const tone = result
    ? result.category === 'normal'
      ? 'text-green-600 dark:text-green-400'
      : result.category === 'underweight' || result.category === 'overweight'
        ? 'text-yellow-600 dark:text-yellow-400'
        : 'text-red-600 dark:text-red-400'
    : '';

  return (
    <div className="bg-white p-6 rounded-lg shadow-md dark:bg-gray-800 max-w-xl mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field id="bmi-weight" label={t('components.bmi.weightLabel') as string} value={weight} onChange={setWeight} suffix="kg" />
        <Field id="bmi-height" label={t('components.bmi.heightLabel') as string} value={height} onChange={setHeight} suffix="cm" />
      </div>

      <div className="mt-6 text-center">
        <p className="text-xs uppercase tracking-wider font-bold text-gray-500 dark:text-gray-400">{t('components.bmi.resultLabel')}</p>
        <output aria-live="polite" className="block text-5xl font-black text-purple-700 dark:text-purple-400 mt-1">
          {result ? result.bmi.toFixed(1) : '-'}
        </output>
        {result && (
          <p className={`mt-2 font-bold ${tone}`}>{t(`components.bmi.categories.${result.category}`)}</p>
        )}
        {range && (
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            {t('components.bmi.healthyRange')}: <strong>{range.min.toFixed(1)} - {range.max.toFixed(1)} kg</strong>
          </p>
        )}
      </div>

      <p className="mt-6 text-xs text-gray-500 dark:text-gray-400 border-t border-gray-100 dark:border-gray-700 pt-4">
        {t('components.bmi.disclaimer')}
      </p>
    </div>
  );
};

export default BmiCalculator;
