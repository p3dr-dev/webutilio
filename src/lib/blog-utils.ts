export function estimateReadingTime(body: string): number {
  const wordsPerMinute = 200;
  const words = body.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / wordsPerMinute));
}

export interface Heading {
  depth: number;
  slug: string;
  text: string;
}

export function extractHeadings(body: string): Heading[] {
  const headings: Heading[] = [];
  const regex = /^(#{2,3})\s+(.+)$/gm;
  let match;
  while ((match = regex.exec(body)) !== null) {
    const depth = match[1].length;
    const text = match[2].trim();
    const slug = text
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
    headings.push({ depth, slug, text });
  }
  return headings;
}

export interface FaqItem {
  q: string;
  a: string;
}

const FAQ_HEADING = /^##\s+(FAQ|Perguntas frequentes|Preguntas frecuentes|Questions fréquentes|Häufige Fragen|Частые вопросы)\s*$/i;

const cleanMarkdown = (text: string): string =>
  text
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1') // [text](url) -> text
    .replace(/[*_`]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

/**
 * Extracts Q&A pairs from a "## FAQ" (or localized equivalent) section so the
 * page can emit FAQPage structured data.
 */
export function extractFaq(body: string): FaqItem[] {
  const lines = body.split(/\r?\n/);
  const items: FaqItem[] = [];
  let inFaq = false;
  let question: string | null = null;
  let answer: string[] = [];

  const flush = () => {
    if (question) {
      const a = cleanMarkdown(answer.join(' '));
      if (a) items.push({ q: cleanMarkdown(question), a });
    }
    question = null;
    answer = [];
  };

  for (const line of lines) {
    if (/^##\s+/.test(line)) {
      if (inFaq) flush();
      inFaq = FAQ_HEADING.test(line);
      continue;
    }
    if (!inFaq) continue;
    const q = line.match(/^###\s+(.+)$/);
    if (q) {
      flush();
      question = q[1].trim();
      continue;
    }
    if (question && line.trim()) answer.push(line.trim());
  }
  flush();
  return items;
}
