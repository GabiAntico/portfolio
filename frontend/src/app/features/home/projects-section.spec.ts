import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideTransloco, TranslocoService } from '@jsverse/transloco';
import { Project } from '../../core/projects/project';
import { projectFixture } from '../../core/projects/testing/project-fixture';
import { ProjectsSection } from './projects-section';

describe('ProjectsSection', () => {
  async function render(projects: readonly Project[]) {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideTransloco({ config: { availableLangs: ['en', 'es'], defaultLang: 'en' } }),
      ],
    });
    TestBed.inject(TranslocoService).setTranslation(
      {
        home: {
          projects: {
            title: 'Projects',
            featured: 'Featured project',
            explore: 'Explore case study',
            empty: 'Coming soon.',
          },
        },
      },
      'en',
    );
    TestBed.inject(TranslocoService).setActiveLang('en');
    const fixture = TestBed.createComponent(ProjectsSection);
    fixture.componentRef.setInput('projects', projects);
    fixture.componentRef.setInput('locale', 'en');
    await fixture.whenStable();
    return fixture.nativeElement.querySelector('section#projects') as HTMLElement;
  }

  it('is the #projects section, with a message while there are no projects', async () => {
    const section = await render([]);

    expect(section.querySelector('h2')!.textContent!.trim()).toBe('Projects');
    expect(section.textContent).toContain('Coming soon.');
    expect(section.querySelector('article')).toBeNull();
  });

  it('shows the featured projects as blocks linking to their case studies', async () => {
    const section = await render([
      projectFixture({ slug: 'lab', featured: true }),
      projectFixture({ slug: 'aula', featured: true }),
    ]);
    const blocks = [...section.querySelectorAll(':scope > article')];

    expect(blocks.map((block) => block.querySelector('h3')!.textContent!.trim())).toEqual([
      'Title of lab',
      'Title of aula',
    ]);
    const link = blocks[0].querySelector('a')!;
    expect(link.getAttribute('href')).toBe('/en/projects/lab');
    expect(link.textContent!.replace(/\s+/g, ' ').trim()).toBe(
      'Explore case study : Title of lab→',
    );
    expect(section.textContent).not.toContain('Coming soon.');
  });

  it('alternates the side of the text from the second block on', async () => {
    const section = await render([
      projectFixture({ slug: 'lab', featured: true }),
      projectFixture({ slug: 'aula', featured: true }),
    ]);
    const texts = [...section.querySelectorAll(':scope > article > div:not(:has(img))')];

    expect(texts.map((text) => text.classList.contains('lg:order-last'))).toEqual([true, false]);
  });

  it('shows the other projects as cards', async () => {
    const section = await render([
      projectFixture({ slug: 'lab', featured: true }),
      projectFixture({ slug: 'metrics' }),
    ]);

    expect(section.querySelectorAll(':scope > article')).toHaveLength(1);
    expect(
      [...section.querySelectorAll('ul app-project-card h3')].map((h3) => h3.textContent!.trim()),
    ).toEqual(['Title of metrics']);
  });
});
