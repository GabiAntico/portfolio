import { Injectable } from '@angular/core';
import { Translation, TranslocoLoader } from '@jsverse/transloco';
import { Locale } from './locales';

/**
 * Translations are bundled with dynamic imports instead of fetched over HTTP,
 * so the same loader works in the browser and during prerendering.
 */
const translationLoaders: Record<Locale, () => Promise<{ default: Translation }>> = {
  en: () => import('../../../i18n/en.json'),
  es: () => import('../../../i18n/es.json'),
};

@Injectable({ providedIn: 'root' })
export class BundledTranslocoLoader implements TranslocoLoader {
  async getTranslation(lang: string): Promise<Translation> {
    const load = translationLoaders[lang as Locale];
    if (!load) {
      throw new Error(`No translations for locale "${lang}"`);
    }
    return (await load()).default;
  }
}
