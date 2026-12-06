import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideTransloco, TranslocoService } from '@jsverse/transloco';
import { NotFoundPage } from './not-found-page';

describe('NotFoundPage', () => {
  it('explains the page is missing and links home and to the projects', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideTransloco({ config: { availableLangs: ['en', 'es'], defaultLang: 'en' } }),
      ],
    });
    const transloco = TestBed.inject(TranslocoService);
    transloco.setTranslation(
      {
        notFound: {
          title: 'Página no encontrada',
          home: 'Ir al inicio',
          projects: 'Ver proyectos',
        },
      },
      'es',
    );
    transloco.setActiveLang('es');

    const fixture = TestBed.createComponent(NotFoundPage);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    const links = [...page.querySelectorAll('a')].map((a) => [
      a.textContent!.trim(),
      a.getAttribute('href'),
    ]);

    expect(page.querySelector('h1')!.textContent!.trim()).toBe('Página no encontrada');
    expect(links).toEqual([
      ['Ir al inicio', '/es'],
      ['Ver proyectos', '/es/projects'],
    ]);
  });
});
