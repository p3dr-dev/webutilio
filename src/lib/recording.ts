/** Preferred container/codec order for MediaRecorder output. */
export const MIME_CANDIDATES = [
  'video/mp4;codecs=avc1',
  'video/webm;codecs=vp9,opus',
  'video/webm;codecs=vp8,opus',
  'video/webm;codecs=h264',
  'video/webm',
];

/**
 * Returns the first supported mime type, or '' when the browser lets
 * MediaRecorder pick its own default.
 */
export function pickMimeType(isSupported: (mime: string) => boolean): string {
  for (const candidate of MIME_CANDIDATES) {
    if (isSupported(candidate)) return candidate;
  }
  return '';
}

/** File extension that matches a recorded mime type. */
export function extensionFor(mime: string): string {
  if (mime.includes('mp4')) return 'mp4';
  return 'webm';
}

/** Formats seconds as mm:ss (or h:mm:ss past one hour). */
export function formatDuration(totalSeconds: number): string {
  const seconds = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  const mm = String(m).padStart(2, '0');
  const ss = String(s).padStart(2, '0');
  return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}
