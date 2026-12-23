import { projectFixture } from '../../core/projects/testing/project-fixture';
import { landingProjects } from './landing-projects';

describe('landingProjects', () => {
  const slugs = (projects: readonly { slug: string }[]) => projects.map(({ slug }) => slug);

  it('shows the first featured projects as main projects and the rest as secondary', () => {
    const { main, others } = landingProjects([
      projectFixture({ slug: 'a', featured: false }),
      projectFixture({ slug: 'b', featured: true }),
      projectFixture({ slug: 'c', featured: true }),
      projectFixture({ slug: 'd', featured: true }),
    ]);

    expect(slugs(main)).toEqual(['b', 'c']);
    expect(slugs(others)).toEqual(['a', 'd']);
  });

  it('works without featured projects or without any project', () => {
    expect(slugs(landingProjects([projectFixture({ slug: 'a' })]).others)).toEqual(['a']);
    expect(landingProjects([])).toEqual({ main: [], others: [] });
  });
});
