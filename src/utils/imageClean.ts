const MIME_BY_EXTENSION: Record<string, string> = {
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  webp: 'image/webp',
  gif: 'image/gif',
  bmp: 'image/bmp',
};

/**
 * Output type and file name for a metadata-free copy of an image.
 * PNG stays PNG (lossless); everything else is re-encoded as JPEG.
 */
export function getCleanImageTarget(fileName: string, mimeType?: string): { mime: 'image/png' | 'image/jpeg'; fileName: string } {
  const extension = fileName.split('.').pop()?.toLowerCase() ?? '';
  const resolvedType = mimeType || MIME_BY_EXTENSION[extension] || '';
  const isPng = resolvedType === 'image/png';
  const stem = fileName.replace(/\.[^.]+$/, '') || 'image';
  return {
    mime: isPng ? 'image/png' : 'image/jpeg',
    fileName: `${stem}${isPng ? '-clean.png' : '-clean.jpg'}`,
  };
}
