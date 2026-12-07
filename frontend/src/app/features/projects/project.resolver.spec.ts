import { TestBed } from '@angular/core/testing';
import {
  ActivatedRouteSnapshot,
  convertToParamMap,
  RedirectCommand,
  Router,
} from '@angular/router';
import { provideRouter } from '@angular/router';
import { Project } from '../../core/projects/project';
import { ProjectsRepository } from '../../core/projects/projects-repository';
import { projectFixture } from '../../core/projects/testing/project-fixture';
import { adjacentProjects, projectPrerenderParams, projectResolver } from './project.resolver';

describe('project resolver', () => {
  const projects = [projectFixture({ slug: 'aula' }), projectFixture({ slug: 'lab' })];

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        {
          provide: ProjectsRepository,
          useValue: {
            list: async () => projects,
            findBySlug: async (slug: string) => projects.find((p) => p.slug === slug),
          } satisfies ProjectsRepository,
        },
      ],
    });
  });

  function resolve(slug: string, lang = 'es') {
    const route = {
      paramMap: convertToParamMap({ slug }),
      parent: { paramMap: convertToParamMap({ lang }) },
    } as unknown as ActivatedRouteSnapshot;
    return TestBed.runInInjectionContext(
      () => projectResolver(route, {} as never) as Promise<Project | RedirectCommand>,
    );
  }

  it('resolves the project with the slug', async () => {
    expect(await resolve('lab')).toBe(projects[1]);
  });

  it('shows the 404 page in the same locale for an unknown slug, keeping the URL', async () => {
    const result = await resolve('missing');

    expect(result).toBeInstanceOf(RedirectCommand);
    const command = result as RedirectCommand;
    expect(TestBed.inject(Router).serializeUrl(command.redirectTo)).toBe('/es/404');
    expect(command.navigationBehaviorOptions?.skipLocationChange).toBe(true);
  });

  it('prerenders every published project in every locale', async () => {
    const params = await TestBed.runInInjectionContext(() => projectPrerenderParams());

    expect(params).toEqual([
      { lang: 'en', slug: 'aula' },
      { lang: 'en', slug: 'lab' },
      { lang: 'es', slug: 'aula' },
      { lang: 'es', slug: 'lab' },
    ]);
  });
});

describe('adjacentProjects', () => {
  const [a, b, c] = ['a', 'b', 'c'].map((slug) => projectFixture({ slug }));

  it('returns the projects before and after one, in display order', () => {
    expect(adjacentProjects([a, b, c], 'b')).toEqual({ previous: a, next: c });
  });

  it('has no previous project for the first one and no next one for the last', () => {
    expect(adjacentProjects([a, b, c], 'a')).toEqual({ previous: undefined, next: b });
    expect(adjacentProjects([a, b, c], 'c')).toEqual({ previous: b, next: undefined });
  });

  it('returns nothing for an unknown slug', () => {
    expect(adjacentProjects([a, b, c], 'missing')).toEqual({});
  });
});
