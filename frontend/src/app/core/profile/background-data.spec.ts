import { TestBed } from '@angular/core/testing';
import { LOCALES } from '../i18n/locales';
import { BACKGROUND } from './background';

/** Validates `src/data/background.json` (D-048): JSON imports are only loosely typed. */
describe('background.json', () => {
  const entries = () => TestBed.inject(BACKGROUND);
  const isoDate = /^\d{4}-\d{2}-\d{2}$/;

  it('has unique ids and a known kind', () => {
    const ids = entries().map((entry) => entry.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const entry of entries()) {
      expect(['education', 'work', 'projects'], entry.id).toContain(entry.kind);
    }
  });

  it('writes every text in every locale', () => {
    for (const entry of entries()) {
      for (const text of [entry.title, entry.description, entry.subtitle].filter(Boolean)) {
        for (const locale of LOCALES) {
          expect(text![locale]?.trim(), `${entry.id} (${locale})`).toBeTruthy();
        }
      }
    }
  });

  it('has valid dates, an end only after a start, and the newest entries first', () => {
    for (const entry of entries()) {
      for (const date of [entry.startDate, entry.endDate].filter((date) => date !== undefined)) {
        expect(date, entry.id).toMatch(isoDate);
      }
      if (entry.endDate !== undefined) {
        expect(entry.startDate, entry.id).toBeDefined();
        expect(entry.endDate >= entry.startDate!, entry.id).toBe(true);
      }
    }
    const starts = entries()
      .map((entry) => entry.startDate)
      .filter((date) => date !== undefined);
    expect(starts).toEqual([...starts].sort().reverse());
  });
});
