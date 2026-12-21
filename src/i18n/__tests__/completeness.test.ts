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

  it('privacy page has a real meta description in every language', () => {
    for (const lang of langs) {
      const data = languages[lang] as Record<string, Record<string, string>>;
      expect(typeof data.privacyPage.description, `${lang}: privacyPage.description`).toBe('string');
      expect(data.privacyPage.description.length).toBeGreaterThan(40);
    }
  });
});
