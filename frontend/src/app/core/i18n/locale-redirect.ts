import { isPlatformBrowser } from '@angular/common';
import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  inject,
  PLATFORM_ID,
} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { LOCALE_STORAGE_KEY, resolvePreferredLocale } from './locales';

/**
 * Rendered at `/`. Normally the inline script in `src/index.html` redirects before Angular boots;
 * this is the fallback if that script did not run. Without JavaScript (e.g. crawlers),
 * the prerendered page offers plain links to each locale.
 */
@Component({
  selector: 'app-locale-redirect',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav class="flex min-h-screen items-center justify-center gap-6 text-lg">
      <a routerLink="/en" hreflang="en" class="underline">English</a>
      <a routerLink="/es" hreflang="es" class="underline">Español</a>
    </nav>
  `,
})
export class LocaleRedirect {
  constructor() {
    const router = inject(Router);
    const isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

    afterNextRender(() => {
      if (!isBrowser) {
        return;
      }
      let saved: string | null = null;
      try {
        saved = localStorage.getItem(LOCALE_STORAGE_KEY);
      } catch {
        // Storage unavailable: fall back to the browser language.
      }
      const locale = resolvePreferredLocale(saved, navigator.languages ?? []);
      void router.navigate(['/', locale], { replaceUrl: true });
    });
  }
}
