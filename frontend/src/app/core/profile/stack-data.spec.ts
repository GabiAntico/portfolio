import { TestBed } from '@angular/core/testing';
import en from '../../../i18n/en.json';
import es from '../../../i18n/es.json';
import { LOCALES } from '../i18n/locales';
import { STACK, technologyName } from './stack';

/** Validates `src/data/stack.json` (D-047): JSON imports are only loosely typed. */
describe('stack.json', () => {
  const stack = () => TestBed.inject(STACK);
  const names = () =>
    stack().groups.flatMap((group) =>
      group.technologies.map((technology) => technologyName(technology, 'en')),
    );

  it('has groups with unique ids and at least one technology each', () => {
    const ids = stack().groups.map((group) => group.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const group of stack().groups) {
      expect(group.technologies.length, group.id).toBeGreaterThan(0);
    }
  });

  it('names every technology in every locale', () => {
    for (const technology of stack().groups.flatMap((group) => group.technologies)) {
      for (const locale of LOCALES) {
        expect(technologyName(technology, locale).trim(), JSON.stringify(technology)).not.toBe('');
      }
    }
  });

  it('has a title and a description for every group in both translation files', () => {
    for (const translations of [en, es]) {
      const groups = translations.home.stack.groups as Record<string, unknown>;
      for (const { id } of stack().groups) {
        expect(groups[id], id).toEqual({
          title: expect.any(String),
          description: expect.any(String),
        });
      }
    }
  });

  it('only highlights technologies that are in a group', () => {
    for (const name of stack().highlighted) {
      expect(names(), name).toContain(name);
    }
  });
});
