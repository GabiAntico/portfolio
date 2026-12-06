import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { provideTransloco, TranslocoService } from '@jsverse/transloco';
import { SITE_CONFIG } from '../config/site-config';
import { provideRouteSeo, RouteSeo } from './route-seo';

@Component({ template: '' })
class Page {}

describe('provideRouteSeo', () => {
  let router: Router;
  let transloco: TranslocoService;

  beforeEach(() => {
    const seo: RouteSeo = { titleKey: 'page.title', descriptionKey: 'page.description' };
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          // Before `:lang`, which would otherwise match `/plain`.
          { path: 'plain', component: Page },
          { path: 'missing', data: { seo: { ...seo, noindex: true } }, component: Page },
          { path: ':lang', data: { seo }, component: Page },
        ]),
        provideTransloco({ config: { availableLangs: ['en', 'es'], defaultLang: 'en' } }),
        {
          provide: SITE_CONFIG,
          useValue: {
            url: 'https://example.dev',
            name: 'Ex',
            image: { src: '/og.png', alt: { en: 'Logo', es: 'Logo' }, width: 1200, height: 630 },
          },
        },
        provideRouteSeo(),
      ],
    });
    transloco = TestBed.inject(TranslocoService);
    transloco.setTranslation({ page: { title: 'Home', description: 'Welcome' } }, 'en');
    transloco.setTranslation({ page: { title: 'Inicio', description: 'Bienvenida' } }, 'es');
    router = TestBed.inject(Router);
  });

  const canonical = () =>
    document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href;

  it('applies the route meta in the active locale after each navigation', async () => {
    transloco.setActiveLang('en');
    await router.navigateByUrl('/en');
    expect(document.title).toBe('Home');
    expect(canonical()).toBe('https://example.dev/en/');

    transloco.setActiveLang('es');
    await router.navigateByUrl('/es');
    expect(document.title).toBe('Inicio');
    expect(canonical()).toBe('https://example.dev/es/');
  });

  it('leaves the tags untouched on routes without meta', async () => {
    transloco.setActiveLang('es');
    await router.navigateByUrl('/es');
    transloco.setActiveLang('en');
    await router.navigateByUrl('/plain');

    expect(document.title).toBe('Inicio');
    expect(canonical()).toBe('https://example.dev/es/');
  });

  it('passes noindex on to the page tags', async () => {
    transloco.setActiveLang('en');
    await router.navigateByUrl('/missing');

    expect(document.head.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe(
      'noindex',
    );
    expect(canonical()).toBeUndefined();
  });
});
