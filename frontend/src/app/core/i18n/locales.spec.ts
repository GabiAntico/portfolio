import { DEFAULT_LOCALE, isLocale, resolvePreferredLocale } from './locales';

describe('isLocale', () => {
  it('accepts supported locales', () => {
    expect(isLocale('en')).toBe(true);
    expect(isLocale('es')).toBe(true);
  });

  it('rejects anything else', () => {
    expect(isLocale('fr')).toBe(false);
    expect(isLocale('EN')).toBe(false);
    expect(isLocale(null)).toBe(false);
  });
});

describe('resolvePreferredLocale', () => {
  it('prefers the saved locale over the browser language', () => {
    expect(resolvePreferredLocale('es', ['en-US'])).toBe('es');
  });

  it('ignores an invalid saved locale', () => {
    expect(resolvePreferredLocale('fr', ['es-AR'])).toBe('es');
  });

  it('uses the first supported browser language', () => {
    expect(resolvePreferredLocale(null, ['fr-FR', 'es-ES', 'en-US'])).toBe('es');
  });

  it('falls back to the default locale', () => {
    expect(resolvePreferredLocale(null, ['fr-FR', 'de'])).toBe(DEFAULT_LOCALE);
  });
});
