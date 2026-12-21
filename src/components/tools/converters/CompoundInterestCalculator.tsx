import React, { useMemo, useState } from 'react';
import { useTranslations } from '../../../i18n/utils';
import type { Language } from '../../../data/tools';
import { compoundInterest, yearlySchedule } from '../../../lib/finance';

const toNumber = (raw: string): number => Number(raw.replace(',', '.'));

const localeByLang: Record<Language, string> = {
  pt: 'pt-BR',
  en: 'en-US',
  es: 'es-ES',
  fr: 'fr-FR',
  de: 'de-DE',
  ru: 'ru-RU',
};

const Field: React.FC<{
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  suffix?: string;
}> = ({ id, label, value, onChange, suffix }) => (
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
      {suffix && <span className="text-sm text-gray-500 dark:text-gray-400">{suffix}</span>}
    </div>
  </div>
);

const Metric: React.FC<{ label: string; value: string; tone?: 'purple' | 'green' | 'blue' }> = ({ label, value, tone = 'purple' }) => (
  <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 dark:bg-gray-800 dark:border-gray-700">
    <p className="text-xs uppercase tracking-wider font-bold text-gray-500 dark:text-gray-400">{label}</p>
    <output
      aria-live="polite"
      className={`block mt-1 text-xl font-bold font-mono ${tone === 'green' ? 'text-green-600 dark:text-green-400' : tone === 'blue' ? 'text-blue-600 dark:text-blue-400' : 'text-purple-700 dark:text-purple-400'}`}
    >
      {value}
    </output>
  </div>
);

const CompoundInterestCalculator: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = useTranslations(lang);
  const [values, setValues] = useState({ principal: '1000', contribution: '200', rate: '1', months: '24' });

  const set = (key: keyof typeof values) => (value: string) => setValues((prev) => ({ ...prev, [key]: value }));

  const ready = (raw: string) => raw.trim() !== '' && !Number.isNaN(toNumber(raw));

  const result = useMemo(() => {
    if (!ready(values.rate) || !ready(values.months)) return null;
    return compoundInterest({
      principal: ready(values.principal) ? toNumber(values.principal) : 0,
      monthlyContribution: ready(values.contribution) ? toNumber(values.contribution) : 0,
      monthlyRatePercent: toNumber(values.rate),
      months: toNumber(values.months),
    });
  }, [values]);

  const formatter = new Intl.NumberFormat(localeByLang[lang], { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const money = (value: number) => (Number.isFinite(value) ? formatter.format(value) : '-');
  const years = result ? yearlySchedule(result.schedule) : [];

  return (
    <div className="space-y-5">
      <section className="bg-white p-5 rounded-lg shadow-md dark:bg-gray-800">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Field id="ci-principal" label={t('components.compoundInterest.principalLabel') as string} value={values.principal} onChange={set('principal')} />
          <Field id="ci-contribution" label={t('components.compoundInterest.contributionLabel') as string} value={values.contribution} onChange={set('contribution')} />
          <Field id="ci-rate" label={t('components.compoundInterest.rateLabel') as string} value={values.rate} onChange={set('rate')} suffix="%" />
          <Field id="ci-months" label={t('components.compoundInterest.monthsLabel') as string} value={values.months} onChange={set('months')} />
        </div>
      </section>

      {result && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Metric label={t('components.compoundInterest.finalAmount') as string} value={money(result.finalAmount)} tone="purple" />
            <Metric label={t('components.compoundInterest.totalInvested') as string} value={money(result.totalInvested)} tone="blue" />
            <Metric label={t('components.compoundInterest.totalInterest') as string} value={money(result.totalInterest)} tone="green" />
          </div>

          <section className="bg-white p-5 rounded-lg shadow-md dark:bg-gray-800 overflow-x-auto">
            <h3 className="font-bold text-gray-800 dark:text-gray-100 mb-3">{t('components.compoundInterest.tableTitle')}</h3>
            <table className="w-full text-sm text-left">
              <thead className="text-xs uppercase text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-gray-700">
                <tr>
                  <th scope="col" className="py-2 pr-4">{t('components.compoundInterest.year')}</th>
                  <th scope="col" className="py-2 pr-4">{t('components.compoundInterest.balance')}</th>
                  <th scope="col" className="py-2 pr-4">{t('components.compoundInterest.invested')}</th>
                  <th scope="col" className="py-2">{t('components.compoundInterest.interest')}</th>
                </tr>
              </thead>
              <tbody>
                {years.map((row) => (
                  <tr key={row.month} className="border-b border-gray-100 dark:border-gray-700/50 last:border-0">
                    <td className="py-2 pr-4 font-medium text-gray-700 dark:text-gray-300">{Math.ceil(row.month / 12)}</td>
                    <td className="py-2 pr-4 font-mono text-gray-800 dark:text-gray-200">{money(row.amount)}</td>
                    <td className="py-2 pr-4 font-mono text-gray-600 dark:text-gray-400">{money(row.invested)}</td>
                    <td className="py-2 font-mono text-green-600 dark:text-green-400">{money(row.interest)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </>
      )}
    </div>
  );
};

export default CompoundInterestCalculator;
