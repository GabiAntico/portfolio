import { Project } from '../../core/projects/project';

/** How many projects the landing page shows as main projects (D-045). */
export const MAIN_PROJECTS_LIMIT = 2;

export interface LandingProjects {
  /** Featured projects, in display order, up to `MAIN_PROJECTS_LIMIT`: editorial blocks. */
  readonly main: readonly Project[];
  /** Every other published project, in display order: a grid of cards. */
  readonly others: readonly Project[];
}

/** Splits the published projects into the landing page's main and secondary projects. */
export function landingProjects(
  projects: readonly Project[],
  limit = MAIN_PROJECTS_LIMIT,
): LandingProjects {
  const main = projects.filter((project) => project.featured).slice(0, limit);
  return { main, others: projects.filter((project) => !main.includes(project)) };
}
