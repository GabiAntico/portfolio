import { Route, Routes } from '@angular/router';
import { LocaleRedirect } from './core/i18n/locale-redirect';
import { defaultLocaleGuard, localeGuard } from './core/i18n/locale.guard';
import { RouteSeo } from './core/seo/route-seo';
import { featuredProjectsResolver } from './features/home/featured-projects';
import { projectResolver } from './features/projects/project.resolver';
import { projectsResolver } from './features/projects/projects.resolver';

/** The 404 page, kept out of search results (D-041). */
const notFoundPage = {
  loadComponent: () => import('./features/not-found/not-found-page').then((m) => m.NotFoundPage),
  data: {
    seo: {
      titleKey: 'notFound.meta.title',
      descriptionKey: 'notFound.meta.description',
      noindex: true,
    } satisfies RouteSeo,
  },
} satisfies Route;

export const routes: Routes = [
  {
    // The language selector, shared as the site's address: it gets the home page's SEO tags in the
    // default locale, so its link preview has a description and an image (D-042).
    path: '',
    pathMatch: 'full',
    canMatch: [defaultLocaleGuard],
    component: LocaleRedirect,
    data: {
      seo: {
        titleKey: 'home.meta.title',
        descriptionKey: 'home.meta.description',
      } satisfies RouteSeo,
    },
  },
  {
    path: ':lang',
    canMatch: [localeGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        loadComponent: () => import('./features/home/home').then((m) => m.Home),
        resolve: { featuredProjects: featuredProjectsResolver },
        data: {
          seo: {
            titleKey: 'home.meta.title',
            descriptionKey: 'home.meta.description',
          } satisfies RouteSeo,
        },
      },
      {
        path: 'projects',
        loadComponent: () =>
          import('./features/projects/projects-page').then((m) => m.ProjectsPage),
        resolve: { projects: projectsResolver },
        data: {
          seo: {
            titleKey: 'projects.meta.title',
            descriptionKey: 'projects.meta.description',
          } satisfies RouteSeo,
        },
      },
      {
        // Sets its SEO tags from the project, so it has no `data.seo` (D-035).
        path: 'projects/:slug',
        loadComponent: () =>
          import('./features/projects/project-detail-page').then((m) => m.ProjectDetailPage),
        resolve: { project: projectResolver },
      },
      // Prerendered per locale and published as `/<lang>/404.html` by the post-build step.
      { path: '404', ...notFoundPage },
      { path: '**', ...notFoundPage },
    ],
  },
  // Unknown URLs outside a locale (e.g. `/fr/…`): the 404 page in the default locale.
  { path: '**', canMatch: [defaultLocaleGuard], ...notFoundPage },
];
