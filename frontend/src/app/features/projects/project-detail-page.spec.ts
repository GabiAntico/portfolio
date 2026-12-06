import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideTransloco, TranslocoService } from '@jsverse/transloco';
import { SITE_CONFIG } from '../../core/config/site-config';
import { Project } from '../../core/projects/project';
import { projectFixture } from '../../core/projects/testing/project-fixture';
import { SeoService } from '../../core/seo/seo.service';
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
          detail: {
            back: 'All projects',
            role: 'My role',
            links: 'Links',
            link: { repository: 'Source code', website: 'Website' },
            gallery: 'Screenshots',
          },
        },
      },
      'en',
    );
    transloco.setActiveLang('en');
  });

  async function render(project: Project) {
    const fixture = TestBed.createComponent(ProjectDetailPage);
    fixture.componentRef.setInput('project', project);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  const image = (src: string) => ({
    src,
    alt: { en: `Alt of ${src}`, es: `Alt de ${src}` },
    width: 1600,
    height: 1000,
  });

  it('shows the title, years, summary, role and technologies', async () => {
    const page = await render(
      projectFixture({ slug: 'aula', stack: ['Angular', 'Java'], endDate: '2025-06-30' }),
    );

    expect(page.querySelector('h1')!.textContent!.trim()).toBe('Title of aula');
    expect(page.textContent).toContain('2024 – 2025');
    expect(page.textContent).toContain('Summary');
    expect(page.textContent).toContain('My role');
    expect([...page.querySelectorAll('aside li')].map((li) => li.textContent!.trim())).toEqual([
      'Angular',
      'Java',
    ]);
  });

  it('links back to the projects section in the active locale', async () => {
    const page = await render(projectFixture());

    expect(page.querySelector('a')!.getAttribute('href')).toBe('/en#projects');
  });

  it('renders the description from Markdown', async () => {
    const page = await render(
      projectFixture({
        description: { en: '## Problem\n\nSlow **reports**.', es: '## Problema\n\nReportes.' },
      }),
    );
    const description = page.querySelector('.markdown')!;

    expect(description.querySelector('h2')!.textContent).toBe('Problem');
    expect(description.querySelector('strong')!.textContent).toBe('reports');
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
    const links = [...page.querySelectorAll('header li a')].map((a) => [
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

    expect(page.querySelector('header ul')).toBeNull();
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
