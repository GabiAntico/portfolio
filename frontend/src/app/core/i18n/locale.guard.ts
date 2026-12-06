import { DOCUMENT } from '@angular/common';
import { inject } from '@angular/core';
import { CanMatchFn } from '@angular/router';
import { TranslocoService } from '@jsverse/transloco';
import { firstValueFrom } from 'rxjs';
import { DEFAULT_LOCALE, isLocale, Locale } from './locales';

/**
 * Matches the `:lang` route segment only for supported locales.
 * Loads the translations before the route renders (so prerendered HTML is already translated)
 * and syncs the active locale and `<html lang>`.
 */
export const localeGuard: CanMatchFn = async (_route, segments) => {
  const lang = segments[0]?.path;
  return isLocale(lang) && activateLocale(lang);
};

/**
 * For routes outside `/:lang/` (unknown URLs): activates the default locale, the one the
 * top-level `404.html` is prerendered in (D-041).
 */
export const defaultLocaleGuard: CanMatchFn = () => activateLocale(DEFAULT_LOCALE);

/** Must be called in an injection context; injects before awaiting. */
async function activateLocale(lang: Locale): Promise<true> {
  const transloco = inject(TranslocoService);
  const document = inject(DOCUMENT);

  await firstValueFrom(transloco.load(lang));
  transloco.setActiveLang(lang);
  document.documentElement.lang = lang;
  return true;
}
