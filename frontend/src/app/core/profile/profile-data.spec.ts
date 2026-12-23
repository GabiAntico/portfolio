import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { TestBed } from '@angular/core/testing';
import { isLocale } from '../i18n/locales';
import { PROFILE } from './profile';

/** Validates `src/data/profile.json` (D-044): JSON imports are only loosely typed. */
describe('profile.json', () => {
  const profile = () => TestBed.inject(PROFILE);

  it('says whether the owner is available for work', () => {
    expect(typeof profile().availableForWork).toBe('boolean');
  });

  it('points each CV to a PDF in public/', () => {
    for (const [locale, path] of Object.entries(profile().cv)) {
      expect(isLocale(locale), locale).toBe(true);
      expect(path, locale).toMatch(/^\/[\w/-]+\.pdf$/);
      expect(existsSync(join(process.cwd(), 'public', path)), path).toBe(true);
    }
  });

  it('has a valid email and https links', () => {
    const { email, github, linkedin } = profile().links;
    if (email !== undefined) {
      expect(email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
    }
    for (const url of [github, linkedin].filter((url) => url !== undefined)) {
      expect(url).toMatch(/^https:\/\/\S+$/);
    }
  });
});
