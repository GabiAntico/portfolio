export const LOCALES = ['en', 'es'] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'en';

/**
 * localStorage key for the locale the visitor picked with the language switcher.
 * Keep in sync with the inline redirect script in `src/index.html`.
 */
export const LOCALE_STORAGE_KEY = 'preferred-locale';

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value);
}

/**
 * Picks the initial locale: saved preference → browser language → default.
 * Mirrors the inline redirect script in `src/index.html`, which runs before Angular boots.
 */
export function resolvePreferredLocale(
  savedLocale: string | null,
  browserLanguages: readonly string[],
): Locale {
  if (isLocale(savedLocale)) {
    return savedLocale;
  }
  for (const language of browserLanguages) {
    const base = language.toLowerCase().split('-')[0];
    if (isLocale(base)) {
      return base;
    }
  }
  return DEFAULT_LOCALE;
}
