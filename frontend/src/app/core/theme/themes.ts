export const THEMES = ['dark', 'light'] as const;

export type Theme = (typeof THEMES)[number];

/** The preferred theme, also used when the system preference is unknown (D-036). */
export const DEFAULT_THEME: Theme = 'dark';

/**
 * localStorage key for the theme the visitor picked explicitly.
 * Keep in sync with the inline theme script in `src/index.html`.
 */
export const THEME_STORAGE_KEY = 'preferred-theme';

export const LIGHT_SCHEME_QUERY = '(prefers-color-scheme: light)';

export function isTheme(value: unknown): value is Theme {
  return typeof value === 'string' && (THEMES as readonly string[]).includes(value);
}

/**
 * Picks the theme: explicit choice → system preference → default.
 * Mirrors the inline theme script in `src/index.html`, which runs before the first paint.
 */
export function resolveTheme(savedTheme: string | null, systemPrefersLight: boolean | null): Theme {
  if (isTheme(savedTheme)) {
    return savedTheme;
  }
  if (systemPrefersLight !== null) {
    return systemPrefersLight ? 'light' : 'dark';
  }
  return DEFAULT_THEME;
}
