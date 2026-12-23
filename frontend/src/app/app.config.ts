import { ApplicationConfig, isDevMode, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideRouter, withComponentInputBinding, withInMemoryScrolling } from '@angular/router';
import { provideTransloco } from '@jsverse/transloco';
import { DEFAULT_LOCALE, LOCALES } from './core/i18n/locales';
import { BundledTranslocoLoader } from './core/i18n/transloco-loader';
import { ProjectsRepository } from './core/projects/projects-repository';
import { StaticProjectsRepository } from './core/projects/static-projects-repository';
import { provideRouteSeo } from './core/seo/route-seo';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withComponentInputBinding(),
      // New pages start at the top, back/forward restore the position, and `#section` links scroll.
      withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' }),
    ),
    provideClientHydration(withEventReplay()),
    provideTransloco({
      config: {
        availableLangs: [...LOCALES],
        defaultLang: DEFAULT_LOCALE,
        fallbackLang: DEFAULT_LOCALE,
        reRenderOnLangChange: true,
        prodMode: !isDevMode(),
        missingHandler: { logMissingKey: true, useFallbackTranslation: true },
      },
      loader: BundledTranslocoLoader,
    }),
    { provide: ProjectsRepository, useClass: StaticProjectsRepository },
    provideRouteSeo(),
  ],
};
