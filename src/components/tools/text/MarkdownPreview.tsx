import React, { useState, useMemo } from 'react';
import { useTranslations } from '../../../i18n/utils';
import type { Language } from "../../../data/tools";

// Basic HTML sanitizer to prevent XSS from dangerouslySetInnerHTML
function sanitizeHtml(html: string): string {
  return html
    // Remove script tags and their content
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    // Remove event handlers (on* attributes)
    .replace(/\s+on\w+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    // Remove javascript: URLs in href/src attributes
    .replace(/(href|src)\s*=\s*["']?\s*javascript:[^"'\s>]*/gi, '$1="#"')
    // Remove data: URLs except safe ones (images)
    .replace(/(href)\s*=\s*["']?\s*data:[^"'\s>]*/gi, '$1="#"')
    // Remove <iframe>, <object>, <embed> tags
    .replace(/<(iframe|object|embed|form|input|button|select|textarea)\b[^>]*>/gi, '')
    .replace(/<\/(iframe|object|embed|form|input|button|select|textarea)>/gi, '');
}

function renderLists(text: string): string {
  const lines = text.split('\n');
  const out: string[] = [];
  let current: 'ul' | 'ol' | null = null;
  const close = () => {
    if (current) {
      out.push(`</${current}>`);
      current = null;
    }
  };
  for (const line of lines) {
    const unordered = line.match(/^- (.*)$/);
    const ordered = line.match(/^\d+\. (.*)$/);
    if (unordered || ordered) {
      const type = unordered ? 'ul' : 'ol';
      if (current !== type) {
        close();
        out.push(`<${type}>`);
        current = type;
      }
      out.push(`<li>${(unordered ?? ordered)![1]}</li>`);
    } else {
      close();
      out.push(line);
    }
  }
  close();
  return out.join('\n');
}

function renderMarkdown(text: string): string {
  const withLists = renderLists(
    text
      .replace(/^### (.*$)/gm, '<h3>$1</h3>')
      .replace(/^## (.*$)/gm, '<h2>$1</h2>')
      .replace(/^# (.*$)/gm, '<h1>$1</h1>')
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-purple-600 underline">$1</a>')
  );
  const html = withLists
    .replace(/\n\n/g, '</p><p>')
    .replace(/\n/g, '<br/>')
    // A <br/> directly inside a list is invalid; drop it.
    .replace(/<(ul|ol)>([\s\S]*?)<\/(ul|ol)>/g, (_match, open: string, inner: string, close: string) =>
      `<${open}>${inner.replace(/<br\/>/g, '')}</${close}>`
    );
  return sanitizeHtml(html);
}

const MarkdownPreview: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = useTranslations(lang);
  const [input, setInput] = useState('# Hello World\n\nThis is **bold** and *italic* text.\n\n- Item 1\n- Item 2\n- Item 3\n\n`code example`');
  const htmlOutput = useMemo(() => renderMarkdown(input), [input]);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md dark:bg-gray-800">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="md-input" className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">{t('components.markdown.input')}</label>
          <textarea
            id="md-input"
            className="w-full p-3 border border-gray-300 rounded-md font-mono text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
            style={{ resize: 'vertical', minHeight: '20rem' }}
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">{t('components.markdown.preview')}</label>
          <div
            className="w-full p-3 border border-gray-300 rounded-md prose dark:prose-invert dark:bg-gray-700 dark:border-gray-600 min-h-[20rem] overflow-auto text-sm"
            dangerouslySetInnerHTML={{ __html: htmlOutput }}
          />
        </div>
      </div>
    </div>
  );
};

export default MarkdownPreview;
