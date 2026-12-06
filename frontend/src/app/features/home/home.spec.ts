import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideTransloco, TranslocoService } from '@jsverse/transloco';
import { Project } from '../../core/projects/project';
import { projectFixture } from '../../core/projects/testing/project-fixture';
import { Home } from './home';

describe('Home', () => {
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
        home: {
          hero: { title: 'I turn real problems into', highlight: 'software solutions.' },
          featured: { title: 'Featured projects', all: 'All projects' },
        },
        projects: { present: 'present', stack: 'Technologies' },
      },
      'en',
    );
    transloco.setActiveLang('en');
  });

  async function render(featuredProjects: readonly Project[]) {
    const fixture = TestBed.createComponent(Home);
    fixture.componentRef.setInput('featuredProjects', featuredProjects);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('starts with the hero', async () => {
    const page = await render([]);

    expect(page.querySelector('app-hero h1')).not.toBeNull();
  });

  it('hides the featured section when no project is featured', async () => {
    const page = await render([]);

    expect(page.querySelector('h2')).toBeNull();
    expect(page.querySelector('#featured-projects')).toBeNull();
    expect(page.textContent).not.toContain('Featured projects');
  });

  it('shows the featured projects under their own heading', async () => {
    const page = await render([
      projectFixture({ slug: 'aula', featured: true }),
      projectFixture({ slug: 'lab', featured: true }),
    ]);

    expect(page.querySelector('h2')!.textContent!.trim()).toBe('Featured projects');
    expect([...page.querySelectorAll('h3')].map((h3) => h3.textContent!.trim())).toEqual([
      'Title of aula',
      'Title of lab',
    ]);
    expect(page.textContent).toContain('All projects');
  });
});
