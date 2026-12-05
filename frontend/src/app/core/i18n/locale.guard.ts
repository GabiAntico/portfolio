import { DOCUMENT } from '@angular/common';
import { inject } from '@angular/core';
import { CanMatchFn } from '@angular/router';
import { TranslocoService } from '@jsverse/transloco';
import { firstValueFrom } from 'rxjs';
import { isLocale } from './locales';

/**
 * Matches the `:lang` route segment only for supported locales.
 * Loads the translations before the route renders (so prerendered HTML is already translated)
 * and syncs the active locale and `<html lang>`.
 */
export const localeGuard: CanMatchFn = async (_route, segments) => {
  const lang = segments[0]?.path;
  if (!isLocale(lang)) {
    return false;
  }

  // inject() must run before the first await, while the injection context is still active.
  const transloco = inject(TranslocoService);
  const document = inject(DOCUMENT);

  await firstValueFrom(transloco.load(lang));
  transloco.setActiveLang(lang);
  document.documentElement.lang = lang;
  return true;
};
