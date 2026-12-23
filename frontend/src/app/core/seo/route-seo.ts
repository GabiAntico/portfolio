import { DestroyRef, EnvironmentProviders, inject, provideAppInitializer } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRouteSnapshot, NavigationEnd, Router } from '@angular/router';
import { TranslocoService } from '@jsverse/transloco';
import { filter } from 'rxjs';
import { isLocale } from '../i18n/locales';
import { SeoService } from './seo.service';

/** Translation keys of a page's SEO content, set as `data: { seo: … }` on its route. */
export interface RouteSeo {
  readonly titleKey: string;
  readonly descriptionKey: string;
  /** Keeps the page out of search results (D-041). */
  readonly noindex?: boolean;
}

/**
 * After every navigation, applies the `data.seo` of the deepest route that defines it, in the
 * active locale. Running on `NavigationEnd` also covers language switches, which reuse the page
 * component. Routes without `data.seo` leave the tags untouched.
 */
export function provideRouteSeo(): EnvironmentProviders {
  return provideAppInitializer(() => {
    const router = inject(Router);
    const transloco = inject(TranslocoService);
    const seo = inject(SeoService);

    router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(inject(DestroyRef)),
      )
      .subscribe((event) => {
        const routeSeo = deepestRouteSeo(router.routerState.snapshot.root);
        const locale = transloco.getActiveLang();
        if (!routeSeo || !isLocale(locale)) {
          return;
        }
        seo.apply(
          {
            title: transloco.translate(routeSeo.titleKey),
            description: transloco.translate(routeSeo.descriptionKey),
            noindex: routeSeo.noindex,
          },
          event.urlAfterRedirects,
          locale,
        );
      });
  });
}

function deepestRouteSeo(route: ActivatedRouteSnapshot): RouteSeo | undefined {
  let found: RouteSeo | undefined;
  for (let current: ActivatedRouteSnapshot | null = route; current; current = current.firstChild) {
    found = (current.data['seo'] as RouteSeo | undefined) ?? found;
  }
  return found;
}
