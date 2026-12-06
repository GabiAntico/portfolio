import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { provideTransloco, TranslocoService } from '@jsverse/transloco';
import { SiteFooter } from './site-footer';

@Component({ template: '<app-site-footer />', imports: [SiteFooter] })
class Page {}

describe('SiteFooter', () => {
  it('shows the name, role and location, and links back to the top of the home page', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([{ path: ':lang/projects/:slug', component: Page }]),
        provideTransloco({ config: { availableLangs: ['en', 'es'], defaultLang: 'en' } }),
      ],
    });
    const transloco = TestBed.inject(TranslocoService);
    transloco.setTranslation(
      {
        shell: {
          footer: {
            role: 'Desarrollador Full Stack',
            location: 'Córdoba, Argentina',
            source: 'Código fuente',
            backToTop: 'Volver al inicio',
          },
        },
      },
      'es',
    );
    transloco.setActiveLang('es');
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/es/projects/aula');
    const footer = harness.routeNativeElement!;
    const links = [...footer.querySelectorAll('a')].map((a) => [
      a.textContent!.trim(),
      a.getAttribute('href'),
    ]);

    expect(footer.textContent).toContain('Gabriel Antico · Desarrollador Full Stack');
    expect(footer.textContent).toContain('Córdoba, Argentina');
    expect(links).toEqual([
      ['Código fuente', 'https://github.com/GabiAntico/portfolio'],
      ['Volver al inicio ↑', '/es#top'],
    ]);
  });
});
