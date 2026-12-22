import React, { useMemo, useState } from 'react';
import { useTranslations } from '../../../i18n/utils';
import type { Language } from '../../../data/tools';
import { diffJson, parseJsonText } from '../../../lib/jsonDiff';

const JsonDiff: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = useTranslations(lang);
  const [left, setLeft] = useState('{\n  "nome": "Ana",\n  "idade": 30,\n  "ativo": true\n}');
  const [right, setRight] = useState('{\n  "nome": "Ana",\n  "idade": 31,\n  "cidade": "São Paulo"\n}');

  const parsedLeft = useMemo(() => parseJsonText(left), [left]);
  const parsedRight = useMemo(() => parseJsonText(right), [right]);
  const diffs = useMemo(
    () => ('value' in parsedLeft && 'value' in parsedRight ? diffJson(parsedLeft.value, parsedRight.value) : null),
    [parsedLeft, parsedRight]
  );

  const fieldClass =
    'w-full h-44 p-3 border border-gray-300 rounded-md font-mono text-xs dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200';
  const badge: Record<string, string> = {
    added: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    removed: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
    changed: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md dark:bg-gray-800 space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="json-diff-left" className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">{t('components.jsonDiff.leftLabel')}</label>
          <textarea id="json-diff-left" className={fieldClass} value={left} onChange={(e) => setLeft(e.target.value)} spellCheck={false} />
          {'error' in parsedLeft && <p className="mt-1 text-xs text-red-600 dark:text-red-400">{parsedLeft.error}</p>}
        </div>
        <div>
          <label htmlFor="json-diff-right" className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">{t('components.jsonDiff.rightLabel')}</label>
          <textarea id="json-diff-right" className={fieldClass} value={right} onChange={(e) => setRight(e.target.value)} spellCheck={false} />
          {'error' in parsedRight && <p className="mt-1 text-xs text-red-600 dark:text-red-400">{parsedRight.error}</p>}
        </div>
      </div>

      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-gray-600 dark:text-gray-400 mb-2">
          {t('components.jsonDiff.differences')} {diffs ? `(${diffs.length})` : ''}
        </p>
        {diffs === null ? (
          <p className="text-sm text-red-600 dark:text-red-400">{t('components.jsonDiff.invalid')}</p>
        ) : diffs.length === 0 ? (
          <p className="text-sm text-green-600 dark:text-green-400 font-medium">{t('components.jsonDiff.noDifferences')}</p>
        ) : (
          <ul className="space-y-1.5 max-h-96 overflow-y-auto">
            {diffs.map((diff) => (
              <li key={diff.path} className="flex flex-wrap items-center gap-2 text-sm border-b border-gray-100 dark:border-gray-700/50 pb-1.5 last:border-0">
                <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${badge[diff.type]}`}>
                  {t(`components.jsonDiff.${diff.type}`)}
                </span>
                <code className="font-mono text-gray-800 dark:text-gray-200">{diff.path}</code>
                {diff.type === 'changed' && (
                  <span className="font-mono text-xs text-gray-500 dark:text-gray-400">
                    {JSON.stringify(diff.before)} → {JSON.stringify(diff.after)}
                  </span>
                )}
                {diff.type === 'removed' && <span className="font-mono text-xs text-red-600 dark:text-red-400">{JSON.stringify(diff.before)}</span>}
                {diff.type === 'added' && <span className="font-mono text-xs text-green-600 dark:text-green-400">{JSON.stringify(diff.after)}</span>}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default JsonDiff;
