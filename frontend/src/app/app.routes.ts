import { Routes } from '@angular/router';
import { LocaleRedirect } from './core/i18n/locale-redirect';
import { localeGuard } from './core/i18n/locale.guard';
import { RouteSeo } from './core/seo/route-seo';
import { projectsResolver } from './features/projects/projects.resolver';

export const routes: Routes = [
  { path: '', pathMatch: 'full', component: LocaleRedirect },
  {
    path: ':lang',
    canMatch: [localeGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        loadComponent: () => import('./features/home/home').then((m) => m.Home),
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
    ],
  },
  { path: '**', redirectTo: '' },
];
