import { DEFAULT_THEME, isTheme, resolveTheme } from './themes';

describe('isTheme', () => {
  it('accepts supported themes only', () => {
    expect(isTheme('dark')).toBe(true);
    expect(isTheme('light')).toBe(true);
    expect(isTheme('sepia')).toBe(false);
    expect(isTheme(null)).toBe(false);
  });
});

describe('resolveTheme', () => {
  it('prefers the explicit choice over the system preference', () => {
    expect(resolveTheme('dark', true)).toBe('dark');
    expect(resolveTheme('light', false)).toBe('light');
  });

  it('follows the system preference when there is no valid choice', () => {
    expect(resolveTheme(null, true)).toBe('light');
    expect(resolveTheme('sepia', false)).toBe('dark');
  });

  it('falls back to the default theme', () => {
    expect(resolveTheme(null, null)).toBe(DEFAULT_THEME);
  });
});
