/**
 * Tool id -> blog post slugs (the slug is shared across languages).
 * The ToolGuides component only renders translations that actually exist.
 */
export const TOOL_GUIDES: Record<string, string[]> = {
  'background-remover': ['remove-image-background'],
  'media-compressor': ['compress-media-in-browser'],
  'hash-generator': ['hash-generator-guide'],
  'json-formatter': ['json-formatter-guide'],
  'qr-generator': ['qr-code-generator-guide'],
  'password-generator': ['password-generator-guide'],
  'jwt-decoder': ['jwt-decoder-guide'],
  'word-counter': ['word-counter-guide'],
  'base64-tool': ['base64-guide'],
  'image-resizer': ['image-resizer-guide'],
  'uuid-generator': ['uuid-generator-guide'],
  'exif-extractor': ['exif-extractor-guide'],
  'regex-tester': ['regex-tester-guide'],
  'text-diff': ['text-diff-guide'],
  'timestamp-converter': ['timestamp-converter-guide'],
  'file-encryptor': ['file-encryptor-guide'],
  'file-converter': ['convert-pdf-to-docx'],
  'file-compressor': ['zip-compress-decompress-guide'],
  'file-decompressor': ['zip-compress-decompress-guide'],
  'url-encoder': ['url-encoder-guide'],
  'html-entities': ['html-entities-guide'],
  'pdf-toolkit': ['pdf-toolkit-guide'],
  'image-cropper': ['image-cropper-guide'],
  'unit-converter': ['unit-converter-guide'],
  'percentage-calculator': ['percentage-calculator-guide'],
  'screen-recorder': ['screen-recorder-guide'],
  'markdown-preview': ['markdown-preview-guide'],
  'color-picker': ['color-picker-guide'],
};
