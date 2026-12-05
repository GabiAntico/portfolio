import { projectFixture } from '../../core/projects/testing/project-fixture';
import { filterByTechnology, technologyOptions } from './technology-filter';

describe('technology filter', () => {
  const projects = [
    projectFixture({ slug: 'a', stack: ['Angular', 'Java', 'PostgreSQL'] }),
    projectFixture({ slug: 'b', stack: ['angular', 'TypeScript'] }),
    projectFixture({ slug: 'c', stack: ['Java', 'Spring Boot'] }),
  ];

  describe('technologyOptions', () => {
    it('counts each technology once per project, most used first, then alphabetically', () => {
      expect(technologyOptions(projects)).toEqual([
        { name: 'Angular', count: 2 },
        { name: 'Java', count: 2 },
        { name: 'PostgreSQL', count: 1 },
        { name: 'Spring Boot', count: 1 },
        { name: 'TypeScript', count: 1 },
      ]);
    });

    it('returns no options without projects', () => {
      expect(technologyOptions([])).toEqual([]);
    });

    it('counts a technology repeated in one stack once', () => {
      const repeated = [projectFixture({ stack: ['Angular', 'angular '] })];

      expect(technologyOptions(repeated)).toEqual([{ name: 'Angular', count: 1 }]);
    });
  });

  describe('filterByTechnology', () => {
    const slugs = (list: readonly { slug: string }[]) => list.map((project) => project.slug);

    it('returns every project without a technology', () => {
      expect(filterByTechnology(projects, null)).toBe(projects);
    });

    it('keeps the projects that use the technology, ignoring case, in order', () => {
      expect(slugs(filterByTechnology(projects, 'ANGULAR'))).toEqual(['a', 'b']);
      expect(slugs(filterByTechnology(projects, 'Java'))).toEqual(['a', 'c']);
    });

    it('returns nothing for an unknown technology', () => {
      expect(filterByTechnology(projects, 'Rust')).toEqual([]);
    });
  });
});
