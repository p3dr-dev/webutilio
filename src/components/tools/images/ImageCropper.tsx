import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslations } from '../../../i18n/utils';
import type { Language } from '../../../data/tools';
import { formatBytes } from '../../../utils/format';
import { applyAspect, centeredRect, clampRect, type Rect } from '../../../lib/crop';

interface LoadedImage {
  url: string;
  width: number;
  height: number;
}

interface CropResult {
  url: string;
  width: number;
  height: number;
  size: number;
}

type Handle = 'move' | 'nw' | 'ne' | 'sw' | 'se';
type OutputFormat = 'png' | 'jpeg' | 'webp';

const MIN_SIZE = 8;
const RATIOS: Array<{ id: string; value: number | null }> = [
  { id: 'free', value: null },
  { id: 'square', value: 1 },
  { id: '4:3', value: 4 / 3 },
  { id: '3:2', value: 3 / 2 },
  { id: '16:9', value: 16 / 9 },
  { id: '9:16', value: 9 / 16 },
];

const ImageCropper: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = useTranslations(lang);
  const [image, setImage] = useState<LoadedImage | null>(null);
  const [rect, setRect] = useState<Rect>({ x: 0, y: 0, w: 1, h: 1 });
  const [ratioId, setRatioId] = useState('free');
  const [format, setFormat] = useState<OutputFormat>('png');
  const [quality, setQuality] = useState(0.92);
  const [result, setResult] = useState<CropResult | null>(null);
  const [error, setError] = useState('');
  const imageRef = useRef<HTMLImageElement>(null);
  const dragRef = useRef<{ handle: Handle; startX: number; startY: number; startRect: Rect } | null>(null);

  const ratio = RATIOS.find((entry) => entry.id === ratioId)?.value ?? null;

  useEffect(() => {
    return () => {
      if (image) URL.revokeObjectURL(image.url);
    };
  }, [image]);

  useEffect(() => {
    return () => {
      if (result) URL.revokeObjectURL(result.url);
    };
  }, [result]);

  const loadFile = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError(t('components.imageCropper.errorInvalid') as string);
      return;
    }
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const loaded = { url, width: img.naturalWidth, height: img.naturalHeight };
      setImage(loaded);
      setRect(centeredRect(loaded, null));
      setRatioId('free');
      setResult(null);
      setError('');
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      setError(t('components.imageCropper.errorInvalid') as string);
    };
    img.src = url;
  };

  const bounds = image ? { width: image.width, height: image.height } : { width: 1, height: 1 };

  const changeRatio = (id: string) => {
    setRatioId(id);
    const value = RATIOS.find((entry) => entry.id === id)?.value ?? null;
    if (image) setRect(centeredRect(bounds, value));
    setResult(null);
  };

  const updateRect = useCallback(
    (next: Rect) => {
      const clamped = clampRect(next, bounds);
      setRect(ratio ? applyAspect(clamped, ratio, bounds) : clamped);
      setResult(null);
    },
    [bounds, ratio]
  );

  const handlePointerDown = (event: React.PointerEvent, handle: Handle) => {
    event.preventDefault();
    event.stopPropagation();
    (event.target as HTMLElement).setPointerCapture(event.pointerId);
    dragRef.current = { handle, startX: event.clientX, startY: event.clientY, startRect: rect };
  };

  const handlePointerMove = (event: React.PointerEvent) => {
    const drag = dragRef.current;
    if (!drag || !image || !imageRef.current) return;
    const display = imageRef.current.getBoundingClientRect();
    if (display.width === 0 || display.height === 0) return;
    const dx = ((event.clientX - drag.startX) * image.width) / display.width;
    const dy = ((event.clientY - drag.startY) * image.height) / display.height;
    const start = drag.startRect;

    if (drag.handle === 'move') {
      setRect(clampRect({ ...start, x: start.x + dx, y: start.y + dy }, bounds));
      setResult(null);
      return;
    }

    let x1 = start.x;
    let y1 = start.y;
    let x2 = start.x + start.w;
    let y2 = start.y + start.h;
    if (drag.handle.includes('w')) x1 = start.x + dx;
    if (drag.handle.includes('e')) x2 = start.x + start.w + dx;
    if (drag.handle.includes('n')) y1 = start.y + dy;
    if (drag.handle.includes('s')) y2 = start.y + start.h + dy;

    const x = Math.max(0, Math.min(x1, x2));
    const y = Math.max(0, Math.min(y1, y2));
    const w = Math.max(MIN_SIZE, Math.abs(x2 - x1));
    const h = Math.max(MIN_SIZE, Math.abs(y2 - y1));

    let next: Rect = { x, y, w, h };
    if (ratio) {
      const width = Math.max(MIN_SIZE, w);
      const height = Math.max(MIN_SIZE, Math.round(width / ratio));
      const anchorRight = drag.handle.includes('w');
      const anchorBottom = drag.handle.includes('n');
      next = {
        x: anchorRight ? Math.max(0, x2 - width) : x,
        y: anchorBottom ? Math.max(0, y2 - height) : y,
        w: width,
        h: height,
      };
    }
    updateRect(next);
  };

  const handlePointerUp = (event: React.PointerEvent) => {
    dragRef.current = null;
    const target = event.target as HTMLElement;
    if (target.hasPointerCapture(event.pointerId)) target.releasePointerCapture(event.pointerId);
  };

  const setNumeric = (field: 'x' | 'y' | 'w' | 'h', value: number) => {
    if (Number.isNaN(value)) return;
    const base = { ...rect, [field]: Math.max(field === 'w' || field === 'h' ? MIN_SIZE : 0, value) };
    updateRect(base);
  };

  const crop = async () => {
    if (!image) return;
    setError('');
    try {
      const img = imageRef.current;
      if (!img) throw new Error('image');
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(rect.w));
      canvas.height = Math.max(1, Math.round(rect.h));
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('canvas');
      if (format === 'jpeg') {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      ctx.drawImage(img, rect.x, rect.y, rect.w, rect.h, 0, 0, canvas.width, canvas.height);
      const mime = `image/${format}`;
      const blob: Blob | null = await new Promise((resolve) =>
        canvas.toBlob(resolve, mime, format === 'png' ? undefined : quality)
      );
      if (!blob) throw new Error('blob');
      setResult({
        url: URL.createObjectURL(blob),
        width: canvas.width,
        height: canvas.height,
        size: blob.size,
      });
    } catch {
      setError(t('components.imageCropper.errorCanvas') as string);
    }
  };

  const reset = () => {
    if (!image) return;
    setRect(centeredRect(bounds, null));
    setRatioId('free');
    setResult(null);
    setError('');
  };

  const percent = (value: number, total: number) => `${(value / total) * 100}%`;
  const handleClass =
    'absolute w-4 h-4 bg-purple-600 border-2 border-white rounded-full touch-none';

  return (
    <div className="bg-white p-6 rounded-lg shadow-md dark:bg-gray-800">
      <div
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault();
          loadFile(event.dataTransfer.files[0]);
        }}
        className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 text-center mb-4"
      >
        <input
          id="crop-file"
          type="file"
          accept="image/*"
          onChange={(event) => loadFile(event.target.files?.[0])}
          className="hidden"
        />
        <label
          htmlFor="crop-file"
          className="inline-block cursor-pointer bg-purple-600 text-white font-bold py-2 px-4 rounded-md hover:bg-purple-700 transition-colors"
        >
          {t('components.imageCropper.selectImage')}
        </label>
        <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">{t('components.imageCropper.dropHint')}</p>
      </div>

      {error && (
        <p role="alert" className="mb-4 text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      )}

      {image && (
        <>
          <div className="flex flex-wrap gap-2 mb-4" role="group" aria-label={t('components.imageCropper.aspectLabel')}>
            {RATIOS.map((entry) => (
              <button
                key={entry.id}
                type="button"
                onClick={() => changeRatio(entry.id)}
                aria-pressed={ratioId === entry.id}
                className={`px-3 py-1.5 rounded-md text-sm font-semibold transition-colors ${ratioId === entry.id ? 'bg-purple-600 text-white' : 'bg-gray-200 dark:bg-gray-700 dark:text-gray-300'}`}
              >
                {entry.id === 'free' ? t('components.imageCropper.free') : entry.id === 'square' ? '1:1' : entry.id}
              </button>
            ))}
          </div>

          <div className="relative inline-block max-w-full select-none mb-4" onPointerMove={handlePointerMove} onPointerUp={handlePointerUp}>
            <img
              ref={imageRef}
              src={image.url}
              alt={t('components.imageCropper.previewAlt')}
              className="max-w-full h-auto rounded-md"
              draggable={false}
            />
            {/* Dark mask around the crop area */}
            <div className="absolute bg-black/45 pointer-events-none" style={{ left: 0, top: 0, width: '100%', height: percent(rect.y, image.height) }} />
            <div className="absolute bg-black/45 pointer-events-none" style={{ left: 0, top: percent(rect.y + rect.h, image.height), width: '100%', height: percent(image.height - rect.y - rect.h, image.height) }} />
            <div className="absolute bg-black/45 pointer-events-none" style={{ left: 0, top: percent(rect.y, image.height), width: percent(rect.x, image.width), height: percent(rect.h, image.height) }} />
            <div className="absolute bg-black/45 pointer-events-none" style={{ left: percent(rect.x + rect.w, image.width), top: percent(rect.y, image.height), width: percent(image.width - rect.x - rect.w, image.width), height: percent(rect.h, image.height) }} />
            <div
              onPointerDown={(event) => handlePointerDown(event, 'move')}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              className="absolute border-2 border-white cursor-move touch-none"
              style={{
                left: percent(rect.x, image.width),
                top: percent(rect.y, image.height),
                width: percent(rect.w, image.width),
                height: percent(rect.h, image.height),
              }}
            >
              {(['nw', 'ne', 'sw', 'se'] as const).map((handle) => (
                <button
                  key={handle}
                  type="button"
                  aria-label={`${t('components.imageCropper.resize')} ${handle}`}
                  onPointerDown={(event) => handlePointerDown(event, handle)}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  className={handleClass + ' ' + {
                    nw: '-top-2 -left-2 cursor-nwse-resize',
                    ne: '-top-2 -right-2 cursor-nesw-resize',
                    sw: '-bottom-2 -left-2 cursor-nesw-resize',
                    se: '-bottom-2 -right-2 cursor-nwse-resize',
                  }[handle]}
                />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
            {(['x', 'y', 'w', 'h'] as const).map((field) => (
              <div key={field}>
                <label htmlFor={`crop-${field}`} className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
                  {t(`components.imageCropper.${field === 'w' ? 'width' : field === 'h' ? 'height' : field}`)}
                </label>
                <input
                  id={`crop-${field}`}
                  type="number"
                  value={Math.round(rect[field])}
                  onChange={(event) => setNumeric(field, Number(event.target.value))}
                  className="w-full p-2 border border-gray-300 rounded-md text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
                />
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
            <div>
              <label htmlFor="crop-format" className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
                {t('components.imageCropper.formatLabel')}
              </label>
              <select
                id="crop-format"
                value={format}
                onChange={(event) => setFormat(event.target.value as OutputFormat)}
                className="w-full p-2 border border-gray-300 rounded-md text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
              >
                <option value="png">PNG</option>
                <option value="jpeg">JPEG</option>
                <option value="webp">WebP</option>
              </select>
            </div>
            {format !== 'png' && (
              <div>
                <label htmlFor="crop-quality" className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
                  {t('components.imageCropper.qualityLabel')}: {Math.round(quality * 100)}%
                </label>
                <input
                  id="crop-quality"
                  type="range"
                  min={0.3}
                  max={1}
                  step={0.01}
                  value={quality}
                  onChange={(event) => setQuality(Number(event.target.value))}
                  className="w-full"
                />
              </div>
            )}
            <div className="flex items-end gap-2">
              <button
                type="button"
                onClick={crop}
                className="flex-1 bg-purple-600 text-white font-bold py-2 px-4 rounded-md hover:bg-purple-700 transition-colors"
              >
                {t('components.imageCropper.crop')}
              </button>
              <button
                type="button"
                onClick={reset}
                className="bg-gray-200 dark:bg-gray-700 dark:text-gray-300 font-bold py-2 px-4 rounded-md hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              >
                {t('components.imageCropper.reset')}
              </button>
            </div>
          </div>

          {result && (
            <div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-md">
              <p className="text-sm text-green-800 dark:text-green-300 mb-2">
                {t('components.imageCropper.resultLabel')} · {result.width}×{result.height} · {formatBytes(result.size)}
              </p>
              <img src={result.url} alt={t('components.imageCropper.resultAlt')} className="max-w-full h-auto rounded-md mb-3" />
              <a
                href={result.url}
                download={`cropped.${format === 'jpeg' ? 'jpg' : format}`}
                className="inline-block bg-green-600 text-white font-bold py-2 px-4 rounded-md hover:bg-green-700 transition-colors"
              >
                {t('components.imageCropper.download')}
              </a>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default ImageCropper;
