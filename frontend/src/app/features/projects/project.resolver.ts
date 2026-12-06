import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { DEFAULT_LOCALE, LOCALES } from '../../core/i18n/locales';
import { Project } from '../../core/projects/project';
import { ProjectsRepository } from '../../core/projects/projects-repository';

/**
 * Loads the project of the `:slug` route parameter before the page renders. An unknown slug
 * redirects to the projects list until the localized 404 page exists (D-039).
 */
export const projectResolver: ResolveFn<Project> = async (route) => {
  const repository = inject(ProjectsRepository);
  const router = inject(Router);

  const project = await repository.findBySlug(route.paramMap.get('slug') ?? '');
  if (project) {
    return project;
  }
  const lang = route.parent?.paramMap.get('lang') ?? DEFAULT_LOCALE;
  return new RedirectCommand(router.createUrlTree(['/', lang, 'projects']), { replaceUrl: true });
};

/** Route parameters to prerender: every published project in every locale. */
export async function projectPrerenderParams(): Promise<Record<'lang' | 'slug', string>[]> {
  const repository = inject(ProjectsRepository);
  const projects = await repository.list();
  return LOCALES.flatMap((lang) => projects.map(({ slug }) => ({ lang, slug })));
}
