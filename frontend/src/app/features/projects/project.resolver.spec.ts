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
import { projectPrerenderParams, projectResolver } from './project.resolver';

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
