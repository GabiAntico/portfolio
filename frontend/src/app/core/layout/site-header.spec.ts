import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { provideTransloco, TranslocoService } from '@jsverse/transloco';
import { NAV_ITEMS, NavItem } from './nav-items';
import { SiteHeader } from './site-header';

@Component({ template: '<app-site-header />', imports: [SiteHeader] })
class Page {}

describe('SiteHeader', () => {
  async function renderAt(url: string, lang: 'en' | 'es', navItems: readonly NavItem[] = []) {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          { path: ':lang', component: Page },
          { path: ':lang/projects', component: Page },
          { path: ':lang/about', component: Page },
        ]),
        provideTransloco({ config: { availableLangs: ['en', 'es'], defaultLang: 'en' } }),
        { provide: NAV_ITEMS, useValue: navItems },
      ],
    });
    TestBed.inject(TranslocoService).setActiveLang(lang);
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(url);
    return harness.routeNativeElement!;
  }

  it('links the brand to the home page of the active locale', async () => {
    const header = await renderAt('/es', 'es');
    const brand = header.querySelector('header a')!;

    expect(brand.getAttribute('href')).toBe('/es');
    expect(brand.textContent).toContain('Gabriel Antico');
    expect(brand.getAttribute('aria-current')).toBe('page');
  });

  it('hides the navigation while it has no entries', async () => {
    const header = await renderAt('/en', 'en');

    expect(header.querySelector('nav ul')).toBeNull();
  });

  it('links each entry in the active locale and marks the current page', async () => {
    const header = await renderAt('/en/projects', 'en', [
      { path: 'projects', labelKey: 'projects' },
      { path: 'about', labelKey: 'about' },
    ]);
    const links = [...header.querySelectorAll<HTMLAnchorElement>('nav ul a')];

    expect(links.map((link) => link.getAttribute('href'))).toEqual(['/en/projects', '/en/about']);
    expect(links.map((link) => link.getAttribute('aria-current'))).toEqual(['page', null]);
    expect(header.querySelector('header a')!.getAttribute('aria-current')).toBeNull();
  });
});
