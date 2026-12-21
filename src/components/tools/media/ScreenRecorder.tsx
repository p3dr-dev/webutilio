import React, { useEffect, useRef, useState } from 'react';
import { useTranslations } from '../../../i18n/utils';
import type { Language } from '../../../data/tools';
import { useToast } from '../../Toast';
import { formatBytes } from '../../../utils/format';
import { extensionFor, formatDuration, pickMimeType } from '../../../lib/recording';

type Status = 'idle' | 'starting' | 'recording' | 'recorded';

interface Recording {
  url: string;
  name: string;
  size: number;
}

const ScreenRecorder: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = useTranslations(lang);
  const { showToast } = useToast();
  const [status, setStatus] = useState<Status>('idle');
  const [elapsed, setElapsed] = useState(0);
  const [result, setResult] = useState<Recording | null>(null);
  const [error, setError] = useState('');
  const liveRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startedAtRef = useRef(0);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      streamRef.current?.getTracks().forEach((track) => track.stop());
      if (result) URL.revokeObjectURL(result.url);
    };
  }, [result]);

  const stopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const stopRecording = () => {
    if (recorderRef.current && recorderRef.current.state !== 'inactive') {
      recorderRef.current.stop();
    }
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    stopTimer();
  };

  const startRecording = async () => {
    setError('');
    setResult(null);
    if (!navigator.mediaDevices?.getDisplayMedia || typeof MediaRecorder === 'undefined') {
      setError(t('components.screenRecorder.errorUnsupported') as string);
      return;
    }
    setStatus('starting');
    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: true });
      streamRef.current = stream;
      if (liveRef.current) {
        liveRef.current.srcObject = stream;
        await liveRef.current.play().catch(() => undefined);
      }
      const mimeType = pickMimeType((mime) => MediaRecorder.isTypeSupported(mime));
      const recorder = new MediaRecorder(stream, mimeType ? { mimeType } : undefined);
      chunksRef.current = [];
      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) chunksRef.current.push(event.data);
      };
      recorder.onstop = () => {
        const type = recorder.mimeType || mimeType || 'video/webm';
        const blob = new Blob(chunksRef.current, { type });
        chunksRef.current = [];
        if (blob.size > 0) {
          setResult({ url: URL.createObjectURL(blob), name: `screen-recording.${extensionFor(type)}`, size: blob.size });
          setStatus('recorded');
          showToast(t('components.screenRecorder.saved'), 'success');
        } else {
          setStatus('idle');
        }
      };
      stream.getVideoTracks()[0]?.addEventListener('ended', () => stopRecording());
      recorder.start(1000);
      recorderRef.current = recorder;
      startedAtRef.current = Date.now();
      setElapsed(0);
      timerRef.current = setInterval(() => {
        setElapsed(Math.floor((Date.now() - startedAtRef.current) / 1000));
      }, 500);
      setStatus('recording');
    } catch (err) {
      setStatus('idle');
      const denied = err instanceof DOMException && (err.name === 'NotAllowedError' || err.name === 'AbortError');
      setError(t(denied ? 'components.screenRecorder.errorDenied' : 'components.screenRecorder.errorStart') as string);
    }
  };

  const reset = () => {
    if (result) URL.revokeObjectURL(result.url);
    setResult(null);
    setElapsed(0);
    setStatus('idle');
    setError('');
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md dark:bg-gray-800">
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{t('components.screenRecorder.hint')}</p>

      {error && (
        <p role="alert" className="mb-4 text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      )}

      {(status === 'recording' || status === 'starting') && (
        <div className="mb-4">
          <video ref={liveRef} muted autoPlay playsInline className="w-full rounded-md bg-black max-h-72" />
          <p className="mt-3 text-lg font-mono font-bold text-red-600 dark:text-red-400" aria-live="polite">
            ● {formatDuration(elapsed)}
          </p>
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        {status === 'idle' || status === 'starting' ? (
          <button
            type="button"
            onClick={startRecording}
            disabled={status === 'starting'}
            className="bg-purple-600 text-white font-bold py-2 px-6 rounded-md hover:bg-purple-700 disabled:bg-purple-300 transition-colors"
          >
            {status === 'starting' ? t('components.screenRecorder.starting') : t('components.screenRecorder.start')}
          </button>
        ) : status === 'recording' ? (
          <button
            type="button"
            onClick={stopRecording}
            className="bg-red-600 text-white font-bold py-2 px-6 rounded-md hover:bg-red-700 transition-colors"
          >
            {t('components.screenRecorder.stop')}
          </button>
        ) : null}
      </div>

      {result && status === 'recorded' && (
        <div className="mt-4 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-md">
          <p className="text-sm text-green-800 dark:text-green-300 mb-2">
            {t('components.screenRecorder.resultLabel')} · {formatBytes(result.size)}
          </p>
          <video src={result.url} controls className="w-full rounded-md mb-3 max-h-72">
            <track kind="captions" />
          </video>
          <div className="flex flex-wrap gap-2">
            <a
              href={result.url}
              download={result.name}
              className="inline-block bg-green-600 text-white font-bold py-2 px-4 rounded-md hover:bg-green-700 transition-colors"
            >
              {t('components.screenRecorder.download')}
            </a>
            <button
              type="button"
              onClick={reset}
              className="bg-gray-200 dark:bg-gray-700 dark:text-gray-300 font-bold py-2 px-4 rounded-md hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            >
              {t('components.screenRecorder.recordAgain')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ScreenRecorder;
