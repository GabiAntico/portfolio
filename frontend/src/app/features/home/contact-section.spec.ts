import { TestBed } from '@angular/core/testing';
import { provideTransloco } from '@jsverse/transloco';
import { Profile, PROFILE } from '../../core/profile/profile';
import { ContactSection } from './contact-section';

describe('ContactSection', () => {
  async function render(profile: Profile) {
    TestBed.configureTestingModule({
      providers: [
        provideTransloco({ config: { availableLangs: ['en', 'es'], defaultLang: 'en' } }),
        { provide: PROFILE, useValue: profile },
      ],
    });
    const fixture = TestBed.createComponent(ContactSection);
    fixture.componentRef.setInput('locale', 'es');
    await fixture.whenStable();
    return (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>('section#contact')!;
  }

  const actions = (section: HTMLElement) =>
    [...section.querySelectorAll('a')].map((a) => [
      a.textContent!.trim(),
      a.getAttribute('href'),
      a.hasAttribute('download'),
    ]);

  it('shows only the message while the profile has no contact data', async () => {
    const section = await render({ availableForWork: false, cv: {}, links: {} });

    expect(section.querySelector('h2')!.textContent!.trim()).toBe('home.contact.title');
    expect(section.querySelector('ul')).toBeNull();
  });

  it('offers every action the profile has, email first and the CV in the locale', async () => {
    const section = await render({
      availableForWork: false,
      cv: { en: '/cv/en.pdf', es: '/cv/es.pdf' },
      links: {
        email: 'me@example.com',
        linkedin: 'https://www.linkedin.com/in/example',
        github: 'https://github.com/example',
      },
    });

    expect(actions(section)).toEqual([
      ['home.contact.email', 'mailto:me@example.com', false],
      ['home.contact.linkedin', 'https://www.linkedin.com/in/example', false],
      ['home.contact.github', 'https://github.com/example', false],
      ['home.contact.cv', '/cv/es.pdf', true],
    ]);
  });

  it('makes the first available action the primary one', async () => {
    const section = await render({
      availableForWork: false,
      cv: {},
      links: { github: 'https://github.com/example' },
    });

    expect(actions(section)).toEqual([
      ['home.contact.github', 'https://github.com/example', false],
    ]);
    expect(section.querySelector('a')!.classList).toContain('bg-accent');
  });
});
