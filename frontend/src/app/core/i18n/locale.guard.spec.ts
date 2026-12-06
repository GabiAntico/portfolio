import { DOCUMENT } from '@angular/common';
import { Injectable } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Route, UrlSegment } from '@angular/router';
import {
  provideTransloco,
  Translation,
  TranslocoLoader,
  TranslocoService,
} from '@jsverse/transloco';
import { of } from 'rxjs';
import { defaultLocaleGuard, localeGuard } from './locale.guard';

@Injectable()
class StubLoader implements TranslocoLoader {
  getTranslation(lang: string) {
    return of({ greeting: `hello in ${lang}` } satisfies Translation);
  }
}

describe('locale guards', () => {
  let transloco: TranslocoService;
  let document: Document;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideTransloco({
          config: { availableLangs: ['en', 'es'], defaultLang: 'en' },
          loader: StubLoader,
        }),
      ],
    });
    transloco = TestBed.inject(TranslocoService);
    document = TestBed.inject(DOCUMENT);
    document.documentElement.lang = '';
  });

  const segments = (...paths: string[]) => paths.map((path) => new UrlSegment(path, {}));
  const run = (guard: typeof localeGuard, ...paths: string[]) =>
    TestBed.runInInjectionContext(() => guard({} as Route, segments(...paths), {} as never));

  it('matches a supported locale, loads it and sets the page language', async () => {
    expect(await run(localeGuard, 'es', 'projects')).toBe(true);

    expect(transloco.getActiveLang()).toBe('es');
    expect(transloco.translate('greeting')).toBe('hello in es');
    expect(document.documentElement.lang).toBe('es');
  });

  it('does not match an unsupported locale', async () => {
    expect(await run(localeGuard, 'fr', 'projects')).toBe(false);

    expect(document.documentElement.lang).toBe('');
  });

  it('activates the default locale for URLs outside a locale', async () => {
    transloco.setActiveLang('es');

    expect(await run(defaultLocaleGuard, 'fr', 'anything')).toBe(true);

    expect(transloco.getActiveLang()).toBe('en');
    expect(document.documentElement.lang).toBe('en');
  });
});
