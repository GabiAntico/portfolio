import { TestBed } from '@angular/core/testing';
import { ProjectsRepository } from '../../core/projects/projects-repository';
import { projectFixture } from '../../core/projects/testing/project-fixture';
import { featuredProjects, featuredProjectsResolver } from './featured-projects';

describe('featuredProjects', () => {
  const slugs = (projects: readonly { slug: string }[]) => projects.map((p) => p.slug);

  it('keeps only featured projects, in their order', () => {
    const projects = [
      projectFixture({ slug: 'a', featured: true }),
      projectFixture({ slug: 'b' }),
      projectFixture({ slug: 'c', featured: true }),
    ];

    expect(slugs(featuredProjects(projects))).toEqual(['a', 'c']);
  });

  it('features at most three projects by default', () => {
    const projects = ['a', 'b', 'c', 'd'].map((slug) => projectFixture({ slug, featured: true }));

    expect(slugs(featuredProjects(projects))).toEqual(['a', 'b', 'c']);
    expect(slugs(featuredProjects(projects, 2))).toEqual(['a', 'b']);
  });

  it('returns nothing when no project is featured', () => {
    expect(featuredProjects([projectFixture()])).toEqual([]);
  });

  it('resolves the featured published projects', async () => {
    const projects = [projectFixture({ slug: 'a' }), projectFixture({ slug: 'b', featured: true })];
    TestBed.configureTestingModule({
      providers: [
        {
          provide: ProjectsRepository,
          useValue: { list: async () => projects, findBySlug: async () => undefined },
        },
      ],
    });

    const resolved = await TestBed.runInInjectionContext(() =>
      featuredProjectsResolver({} as never, {} as never),
    );

    expect(slugs(resolved as readonly { slug: string }[])).toEqual(['b']);
  });
});
