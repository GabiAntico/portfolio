import { InjectionToken } from '@angular/core';

export interface NavItem {
  /** Path inside the locale, without slashes: `projects` links to `/:lang/projects`. */
  readonly path: string;
  /** Translation key of the link text. */
  readonly labelKey: string;
}

/**
 * Entries of the primary navigation, in display order.
 * Each page adds its entry in the same PR that creates the page, so the navigation never links
 * to a page that does not exist yet. The header hides the navigation while the list is empty.
 */
export const NAV_ITEMS = new InjectionToken<readonly NavItem[]>('NAV_ITEMS', {
  providedIn: 'root',
  factory: () => [],
});
