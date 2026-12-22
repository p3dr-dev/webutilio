import { describe, expect, it } from 'vitest';
import { seoTitle } from '../seo';

describe('seoTitle', () => {
  it('adds the brand when it fits', () => {
    expect(seoTitle('Contador de Palavras')).toBe('Contador de Palavras - SLIT.IO');
  });

  it('keeps long titles without the brand', () => {
    const long = 'Como Comprimir Vídeo e Imagem no Navegador Sem Perder Qualidade (Grátis)';
    expect(seoTitle(long)).toBe(long);
  });

  it('respects the max length boundary', () => {
    const base = 'a'.repeat(44); // 44 + 3 + 7 = 54 <= 50? no
    expect(seoTitle(base, 'SLIT.IO', 54)).toBe(base + ' - SLIT.IO');
    expect(seoTitle(base, 'SLIT.IO', 53)).toBe(base);
  });

  it('returns the brand for empty input', () => {
    expect(seoTitle('   ')).toBe('SLIT.IO');
  });
});
