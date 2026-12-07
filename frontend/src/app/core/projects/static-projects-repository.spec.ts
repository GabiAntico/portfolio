import { TestBed } from '@angular/core/testing';
import type { Mock } from 'vitest';
import { Project } from './project';
import { PROJECTS_SOURCE, StaticProjectsRepository } from './static-projects-repository';

const text = (value: string) => ({ en: value, es: value });

function project(overrides: Partial<Project> & Pick<Project, 'slug'>): Project {
  return {
    id: overrides.slug,
    title: text(overrides.slug),
    summary: text('Summary'),
    category: text('Web app'),
    stage: 'in-use',
    sections: {
      context: text('Context'),
      solution: text('Solution'),
      contribution: text('Contribution'),
      challenges: text('Challenges'),
      results: text('Results'),
    },
    role: text('Role'),
    stack: ['Angular'],
    coverImage: { src: '/cover.webp', alt: text('Cover'), width: 1200, height: 630 },
    gallery: [],
    links: [],
    startDate: '2026-01-01',
    featured: false,
    order: 1,
    status: 'published',
    ...overrides,
  };
}

describe('StaticProjectsRepository', () => {
  const projects: Project[] = [
    project({ slug: 'second', order: 2 }),
    project({ slug: 'draft', order: 0, status: 'draft' }),
    project({ slug: 'first', order: 1 }),
  ];
  let loadSource: Mock<() => Promise<readonly Project[]>>;
  let repository: StaticProjectsRepository;

  beforeEach(() => {
    loadSource = vi.fn(() => Promise.resolve(projects));
    TestBed.configureTestingModule({
      providers: [StaticProjectsRepository, { provide: PROJECTS_SOURCE, useValue: loadSource }],
    });
    repository = TestBed.inject(StaticProjectsRepository);
  });

  it('lists only published projects, sorted by order', async () => {
    const listed = await repository.list();
    expect(listed.map((p) => p.slug)).toEqual(['first', 'second']);
  });

  it('finds a published project by slug', async () => {
    expect((await repository.findBySlug('second'))?.slug).toBe('second');
  });

  it('does not find drafts or unknown slugs', async () => {
    expect(await repository.findBySlug('draft')).toBeUndefined();
    expect(await repository.findBySlug('missing')).toBeUndefined();
  });

  it('loads the source only once', async () => {
    await repository.list();
    await repository.findBySlug('first');
    expect(loadSource).toHaveBeenCalledTimes(1);
  });

  it('retries after a failed load', async () => {
    loadSource.mockRejectedValueOnce(new Error('chunk failed'));

    await expect(repository.list()).rejects.toThrow('chunk failed');
    expect((await repository.list()).map((p) => p.slug)).toEqual(['first', 'second']);
    expect(loadSource).toHaveBeenCalledTimes(2);
  });
});
