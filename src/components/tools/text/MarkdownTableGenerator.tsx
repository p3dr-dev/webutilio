import React, { useState } from 'react';
import { useTranslations } from '../../../i18n/utils';
import type { Language } from '../../../data/tools';
import { parseRows, toMarkdownTable, type TableAlignment } from '../../../lib/markdownTable';
import { useToast } from '../../Toast';

const MarkdownTableGenerator: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = useTranslations(lang);
  const { showToast } = useToast();
  const [text, setText] = useState('Nome,Idade\nAna,30\nBruno,25');
  const [delimiter, setDelimiter] = useState(',');
  const [alignment, setAlignment] = useState<TableAlignment>('none');

  const rows = parseRows(text, delimiter);
  const table = toMarkdownTable(rows, alignment);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(table);
      showToast(t('components.mdTable.copied'), 'success');
    } catch {
      showToast(t('components.mdTable.error'), 'error');
    }
  };

  const fieldClass =
    'w-full p-2 border border-gray-300 rounded-md text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200';

  return (
    <div className="space-y-5">
      <section className="bg-white p-5 rounded-lg shadow-md dark:bg-gray-800">
        <label htmlFor="mdtable-input" className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
          {t('components.mdTable.inputLabel')}
        </label>
        <textarea
          id="mdtable-input"
          rows={6}
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder={t('components.mdTable.placeholder')}
          className={`${fieldClass} font-mono`}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          <div>
            <label htmlFor="mdtable-delimiter" className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
              {t('components.mdTable.delimiterLabel')}
            </label>
            <select id="mdtable-delimiter" className={fieldClass} value={delimiter} onChange={(e) => setDelimiter(e.target.value)}>
              <option value=",">{t('components.mdTable.comma')}</option>
              <option value=";">{t('components.mdTable.semicolon')}</option>
              <option value={"\t"}>{t('components.mdTable.tab')}</option>
              <option value="|">{t('components.mdTable.pipe')}</option>
            </select>
          </div>
          <div>
            <label htmlFor="mdtable-align" className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
              {t('components.mdTable.alignLabel')}
            </label>
            <select id="mdtable-align" className={fieldClass} value={alignment} onChange={(e) => setAlignment(e.target.value as TableAlignment)}>
              <option value="none">{t('components.mdTable.alignNone')}</option>
              <option value="left">{t('components.mdTable.alignLeft')}</option>
              <option value="center">{t('components.mdTable.alignCenter')}</option>
              <option value="right">{t('components.mdTable.alignRight')}</option>
            </select>
          </div>
        </div>
      </section>

      <section className="bg-white p-5 rounded-lg shadow-md dark:bg-gray-800">
        <div className="flex items-center justify-between gap-3 mb-2">
          <label htmlFor="mdtable-output" className="text-xs font-medium text-gray-600 dark:text-gray-400">
            {t('components.mdTable.outputLabel')}
          </label>
          {table && (
            <button
              type="button"
              onClick={copy}
              className="bg-purple-600 text-white text-xs font-bold px-4 py-1.5 rounded-md hover:bg-purple-700 transition-colors"
            >
              {t('components.mdTable.copy')}
            </button>
          )}
        </div>
        <textarea
          id="mdtable-output"
          readOnly
          rows={8}
          value={table || t('components.mdTable.empty')}
          className={`${fieldClass} font-mono`}
        />
      </section>
    </div>
  );
};

export default MarkdownTableGenerator;
