import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { computed, inject, Injectable, PLATFORM_ID } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, PRIMARY_OUTLET, Router } from '@angular/router';
import { TranslocoService } from '@jsverse/transloco';
import { filter, firstValueFrom, map } from 'rxjs';
import { isLocale, Locale, LOCALE_STORAGE_KEY, LOCALES } from './locales';

@Injectable({ providedIn: 'root' })
export class LocaleService {
  private readonly document = inject(DOCUMENT);
  private readonly router = inject(Router);
  private readonly transloco = inject(TranslocoService);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  /** The active locale, kept in sync with the `:lang` URL segment by `localeGuard`. */
  readonly locale = toSignal(this.transloco.langChanges$, {
    initialValue: this.transloco.getActiveLang(),
  });

  private readonly url = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );

  /** The current page's URL in every locale, updated on each navigation. */
  readonly localizedUrls = computed(() => {
    const url = this.url();
    return Object.fromEntries(
      LOCALES.map((locale) => [locale, this.localizedUrl(locale, url)]),
    ) as Record<Locale, string>;
  });

  /** Loads the translations of `locale` ahead of `switchTo()`, so the switch itself is immediate. */
  async preload(locale: Locale): Promise<void> {
    await firstValueFrom(this.transloco.load(locale));
  }

  /**
   * Saves the choice and navigates to the current page in `locale`, without a reload. It is the same
   * page, so the visitor stays where they were reading instead of going back to the top.
   */
  switchTo(locale: Locale): Promise<boolean> {
    this.savePreference(locale);
    return this.router.navigateByUrl(this.localizedUrl(locale, this.router.url), {
      scroll: 'manual',
    });
  }

  /** Like `switchTo()`, but with a full page load, which does not depend on the running app. */
  openIn(locale: Locale): void {
    this.savePreference(locale);
    this.document.location.assign(this.localizedUrl(locale, this.router.url));
  }

  /** `url` with its locale segment replaced by `locale`. */
  localizedUrl(locale: Locale, url: string): string {
    const current = this.router.parseUrl(url);
    const paths = current.root.children[PRIMARY_OUTLET]?.segments.map((s) => s.path) ?? [];
    const rest = isLocale(paths[0]) ? paths.slice(1) : paths;
    const target = this.router.createUrlTree(['/', locale, ...rest], {
      queryParams: current.queryParams,
      fragment: current.fragment ?? undefined,
    });
    return this.router.serializeUrl(target);
  }

  private savePreference(locale: Locale): void {
    if (!this.isBrowser) {
      return;
    }
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    } catch {
      // Storage may be unavailable (private mode, blocked site data); the URL still holds the locale.
    }
  }
}
