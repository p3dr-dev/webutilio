import React, { useMemo, useState } from 'react';
import { useTranslations } from '../../../i18n/utils';
import type { Language } from '../../../data/tools';
import { compareLoans, type AmortizationSystem } from '../../../lib/loan';

const localeByLang: Record<Language, string> = {
  pt: 'pt-BR',
  en: 'en-US',
  es: 'es-ES',
  fr: 'fr-FR',
  de: 'de-DE',
  ru: 'ru-RU',
};

const toNumber = (raw: string): number => Number(raw.replace(',', '.'));

const Field: React.FC<{ id: string; label: string; value: string; onChange: (value: string) => void; suffix?: string }> = ({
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
      {suffix && <span className="text-sm text-gray-500 dark:text-gray-400">{suffix}</span>}
    </div>
  </div>
);

const Metric: React.FC<{ label: string; value: string; tone?: 'purple' | 'blue' | 'green' | 'red' }> = ({ label, value, tone = 'purple' }) => (
  <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 dark:bg-gray-800 dark:border-gray-700">
    <p className="text-xs uppercase tracking-wider font-bold text-gray-500 dark:text-gray-400">{label}</p>
    <output className={`block mt-1 text-lg font-bold font-mono ${tone === 'green' ? 'text-green-600 dark:text-green-400' : tone === 'blue' ? 'text-blue-600 dark:text-blue-400' : tone === 'red' ? 'text-red-600 dark:text-red-400' : 'text-purple-700 dark:text-purple-400'}`}>
      {value}
    </output>
  </div>
);

const LoanCalculator: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = useTranslations(lang);
  const [principal, setPrincipal] = useState('300000');
  const [rate, setRate] = useState('0.8');
  const [months, setMonths] = useState('360');
  const [system, setSystem] = useState<AmortizationSystem>('price');

  const ready = (raw: string) => raw.trim() !== '' && !Number.isNaN(toNumber(raw));

  const result = useMemo(() => {
    if (!ready(principal) || !ready(rate) || !ready(months)) return null;
    return compareLoans({
      principal: toNumber(principal),
      monthlyRatePercent: toNumber(rate),
      months: toNumber(months),
    });
  }, [principal, rate, months]);

  const formatter = new Intl.NumberFormat(localeByLang[lang], { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const money = (value: number) => (Number.isFinite(value) ? formatter.format(value) : '-');

  const selected = result ? result[system] : null;
  const rows = selected
    ? selected.schedule.filter((row) => row.month % 12 === 0 || row.month === selected.schedule.length)
    : [];

  const systems: Array<{ id: AmortizationSystem; label: string }> = [
    { id: 'price', label: t('components.loan.priceLabel') as string },
    { id: 'sac', label: t('components.loan.sacLabel') as string },
  ];

  return (
    <div className="space-y-5">
      <section className="bg-white p-5 rounded-lg shadow-md dark:bg-gray-800">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Field id="loan-principal" label={t('components.loan.principalLabel') as string} value={principal} onChange={setPrincipal} />
          <Field id="loan-rate" label={t('components.loan.rateLabel') as string} value={rate} onChange={setRate} suffix="%" />
          <Field id="loan-months" label={t('components.loan.monthsLabel') as string} value={months} onChange={setMonths} />
        </div>

        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label={t('components.loan.systemLabel') as string}>
          {systems.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={system === item.id}
              onClick={() => setSystem(item.id)}
              className={`px-4 py-2 rounded-full text-sm font-bold transition-colors ${
                system === item.id
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </section>

      {selected && result && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Metric label={t('components.loan.firstPayment') as string} value={money(selected.firstPayment)} tone="purple" />
            <Metric label={t('components.loan.lastPayment') as string} value={money(selected.lastPayment)} tone="blue" />
            <Metric label={t('components.loan.totalInterest') as string} value={money(selected.totalInterest)} tone="red" />
            <Metric label={t('components.loan.totalPaid') as string} value={money(selected.totalPaid)} tone="green" />
          </div>

          <p className="text-sm text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-800/60 border border-gray-100 dark:border-gray-700 rounded-lg p-4">
            {t('components.loan.compare')
              .replace('{price}', money(result.price.totalInterest))
              .replace('{sac}', money(result.sac.totalInterest))}
          </p>

          <section className="bg-white p-5 rounded-lg shadow-md dark:bg-gray-800 overflow-x-auto">
            <h3 className="font-bold text-gray-800 dark:text-gray-100 mb-3">{t('components.loan.tableTitle')}</h3>
            <table className="w-full text-sm text-left">
              <thead className="text-xs uppercase text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-gray-700">
                <tr>
                  <th scope="col" className="py-2 pr-4">{t('components.loan.year')}</th>
                  <th scope="col" className="py-2 pr-4">{t('components.loan.payment')}</th>
                  <th scope="col" className="py-2 pr-4">{t('components.loan.interest')}</th>
                  <th scope="col" className="py-2 pr-4">{t('components.loan.amortization')}</th>
                  <th scope="col" className="py-2">{t('components.loan.balance')}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.month} className="border-b border-gray-100 dark:border-gray-700/50 last:border-0">
                    <td className="py-2 pr-4 font-medium text-gray-700 dark:text-gray-300">{Math.ceil(row.month / 12)}</td>
                    <td className="py-2 pr-4 font-mono text-gray-800 dark:text-gray-200">{money(row.payment)}</td>
                    <td className="py-2 pr-4 font-mono text-red-600 dark:text-red-400">{money(row.interest)}</td>
                    <td className="py-2 pr-4 font-mono text-gray-600 dark:text-gray-400">{money(row.amortization)}</td>
                    <td className="py-2 font-mono text-gray-800 dark:text-gray-200">{money(row.balance)}</td>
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

export default LoanCalculator;
