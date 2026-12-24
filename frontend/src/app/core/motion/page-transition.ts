import { afterNextRender, inject, Injector } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivateFn,
  Event,
  NavigationCancel,
  NavigationCancellationCode,
  NavigationEnd,
  NavigationError,
  Router,
} from '@angular/router';
import { filter, firstValueFrom } from 'rxjs';
import { MovingCovers } from './project-cover';
import { ViewTransitions } from './view-transitions';

/**
 * Animates the change to a page (D-055): the pages cross-fade and a project's cover moves to its
 * place in the other one. A guard, because the browser must capture the current page before the
 * router replaces it. `loadPage` is the route's `loadComponent`: the page stands still while a
 * transition waits, so its code loads first.
 *
 * Not the router's `withViewTransitions()`: it animates every navigation, so it would replace the
 * language transition and also run for `#section` links.
 */
export function animatePageChange(loadPage: () => Promise<unknown>): CanActivateFn {
  return async (route) => {
    const injector = inject(Injector);
    const covers = inject(MovingCovers);
    const router = inject(Router);
    const transitions = inject(ViewTransitions);
    const navigation = router.currentNavigation();

    // The first page has nothing before it, and a language switch already runs its own transition.
    if (!router.navigated || transitions.running) {
      return true;
    }
    // The browser already animated it, e.g. going back with a swipe.
    if (navigation?.trigger === 'popstate' && transitions.animatedByBrowser) {
      return true;
    }
    try {
      await loadPage();
    } catch {
      // The router loads the page again and reports the error.
      return true;
    }
    if (router.currentNavigation()?.id !== navigation?.id) {
      return true;
    }
    const slugs = [slugOf(router.routerState.snapshot.root), slugOf(route)];
    covers.slugs.set(slugs.filter((slug) => slug !== null));
    // The covers need their names in the page when the browser captures it.
    await new Promise<void>((resolve) => afterNextRender(() => resolve(), { injector }));
    await new Promise<void>((captured) => {
      const transition = transitions.run('page', async () => {
        const settled = firstValueFrom(router.events.pipe(filter(isSettled)));
        captured();
        await settled;
        // The router scrolls in a task of its own after the navigation; this one runs after it.
        await new Promise((resolve) => setTimeout(resolve));
      });
      const clear = () => covers.slugs.set([]);
      transition.then(clear, clear);
    });
    return true;
  };
}

/** The `:slug` of a page, if it is a project's. */
function slugOf(route: ActivatedRouteSnapshot): string | null {
  return route.firstChild ? slugOf(route.firstChild) : route.paramMap.get('slug');
}

/** Whether the navigation is over, and not just replaced by another one. */
function isSettled(event: Event): boolean {
  return (
    event instanceof NavigationEnd ||
    event instanceof NavigationError ||
    (event instanceof NavigationCancel &&
      event.code !== NavigationCancellationCode.Redirect &&
      event.code !== NavigationCancellationCode.SupersededByNewNavigation)
  );
}
