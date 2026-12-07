import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideTransloco } from '@jsverse/transloco';
import { STACK, Stack } from '../../core/profile/stack';
import { Project } from '../../core/projects/project';
import { projectsByTechnology, StackSection } from './stack-section';

const project = (id: string, stack: string[]) =>
  ({
    id,
    slug: id,
    title: { en: `Title of ${id}`, es: `Título de ${id}` },
    stack,
  }) as unknown as Project;

const STACK_DATA: Stack = {
  highlighted: ['Angular'],
  groups: [
    { id: 'frontend', technologies: ['Angular', 'RxJS'] },
    { id: 'engineering', technologies: [{ en: 'Testing', es: 'Pruebas' }] },
  ],
};

describe('projectsByTechnology', () => {
  it('maps each lowercase technology to the projects that use it, once each', () => {
    const a = project('a', ['Angular', 'angular', 'Java']);
    const b = project('b', ['Java']);

    const byTechnology = projectsByTechnology([a, b]);

    expect(byTechnology.get('angular')).toEqual([a]);
    expect(byTechnology.get('java')).toEqual([a, b]);
    expect(byTechnology.has('Angular')).toBe(false);
  });
});

describe('StackSection', () => {
  async function render(projects: readonly Project[], locale: 'en' | 'es' = 'es') {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideTransloco({ config: { availableLangs: ['en', 'es'], defaultLang: 'en' } }),
        { provide: STACK, useValue: STACK_DATA },
      ],
    });
    const fixture = TestBed.createComponent(StackSection);
    fixture.componentRef.setInput('projects', projects);
    fixture.componentRef.setInput('locale', locale);
    await fixture.whenStable();
    const section = fixture.nativeElement.querySelector('section#stack') as HTMLElement;
    return { fixture, section };
  }

  it('lists every group and names concepts in the active locale', async () => {
    const { section } = await render([]);

    expect(section.querySelectorAll(':scope > ul > li')).toHaveLength(2);
    const tags = [...section.querySelectorAll('li li')].map((tag) => tag.textContent!.trim());
    expect(tags).toEqual(['Angular', 'RxJS', 'Pruebas']);
  });

  it('shows technologies without projects as plain text', async () => {
    const { section } = await render([]);

    expect(section.querySelectorAll('li li button')).toHaveLength(0);
  });

  it('toggles the list of projects that use a technology, linked to their case studies', async () => {
    const { fixture, section } = await render([project('lab', ['Angular'])]);
    const buttons = [...section.querySelectorAll<HTMLButtonElement>('li li button')];
    expect(buttons.map((button) => button.textContent!.trim())).toEqual(['Angular']);
    expect(buttons[0].getAttribute('aria-pressed')).toBe('false');

    buttons[0].click();
    await fixture.whenStable();

    expect(buttons[0].getAttribute('aria-pressed')).toBe('true');
    const links = [...section.querySelectorAll<HTMLAnchorElement>('#stack-projects a')];
    expect(links.map((link) => [link.textContent!.trim(), link.getAttribute('href')])).toEqual([
      ['Título de lab', '/es/projects/lab'],
    ]);

    buttons[0].click();
    await fixture.whenStable();

    expect(buttons[0].getAttribute('aria-pressed')).toBe('false');
    expect(section.querySelectorAll('#stack-projects a')).toHaveLength(0);
  });
});
