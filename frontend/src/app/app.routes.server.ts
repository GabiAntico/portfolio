import { RenderMode, ServerRoute } from '@angular/ssr';
import { LOCALES } from './core/i18n/locales';
import { projectPrerenderParams } from './features/projects/project.resolver';

/** Every public route is prerendered to static HTML, once per locale (D-006, D-009). */
export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  {
    path: ':lang',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => LOCALES.map((lang) => ({ lang })),
  },
  {
    path: ':lang/projects',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => LOCALES.map((lang) => ({ lang })),
  },
  {
    path: ':lang/404',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => LOCALES.map((lang) => ({ lang })),
  },
  {
    path: ':lang/projects/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: projectPrerenderParams,
  },
  { path: '**', renderMode: RenderMode.Client },
];
