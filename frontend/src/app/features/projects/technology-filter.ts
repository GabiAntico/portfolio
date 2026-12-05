import { Project } from '../../core/projects/project';

export interface TechnologyOption {
  readonly name: string;
  /** How many of the projects use it. */
  readonly count: number;
}

/**
 * Every technology used by the projects, most used first, then alphabetically.
 * Names are compared case-insensitively, so "Angular" and "angular" are one option; the
 * spelling of the first project that uses it is kept.
 */
export function technologyOptions(projects: readonly Project[]): TechnologyOption[] {
  const byKey = new Map<string, { name: string; count: number }>();
  for (const project of projects) {
    for (const key of new Set(project.stack.map(normalize))) {
      const name = project.stack.find((technology) => normalize(technology) === key)!;
      const option = byKey.get(key) ?? { name, count: 0 };
      option.count++;
      byKey.set(key, option);
    }
  }
  return [...byKey.values()].sort(
    (a, b) => b.count - a.count || a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }),
  );
}

/** The projects that use `technology`, in their original order; all of them when it is `null`. */
export function filterByTechnology(
  projects: readonly Project[],
  technology: string | null,
): readonly Project[] {
  if (technology === null) {
    return projects;
  }
  const key = normalize(technology);
  return projects.filter((project) => project.stack.some((name) => normalize(name) === key));
}

function normalize(technology: string): string {
  return technology.trim().toLowerCase();
}
