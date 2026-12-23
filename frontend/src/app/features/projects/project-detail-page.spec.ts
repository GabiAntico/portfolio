import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideTransloco, TranslocoService } from '@jsverse/transloco';
import { SITE_CONFIG } from '../../core/config/site-config';
import { Project } from '../../core/projects/project';
import { projectFixture } from '../../core/projects/testing/project-fixture';
import { SeoService } from '../../core/seo/seo.service';
import { AdjacentProjects } from './project.resolver';
import { ProjectDetailPage } from './project-detail-page';

describe('ProjectDetailPage', () => {
  let apply: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    apply = vi.fn();
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideTransloco({ config: { availableLangs: ['en', 'es'], defaultLang: 'en' } }),
        { provide: SeoService, useValue: { apply } },
        {
          provide: SITE_CONFIG,
          useValue: { url: 'https://example.com', name: 'Site', repositoryUrl: '' },
        },
      ],
    });
    const transloco = TestBed.inject(TranslocoService);
    transloco.setTranslation(
      {
        projects: {
          stack: 'Technologies',
          present: 'present',
          stage: { 'in-use': 'In use' },
          detail: {
            back: 'All projects',
            role: 'My role',
            team: 'Team',
            period: 'Period',
            links: 'Links',
            link: { repository: 'Source code', website: 'Website' },
            sections: {
              context: 'Context and problem',
              solution: 'Solution and features',
              contribution: 'My contribution',
              architecture: 'Architecture and technical decisions',
              challenges: 'Challenges',
              results: 'Results and lessons',
            },
            gallery: 'Screenshots',
            adjacent: 'More projects',
            previous: 'Previous project',
            next: 'Next project',
          },
        },
      },
      'en',
    );
    transloco.setActiveLang('en');
  });

  async function render(project: Project, adjacent: AdjacentProjects = {}) {
    const fixture = TestBed.createComponent(ProjectDetailPage);
    fixture.componentRef.setInput('project', project);
    fixture.componentRef.setInput('adjacent', adjacent);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  const image = (src: string) => ({
    src,
    alt: { en: `Alt of ${src}`, es: `Alt de ${src}` },
    width: 1600,
    height: 1000,
  });

  it('shows the category and stage, title, years, summary, role and technologies', async () => {
    const page = await render(
      projectFixture({ slug: 'aula', stack: ['Angular', 'Java'], endDate: '2025-06-30' }),
    );

    expect(page.querySelector('h1')!.textContent!.trim()).toBe('Title of aula');
    expect(page.querySelector('header p')!.textContent!.replace(/\s+/g, ' ').trim()).toBe(
      'Web app · In use',
    );
    expect(page.textContent).toContain('2024 – 2025');
    expect(page.textContent).toContain('Summary');
    expect(page.textContent).toContain('My role');
    expect(page.textContent).not.toContain('Team');
    expect([...page.querySelectorAll('dl li')].map((li) => li.textContent!.trim())).toEqual([
      'Angular',
      'Java',
    ]);
  });

  it('links back to the projects section in the active locale', async () => {
    const page = await render(projectFixture());

    expect(page.querySelector('a')!.getAttribute('href')).toBe('/en#projects');
  });

  it('shows the team when the project has one', async () => {
    const page = await render(
      projectFixture({ team: { en: 'Team of four', es: 'Equipo de cuatro' } }),
    );

    expect(page.querySelector('dl')!.textContent).toContain('Team of four');
  });

  it('numbers the sections the project has and renders them from Markdown', async () => {
    const fixture = projectFixture();
    const page = await render(
      projectFixture({
        sections: {
          ...fixture.sections,
          context: { en: '### Users\n\nSlow **reports**.', es: '### Usuarios\n\nReportes.' },
        },
      }),
    );
    const titles = [...page.querySelectorAll('section h2')].map((h2) =>
      h2.textContent!.replace(/\s+/g, ' ').trim(),
    );

    expect(titles).toEqual([
      '01. Context and problem',
      '02. Solution and features',
      '03. My contribution',
      '04. Challenges',
      '05. Results and lessons',
    ]);
    const context = page.querySelector('section .markdown')!;
    expect(context.querySelector('h3')!.textContent).toBe('Users');
    expect(context.querySelector('strong')!.textContent).toBe('reports');
  });

  it('includes the architecture section when the project explains it', async () => {
    const fixture = projectFixture();
    const page = await render(
      projectFixture({
        sections: { ...fixture.sections, architecture: { en: 'Layers', es: 'Capas' } },
      }),
    );

    expect(page.querySelectorAll('section h2')[3].textContent).toContain(
      '04. Architecture and technical decisions',
    );
  });

  it('links to the previous and next projects, and leaves the navigation out without them', async () => {
    const page = await render(projectFixture(), {
      previous: projectFixture({ slug: 'aula' }),
      next: projectFixture({ slug: 'lab' }),
    });
    const links = [...page.querySelectorAll('nav a')].map((a) => [
      a.textContent!.replace(/\s+/g, ' ').trim(),
      a.getAttribute('href'),
    ]);

    expect(links).toEqual([
      ['← Previous project Title of aula', '/en/projects/aula'],
      ['Next project → Title of lab', '/en/projects/lab'],
    ]);
    expect((await render(projectFixture())).querySelector('nav')).toBeNull();
  });

  it('labels links by type unless they have their own label', async () => {
    const page = await render(
      projectFixture({
        links: [
          { type: 'repository', url: 'https://github.com/example/aula' },
          {
            type: 'website',
            url: 'https://example.com/extension',
            label: { en: 'Browser extension', es: 'Extensión' },
          },
        ],
      }),
    );
    const links = [...page.querySelectorAll('ul[aria-label="Links"] a')].map((a) => [
      a.textContent!.trim(),
      a.getAttribute('href'),
    ]);

    expect(links).toEqual([
      ['Source code', 'https://github.com/example/aula'],
      ['Browser extension', 'https://example.com/extension'],
    ]);
  });

  it('loads the cover eagerly and the gallery lazily', async () => {
    const page = await render(
      projectFixture({ gallery: [image('/projects/a/1.webp'), image('/projects/a/2.webp')] }),
    );
    const loading = [...page.querySelectorAll('img')].map((img) => img.getAttribute('loading'));

    expect(loading).toEqual(['eager', 'lazy', 'lazy']);
    expect(page.textContent).toContain('Screenshots');
  });

  it('omits the links and gallery when the project has none', async () => {
    const page = await render(projectFixture({ links: [], gallery: [] }));

    expect(page.querySelector('ul[aria-label="Links"]')).toBeNull();
    expect(page.textContent).not.toContain('Screenshots');
  });

  it('sets the SEO tags from the project', async () => {
    await render(projectFixture({ slug: 'aula' }));

    expect(apply).toHaveBeenCalledWith(
      {
        title: 'Title of aula — Site',
        description: 'Summary',
        image: expect.objectContaining({ src: '/projects/aula/cover.webp' }),
      },
      '/en/projects/aula',
      'en',
    );
  });
});
