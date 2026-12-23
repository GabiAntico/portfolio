import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { DestroyRef, inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import {
  DEFAULT_THEME,
  isTheme,
  LIGHT_SCHEME_QUERY,
  resolveTheme,
  Theme,
  THEME_STORAGE_KEY,
} from './themes';

/**
 * The active color theme. The inline script in `index.html` applies it before the first paint;
 * this service picks it up, lets the visitor change it and follows the system preference until
 * the visitor makes an explicit choice.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly root = inject(DOCUMENT).documentElement;
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly current = signal<Theme>(this.initialTheme());

  readonly theme = this.current.asReadonly();

  constructor() {
    if (this.isBrowser) {
      // Normally already set by the inline script; covers the case where it did not run.
      this.root.dataset['theme'] = this.current();
    }
    if (this.isBrowser && typeof matchMedia === 'function') {
      const query = matchMedia(LIGHT_SCHEME_QUERY);
      const onSystemChange = (event: MediaQueryListEvent) => {
        if (!isTheme(this.savedTheme())) {
          this.apply(event.matches ? 'light' : 'dark');
        }
      };
      query.addEventListener('change', onSystemChange);
      inject(DestroyRef).onDestroy(() => query.removeEventListener('change', onSystemChange));
    }
  }

  toggle(): void {
    const next: Theme = this.current() === 'dark' ? 'light' : 'dark';
    this.apply(next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Storage unavailable: the choice lasts until the page is reloaded.
    }
  }

  private initialTheme(): Theme {
    if (!this.isBrowser) {
      return DEFAULT_THEME;
    }
    const applied = this.root.dataset['theme'];
    if (isTheme(applied)) {
      return applied;
    }
    const systemPrefersLight =
      typeof matchMedia === 'function' ? matchMedia(LIGHT_SCHEME_QUERY).matches : null;
    return resolveTheme(this.savedTheme(), systemPrefersLight);
  }

  private apply(theme: Theme): void {
    this.root.dataset['theme'] = theme;
    this.current.set(theme);
  }

  private savedTheme(): string | null {
    try {
      return localStorage.getItem(THEME_STORAGE_KEY);
    } catch {
      return null;
    }
  }
}
