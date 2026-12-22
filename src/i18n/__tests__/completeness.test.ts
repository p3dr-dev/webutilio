import { describe, it, expect } from 'vitest';
import { tools } from '../../data/tools';
import { languages } from '../utils';

const langs = Object.keys(languages) as (keyof typeof languages)[];

describe('i18n completeness', () => {
  it('every tool has title, description and features in every language', () => {
    for (const lang of langs) {
      const data = languages[lang] as Record<string, unknown>;
      const toolStrings = data.tools as Record<string, Record<string, unknown>>;
      for (const tool of tools) {
        const entry = toolStrings[tool.id];
        expect(entry, `${lang}: tools.${tool.id} missing`).toBeTruthy();
        expect(typeof entry.title, `${lang}: tools.${tool.id}.title`).toBe('string');
        expect(typeof entry.description, `${lang}: tools.${tool.id}.description`).toBe('string');
        expect(Array.isArray(entry.features), `${lang}: tools.${tool.id}.features`).toBe(true);
      }
    }
  });

  it('every tool has a howItWorks explanation in every language', () => {
    for (const lang of langs) {
      const data = languages[lang] as Record<string, unknown>;
      const howItWorks = data.howItWorks as Record<string, string>;
      for (const tool of tools) {
        expect(typeof howItWorks[tool.id], `${lang}: howItWorks.${tool.id} missing`).toBe('string');
        expect(howItWorks[tool.id].length, `${lang}: howItWorks.${tool.id} too short`).toBeGreaterThan(20);
      }
    }
  });


  it('every tool has howToUse steps in every language', () => {
    for (const lang of langs) {
      const data = languages[lang] as Record<string, unknown>;
      const toolStrings = data.tools as Record<string, Record<string, unknown>>;
      for (const tool of tools) {
        const steps = toolStrings[tool.id]?.howToUse;
        expect(Array.isArray(steps), `${lang}: tools.${tool.id}.howToUse`).toBe(true);
        expect((steps as unknown[]).length, `${lang}: tools.${tool.id}.howToUse empty`).toBeGreaterThan(0);
        for (const step of steps as unknown[]) {
          expect(typeof step, `${lang}: tools.${tool.id}.howToUse item`).toBe('string');
          expect((step as string).length).toBeGreaterThan(3);
        }
      }
    }
  });

  it('tool FAQs are well formed when present', () => {
    for (const lang of langs) {
      const data = languages[lang] as Record<string, unknown>;
      const toolStrings = data.tools as Record<string, Record<string, unknown>>;
      for (const tool of tools) {
        const faq = toolStrings[tool.id]?.faq;
        if (faq === undefined) continue;
        expect(Array.isArray(faq), `${lang}: tools.${tool.id}.faq`).toBe(true);
        for (const item of faq as Array<{ q?: string; a?: string }>) {
          expect(typeof item.q, `${lang}: tools.${tool.id}.faq.q`).toBe('string');
          expect(typeof item.a, `${lang}: tools.${tool.id}.faq.a`).toBe('string');
        }
      }
    }
  });

  it('privacy page has a real meta description in every language', () => {
    for (const lang of langs) {
      const data = languages[lang] as Record<string, Record<string, string>>;
      expect(typeof data.privacyPage.description, `${lang}: privacyPage.description`).toBe('string');
      expect(data.privacyPage.description.length).toBeGreaterThan(40);
    }
  });
});
