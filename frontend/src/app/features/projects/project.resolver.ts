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

/** Route parameters to prerender: every published project in every locale. */
export async function projectPrerenderParams(): Promise<Record<'lang' | 'slug', string>[]> {
  const repository = inject(ProjectsRepository);
  const projects = await repository.list();
  return LOCALES.flatMap((lang) => projects.map(({ slug }) => ({ lang, slug })));
}
