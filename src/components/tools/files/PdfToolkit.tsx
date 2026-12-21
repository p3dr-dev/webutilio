import React, { useEffect, useRef, useState } from 'react';
import { PDFDocument } from 'pdf-lib';
import { useTranslations } from '../../../i18n/utils';
import type { Language } from '../../../data/tools';
import { useToast } from '../../Toast';
import { formatBytes } from '../../../utils/format';
import { countPdfPages, extractPages, mergePdfs } from '../../../lib/pdf';

type Mode = 'merge' | 'extract' | 'images';

interface SelectedFile {
  file: File;
  pages: number | null;
}

interface ResultFile {
  url: string;
  name: string;
  size: number;
}

const PdfToolkit: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = useTranslations(lang);
  const { showToast } = useToast();
  const [mode, setMode] = useState<Mode>('merge');
  const [files, setFiles] = useState<SelectedFile[]>([]);
  const [range, setRange] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<ResultFile | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      if (result) URL.revokeObjectURL(result.url);
    };
  }, [result]);

  const accept = mode === 'images' ? 'image/*' : 'application/pdf';

  const resetResult = () => {
    setResult(null);
    setError('');
  };

  const changeMode = (next: Mode) => {
    setMode(next);
    setFiles([]);
    setRange('');
    resetResult();
  };

  const readFileList = (list: FileList | null) => {
    if (!list || list.length === 0) return;
    const incoming: SelectedFile[] = Array.from(list)
      .filter((file) => (mode === 'images' ? file.type.startsWith('image/') : file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')))
      .map((file) => ({ file, pages: null }));
    if (incoming.length === 0) {
      setError(t('components.pdfToolkit.errorType') as string);
      return;
    }
    resetResult();
    setFiles((prev) => (mode === 'extract' ? incoming.slice(0, 1) : [...prev, ...incoming]));
    if (inputRef.current) inputRef.current.value = '';

    // Read page counts in the background (PDF modes only).
    if (mode !== 'images') {
      for (const item of incoming) {
        countPdfPages(item.file)
          .then((pages) => {
            setFiles((prev) => prev.map((entry) => (entry.file === item.file ? { ...entry, pages } : entry)));
          })
          .catch(() => {
            /* unreadable PDF: keep pages as null */
          });
      }
    }
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
    resetResult();
  };

  const process = async () => {
    setError('');
    setResult(null);
    if (files.length === 0) {
      setError(t('components.pdfToolkit.errorEmpty') as string);
      return;
    }
    setIsProcessing(true);
    try {
      let bytes: Uint8Array;
      let name = 'result.pdf';
      if (mode === 'merge') {
        bytes = await mergePdfs(files.map((item) => item.file));
        name = 'merged.pdf';
      } else if (mode === 'extract') {
        bytes = await extractPages(files[0].file, range);
        name = 'extracted.pdf';
      } else {
        const doc = await PDFDocument.create();
        for (const item of files) {
          const raw = new Uint8Array(await item.file.arrayBuffer());
          let image;
          if (item.file.type === 'image/png') {
            image = await doc.embedPng(raw);
          } else if (item.file.type === 'image/jpeg') {
            image = await doc.embedJpg(raw);
          } else {
            const bitmap = await createImageBitmap(item.file);
            const canvas = document.createElement('canvas');
            canvas.width = bitmap.width;
            canvas.height = bitmap.height;
            const ctx = canvas.getContext('2d');
            if (!ctx) throw new Error('canvas');
            ctx.drawImage(bitmap, 0, 0);
            const blob: Blob | null = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
            if (!blob) throw new Error('canvas');
            image = await doc.embedPng(new Uint8Array(await blob.arrayBuffer()));
          }
          const page = doc.addPage([image.width, image.height]);
          page.drawImage(image, { x: 0, y: 0, width: image.width, height: image.height });
        }
        bytes = await doc.save();
        name = 'images.pdf';
      }
      const blob = new Blob([bytes as BlobPart], { type: 'application/pdf' });
      setResult({ url: URL.createObjectURL(blob), name, size: blob.size });
      showToast(t('components.pdfToolkit.done'), 'success');
    } catch (err) {
      const message = err instanceof Error && (err.message === 'empty' || err.message === 'invalid' || err.message === 'range')
        ? (t('components.pdfToolkit.errorRange') as string)
        : (t('components.pdfToolkit.errorLoad') as string);
      setError(message);
    } finally {
      setIsProcessing(false);
    }
  };

  const modeButton = (value: Mode, label: string) => (
    <button
      type="button"
      onClick={() => changeMode(value)}
      aria-pressed={mode === value}
      className={`flex-1 py-2 px-2 rounded-md font-bold text-sm transition-colors ${mode === value ? 'bg-purple-600 text-white' : 'bg-gray-200 dark:bg-gray-700 dark:text-gray-300'}`}
    >
      {label}
    </button>
  );

  return (
    <div className="bg-white p-6 rounded-lg shadow-md dark:bg-gray-800">
      <div className="flex gap-2 mb-4" role="group" aria-label={t('components.pdfToolkit.modeLabel')}>
        {modeButton('merge', t('components.pdfToolkit.modeMerge'))}
        {modeButton('extract', t('components.pdfToolkit.modeExtract'))}
        {modeButton('images', t('components.pdfToolkit.modeImages'))}
      </div>

      <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
        {mode === 'merge' && t('components.pdfToolkit.mergeHint')}
        {mode === 'extract' && t('components.pdfToolkit.extractHint')}
        {mode === 'images' && t('components.pdfToolkit.imagesHint')}
      </p>

      <div
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault();
          readFileList(event.dataTransfer.files);
        }}
        className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 text-center mb-4"
      >
        <input
          ref={inputRef}
          id="pdf-files"
          type="file"
          accept={accept}
          multiple={mode !== 'extract'}
          onChange={(event) => readFileList(event.target.files)}
          className="hidden"
        />
        <label
          htmlFor="pdf-files"
          className="inline-block cursor-pointer bg-purple-600 text-white font-bold py-2 px-4 rounded-md hover:bg-purple-700 transition-colors"
        >
          {mode === 'images' ? t('components.pdfToolkit.addImages') : t('components.pdfToolkit.addPdfs')}
        </label>
        <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">{t('components.pdfToolkit.dropHint')}</p>
      </div>

      {files.length > 0 && (
        <ul className="mb-4 space-y-2" aria-label={t('components.pdfToolkit.filesLabel')}>
          {files.map((item, index) => (
            <li
              key={`${item.file.name}-${index}`}
              className="flex items-center justify-between gap-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-md px-3 py-2 text-sm"
            >
              <span className="truncate text-gray-700 dark:text-gray-200" title={item.file.name}>
                {item.file.name}
              </span>
              <span className="shrink-0 text-xs text-gray-500 dark:text-gray-400">
                {formatBytes(item.file.size)}
                {item.pages !== null && ` · ${(t('components.pdfToolkit.pagesLabel') as string).replace('{n}', String(item.pages))}`}
              </span>
              <button
                type="button"
                onClick={() => removeFile(index)}
                className="shrink-0 text-xs text-red-600 hover:underline dark:text-red-400"
              >
                {t('components.pdfToolkit.remove')}
              </button>
            </li>
          ))}
        </ul>
      )}

      {mode === 'extract' && (
        <div className="mb-4">
          <label htmlFor="pdf-range" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            {t('components.pdfToolkit.rangeLabel')}
          </label>
          <input
            id="pdf-range"
            type="text"
            value={range}
            onChange={(event) => setRange(event.target.value)}
            placeholder={t('components.pdfToolkit.rangePlaceholder')}
            className="w-full p-2 border border-gray-300 rounded-md text-sm font-mono dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
          />
        </div>
      )}

      {error && (
        <p role="alert" className="mb-4 text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      )}

      <button
        type="button"
        onClick={process}
        disabled={isProcessing || files.length === 0}
        className="w-full bg-purple-600 text-white font-bold py-2 px-4 rounded-md hover:bg-purple-700 disabled:bg-purple-300 transition-colors"
      >
        {isProcessing ? t('components.pdfToolkit.processing') : t('components.pdfToolkit.process')}
      </button>

      {result && (
        <div className="mt-4 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-md">
          <p className="text-sm text-green-800 dark:text-green-300 mb-2">
            {t('components.pdfToolkit.resultLabel')} · {formatBytes(result.size)}
          </p>
          <a
            href={result.url}
            download={result.name}
            className="inline-block bg-green-600 text-white font-bold py-2 px-4 rounded-md hover:bg-green-700 transition-colors"
          >
            {t('components.pdfToolkit.download')}
          </a>
        </div>
      )}
    </div>
  );
};

export default PdfToolkit;
