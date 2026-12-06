import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { Project } from '../../core/projects/project';
import { ProjectsRepository } from '../../core/projects/projects-repository';

/** How many projects the home page features (D-040). */
export const FEATURED_LIMIT = 3;

/** The featured projects, in display order, up to `limit`. */
export function featuredProjects(
  projects: readonly Project[],
  limit = FEATURED_LIMIT,
): readonly Project[] {
  return projects.filter((project) => project.featured).slice(0, limit);
}

/** Loads the featured projects before the home page renders, so they are prerendered. */
export const featuredProjectsResolver: ResolveFn<readonly Project[]> = async () => {
  const repository = inject(ProjectsRepository);
  return featuredProjects(await repository.list());
};
