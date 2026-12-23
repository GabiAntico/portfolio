import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { DEFAULT_LOCALE, LOCALES } from '../../core/i18n/locales';
import { Project } from '../../core/projects/project';
import { ProjectsRepository } from '../../core/projects/projects-repository';

/**
 * Loads the project of the `:slug` route parameter before the page renders. An unknown slug
 * shows the 404 page and keeps the URL (D-041).
 */
export const projectResolver: ResolveFn<Project> = async (route) => {
  const repository = inject(ProjectsRepository);
  const router = inject(Router);

  const project = await repository.findBySlug(route.paramMap.get('slug') ?? '');
  if (project) {
    return project;
  }
  const lang = route.parent?.paramMap.get('lang') ?? DEFAULT_LOCALE;
  return new RedirectCommand(router.createUrlTree(['/', lang, '404']), {
    skipLocationChange: true,
  });
};

/** The projects before and after one, in display order, for the case study's navigation. */
export interface AdjacentProjects {
  readonly previous?: Project;
  readonly next?: Project;
}

/** The neighbors of the project with `slug` in `projects`, which are in display order. */
export function adjacentProjects(projects: readonly Project[], slug: string): AdjacentProjects {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) {
    return {};
  }
  return { previous: projects[index - 1], next: projects[index + 1] };
}

/** Loads the neighbors of the `:slug` project (D-050). */
export const adjacentProjectsResolver: ResolveFn<AdjacentProjects> = async (route) =>
  adjacentProjects(await inject(ProjectsRepository).list(), route.paramMap.get('slug') ?? '');

/** Route parameters to prerender: every published project in every locale. */
export async function projectPrerenderParams(): Promise<Record<'lang' | 'slug', string>[]> {
  const repository = inject(ProjectsRepository);
  const projects = await repository.list();
  return LOCALES.flatMap((lang) => projects.map(({ slug }) => ({ lang, slug })));
}
