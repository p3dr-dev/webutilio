import React, { useState } from 'react';
import { useTranslations } from '../../../i18n/utils';
import type { Language } from '../../../data/tools';
import { decimalHours, formatDuration, payFor, workedMinutes } from '../../../lib/workHours';

const localeByLang: Record<Language, string> = {
  pt: 'pt-BR',
  en: 'en-US',
  es: 'es-ES',
  fr: 'fr-FR',
  de: 'de-DE',
  ru: 'ru-RU',
};

const toNumber = (raw: string): number => Number(raw.replace(',', '.'));

const Field: React.FC<{ id: string; label: string; value: string; onChange: (value: string) => void; placeholder?: string; suffix?: string }> = ({
  id,
  label,
  value,
  onChange,
  placeholder,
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
        inputMode={suffix === 'R$' ? 'decimal' : 'text'}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className="w-full p-2 border border-gray-300 rounded-md text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
      />
      {suffix && <span className="text-sm text-gray-500 dark:text-gray-400">{suffix}</span>}
    </div>
  </div>
);

const Metric: React.FC<{ label: string; value: string; tone?: 'purple' | 'blue' | 'green' }> = ({ label, value, tone = 'purple' }) => (
  <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 dark:bg-gray-800 dark:border-gray-700">
    <p className="text-xs uppercase tracking-wider font-bold text-gray-500 dark:text-gray-400">{label}</p>
    <output className={`block mt-1 text-xl font-bold font-mono ${tone === 'green' ? 'text-green-600 dark:text-green-400' : tone === 'blue' ? 'text-blue-600 dark:text-blue-400' : 'text-purple-700 dark:text-purple-400'}`}>
      {value}
    </output>
  </div>
);

const WorkHoursCalculator: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = useTranslations(lang);
  const [start, setStart] = useState('09:00');
  const [end, setEnd] = useState('18:00');
  const [pause, setPause] = useState('60');
  const [rate, setRate] = useState('20');

  const minutes = workedMinutes(start, end, toNumber(pause) || 0);
  const formatter = new Intl.NumberFormat(localeByLang[lang], { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const pay = minutes !== null && !Number.isNaN(toNumber(rate)) ? payFor(minutes, toNumber(rate)) : null;

  return (
    <div className="space-y-5">
      <section className="bg-white p-5 rounded-lg shadow-md dark:bg-gray-800">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Field id="wh-start" label={t('components.workHours.startLabel') as string} value={start} onChange={setStart} placeholder="09:00" />
          <Field id="wh-end" label={t('components.workHours.endLabel') as string} value={end} onChange={setEnd} placeholder="18:00" />
          <Field id="wh-break" label={t('components.workHours.breakLabel') as string} value={pause} onChange={setPause} suffix="min" />
          <Field id="wh-rate" label={t('components.workHours.rateLabel') as string} value={rate} onChange={setRate} suffix="R$" />
        </div>
        <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">{t('components.workHours.hint')}</p>
      </section>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Metric label={t('components.workHours.totalLabel') as string} value={minutes !== null ? formatDuration(minutes) : '-'} tone="purple" />
        <Metric label={t('components.workHours.decimalLabel') as string} value={minutes !== null ? formatter.format(decimalHours(minutes)) : '-'} tone="blue" />
        <Metric label={t('components.workHours.payLabel') as string} value={pay !== null ? formatter.format(pay) : '-'} tone="green" />
      </div>
    </div>
  );
};

export default WorkHoursCalculator;
