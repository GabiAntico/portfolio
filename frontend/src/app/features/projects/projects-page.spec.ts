import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideTransloco, TranslocoService } from '@jsverse/transloco';
import { Project } from '../../core/projects/project';
import { projectFixture } from '../../core/projects/testing/project-fixture';
import { ProjectsPage } from './projects-page';

describe('ProjectsPage', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideTransloco({ config: { availableLangs: ['en', 'es'], defaultLang: 'en' } }),
      ],
    });
    const transloco = TestBed.inject(TranslocoService);
    transloco.setTranslation(
      {
        projects: {
          empty: 'No projects yet',
          filter: { label: 'Filter', all: 'All' },
          results: 'Showing {{count}} of {{total}}',
          stack: 'Technologies',
          present: 'present',
        },
      },
      'en',
    );
    transloco.setActiveLang('en');
  });

  async function render(projects: readonly Project[]) {
    const fixture = TestBed.createComponent(ProjectsPage);
    fixture.componentRef.setInput('projects', projects);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    return {
      page,
      titles: () => [...page.querySelectorAll('h2')].map((h2) => h2.textContent!.trim()),
      button: (name: string) =>
        [...page.querySelectorAll('button')].find((b) => b.textContent!.trim() === name)!,
      click: async (name: string) => {
        [...page.querySelectorAll('button')].find((b) => b.textContent!.trim() === name)!.click();
        await fixture.whenStable();
      },
    };
  }

  const projects = [
    projectFixture({ slug: 'aula', stack: ['Angular', 'Java'], endDate: '2025-06-30' }),
    projectFixture({ slug: 'lab', stack: ['Java'], startDate: '2023-02-01' }),
    projectFixture({ slug: 'metrics', stack: ['TypeScript'], endDate: '2024-11-30' }),
  ];

  it('shows an empty state without a filter when there are no projects', async () => {
    const { page } = await render([]);

    expect(page.textContent).toContain('No projects yet');
    expect(page.querySelector('[role="group"]')).toBeNull();
  });

  it('shows a card per project, in order, with its years', async () => {
    const { page, titles } = await render(projects);

    expect(titles()).toEqual(['Title of aula', 'Title of lab', 'Title of metrics']);
    const years = [...page.querySelectorAll('article p:first-of-type')].map((p) =>
      p.textContent!.replace(/\s+/g, ' ').trim(),
    );
    expect(years).toEqual(['2024 – 2025', '2023 – present', '2024']);
  });

  it('offers every technology and starts with all projects selected', async () => {
    const { page, button } = await render(projects);
    const names = [...page.querySelectorAll('[role="group"] button')].map((b) =>
      b.textContent!.trim(),
    );

    expect(names).toEqual(['All', 'Java', 'Angular', 'TypeScript']);
    expect(button('All').getAttribute('aria-pressed')).toBe('true');
    expect(page.textContent).toContain('Showing 3 of 3');
  });

  it('filters by technology and shows every project again on a second click', async () => {
    const { page, titles, button, click } = await render(projects);

    await click('Java');

    expect(titles()).toEqual(['Title of aula', 'Title of lab']);
    expect(button('Java').getAttribute('aria-pressed')).toBe('true');
    expect(button('All').getAttribute('aria-pressed')).toBe('false');
    expect(page.textContent).toContain('Showing 2 of 3');

    await click('Java');

    expect(titles()).toHaveLength(3);
    expect(button('All').getAttribute('aria-pressed')).toBe('true');
  });

  it('links each card to its project in the active locale', async () => {
    const { page } = await render(projects);
    const links = [...page.querySelectorAll('h2 a')].map((a) => a.getAttribute('href'));

    expect(links).toEqual(['/en/projects/aula', '/en/projects/lab', '/en/projects/metrics']);
  });

  it('loads only the first cover eagerly', async () => {
    const { page } = await render(projects);
    const loading = [...page.querySelectorAll('img')].map((img) => img.getAttribute('loading'));

    expect(loading).toEqual(['eager', 'lazy', 'lazy']);
  });
});
