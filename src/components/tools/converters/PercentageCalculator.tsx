import React, { useState } from 'react';
import { useTranslations } from '../../../i18n/utils';
import type { Language } from '../../../data/tools';
import { applyPercent, percentChange, percentOf, whatPercent } from '../../../lib/percent';

const toNumber = (raw: string): number => Number(raw.replace(',', '.'));

const format = (value: number, suffix = ''): string => {
  if (!Number.isFinite(value)) return '-';
  return `${Number(value.toPrecision(12))}${suffix}`;
};

const Field: React.FC<{
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
}> = ({ id, label, value, onChange }) => (
  <div>
    <label htmlFor={id} className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
      {label}
    </label>
    <input
      id={id}
      type="text"
      inputMode="decimal"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className="w-full p-2 border border-gray-300 rounded-md text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
    />
  </div>
);

const Result: React.FC<{ label: string; value: string; tone?: 'up' | 'down' }> = ({ label, value, tone }) => (
  <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
    {label}:{' '}
    <output
      aria-live="polite"
      className={`text-xl font-bold font-mono ${tone === 'up' ? 'text-green-600 dark:text-green-400' : tone === 'down' ? 'text-red-600 dark:text-red-400' : 'text-purple-700 dark:text-purple-400'}`}
    >
      {value}
    </output>
  </p>
);

const Card: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <section className="bg-white p-5 rounded-lg shadow-md dark:bg-gray-800">
    <h3 className="font-bold text-gray-800 dark:text-gray-100 mb-3">{title}</h3>
    {children}
  </section>
);

const PercentageCalculator: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = useTranslations(lang);
  const [values, setValues] = useState({
    ofPercent: '20',
    ofValue: '150',
    whatPart: '30',
    whatWhole: '150',
    changeFrom: '150',
    changeTo: '180',
    applyValue: '200',
    applyPercent: '10',
  });

  const set = (key: keyof typeof values) => (value: string) => setValues((prev) => ({ ...prev, [key]: value }));

  const ready = (raw: string) => raw.trim() !== '' && !Number.isNaN(toNumber(raw));

  const percentLabel = t('components.percentage.percentLabel') as string;
  const valueLabel = t('components.percentage.valueLabel') as string;
  const resultLabel = t('components.percentage.resultLabel') as string;

  const ofResult = ready(values.ofPercent) && ready(values.ofValue) ? percentOf(toNumber(values.ofPercent), toNumber(values.ofValue)) : Number.NaN;
  const whatResult = ready(values.whatPart) && ready(values.whatWhole) ? whatPercent(toNumber(values.whatPart), toNumber(values.whatWhole)) : Number.NaN;
  const changeResult = ready(values.changeFrom) && ready(values.changeTo) ? percentChange(toNumber(values.changeFrom), toNumber(values.changeTo)) : Number.NaN;
  const applyResult = ready(values.applyValue) && ready(values.applyPercent) ? applyPercent(toNumber(values.applyValue), toNumber(values.applyPercent)) : Number.NaN;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      <Card title={t('components.percentage.ofTitle')}>
        <div className="grid grid-cols-2 gap-3">
          <Field id="percent-of-percent" label={percentLabel} value={values.ofPercent} onChange={set('ofPercent')} />
          <Field id="percent-of-value" label={valueLabel} value={values.ofValue} onChange={set('ofValue')} />
        </div>
        <Result label={resultLabel} value={format(ofResult)} />
      </Card>

      <Card title={t('components.percentage.whatTitle')}>
        <div className="grid grid-cols-2 gap-3">
          <Field id="percent-what-part" label={t('components.percentage.partLabel') as string} value={values.whatPart} onChange={set('whatPart')} />
          <Field id="percent-what-whole" label={t('components.percentage.wholeLabel') as string} value={values.whatWhole} onChange={set('whatWhole')} />
        </div>
        <Result label={resultLabel} value={format(whatResult, ' %')} />
      </Card>

      <Card title={t('components.percentage.changeTitle')}>
        <div className="grid grid-cols-2 gap-3">
          <Field id="percent-change-from" label={t('components.percentage.fromLabel') as string} value={values.changeFrom} onChange={set('changeFrom')} />
          <Field id="percent-change-to" label={t('components.percentage.toLabel') as string} value={values.changeTo} onChange={set('changeTo')} />
        </div>
        <Result
          label={resultLabel}
          value={Number.isFinite(changeResult) ? `${changeResult > 0 ? '+' : ''}${format(changeResult, ' %')}` : '-'}
          tone={changeResult > 0 ? 'up' : changeResult < 0 ? 'down' : undefined}
        />
      </Card>

      <Card title={t('components.percentage.applyTitle')}>
        <div className="grid grid-cols-2 gap-3">
          <Field id="percent-apply-value" label={valueLabel} value={values.applyValue} onChange={set('applyValue')} />
          <Field id="percent-apply-percent" label={percentLabel} value={values.applyPercent} onChange={set('applyPercent')} />
        </div>
        <Result label={resultLabel} value={format(applyResult)} />
      </Card>
    </div>
  );
};

export default PercentageCalculator;
