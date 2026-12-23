import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideTransloco, TranslocoService } from '@jsverse/transloco';
import { Profile, PROFILE } from '../../core/profile/profile';
import { Hero } from './hero';

describe('Hero', () => {
  async function render(profile: Profile) {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideTransloco({ config: { availableLangs: ['en', 'es'], defaultLang: 'en' } }),
        { provide: PROFILE, useValue: profile },
      ],
    });
    const transloco = TestBed.inject(TranslocoService);
    transloco.setTranslation(
      {
        home: {
          hero: {
            available: 'Disponible',
            greeting: 'Hola, soy Gabriel Antico',
            role: 'Desarrollador Full Stack',
            title: 'Transformo problemas reales en soluciones',
            highlight: 'de software.',
            cta: 'Explorar proyectos',
            cv: 'Descargar CV',
            contact: 'Contactarme',
            location: 'Córdoba, Argentina',
            links: { github: 'GitHub', linkedin: 'LinkedIn', email: 'Correo' },
          },
        },
      },
      'es',
    );
    transloco.setActiveLang('es');
    const fixture = TestBed.createComponent(Hero);
    fixture.componentRef.setInput('locale', 'es');
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  const empty: Profile = { availableForWork: false, cv: {}, links: {} };
  const links = (hero: HTMLElement) =>
    [...hero.querySelectorAll('a')].map((a) => [a.textContent!.trim(), a.getAttribute('href')]);

  it('presents the owner and links to the projects', async () => {
    const hero = await render(empty);

    expect(hero.querySelector('h1')!.textContent!.replace(/\s+/g, ' ').trim()).toBe(
      'Transformo problemas reales en soluciones de software.',
    );
    expect(hero.textContent).toContain('Hola, soy Gabriel Antico');
    expect(hero.textContent).toContain('Desarrollador Full Stack');
    expect(hero.textContent).toContain('Córdoba, Argentina');
    expect(links(hero)).toEqual([['Explorar proyectos', '/es#projects']]);
  });

  it('hides availability, the CV and the contact links while the profile has none', async () => {
    const hero = await render(empty);

    expect(hero.textContent).not.toContain('Disponible');
    expect(hero.querySelector('a[download]')).toBeNull();
  });

  it('offers the contact section instead of the CV while there is a contact link but no CV', async () => {
    const hero = await render({
      availableForWork: false,
      cv: {},
      links: { linkedin: 'https://www.linkedin.com/in/example' },
    });

    expect(links(hero)).toEqual([
      ['Explorar proyectos', '/es#projects'],
      ['Contactarme', '/es#contact'],
      ['LinkedIn', 'https://www.linkedin.com/in/example'],
    ]);
  });

  it('shows availability, the CV in the locale and every contact link the profile has', async () => {
    const hero = await render({
      availableForWork: true,
      cv: { en: '/cv/en.pdf', es: '/cv/es.pdf' },
      links: {
        github: 'https://github.com/example',
        linkedin: 'https://www.linkedin.com/in/example',
        email: 'me@example.com',
      },
    });

    expect(hero.textContent).toContain('Disponible');
    expect(links(hero)).toEqual([
      ['Explorar proyectos', '/es#projects'],
      ['Descargar CV', '/cv/es.pdf'],
      ['GitHub', 'https://github.com/example'],
      ['LinkedIn', 'https://www.linkedin.com/in/example'],
      ['Correo', 'mailto:me@example.com'],
    ]);
  });
});
