import { describe, expect, it } from 'vitest';
import { extractFaq } from '../blog-utils';

describe('extractFaq', () => {
  it('extracts Q&A pairs from a PT FAQ section', () => {
    const body = [
      '## Antes',
      '### não é pergunta',
      'texto',
      '## Perguntas frequentes',
      '### Preciso instalar algo?',
      'Não. Roda no navegador.',
      '',
      '### Meus arquivos são enviados?',
      'Não. O processamento é local.',
      '## Conclusão',
      '### ignorado',
      'fim',
    ].join('\n');
    expect(extractFaq(body)).toEqual([
      { q: 'Preciso instalar algo?', a: 'Não. Roda no navegador.' },
      { q: 'Meus arquivos são enviados?', a: 'Não. O processamento é local.' },
    ]);
  });

  it('supports the English FAQ heading and strips markdown', () => {
    const body = ['## FAQ', '### Is it **free**?', 'Yes, see [docs](https://x.dev).'].join('\n');
    expect(extractFaq(body)).toEqual([{ q: 'Is it free?', a: 'Yes, see docs.' }]);
  });

  it('returns an empty list when there is no FAQ section', () => {
    expect(extractFaq('## Intro\n### Question\nanswer')).toEqual([]);
  });

  it('ignores questions without an answer', () => {
    expect(extractFaq('## FAQ\n### Sem resposta\n### Outra\nresposta')).toEqual([
      { q: 'Outra', a: 'resposta' },
    ]);
  });
});
