import { InjectionToken } from '@angular/core';

export interface NavItem {
  /** Page inside the locale, without slashes: `''` is the landing page, `projects` is `/:lang/projects`. */
  readonly path: string;
  /** Section of that page, e.g. `projects` links to `#projects` (D-043). */
  readonly fragment?: string;
  /** Translation key of the link text. */
  readonly labelKey: string;
}

/**
 * Entries of the primary navigation, in display order.
 * Each page or landing-page section adds its entry in the same PR that creates it, so the
 * navigation never links to something that does not exist yet.
 */
export const NAV_ITEMS = new InjectionToken<readonly NavItem[]>('NAV_ITEMS', {
  providedIn: 'root',
  factory: () => [
    { path: '', labelKey: 'shell.nav.home' },
    { path: 'projects', labelKey: 'shell.nav.projects' },
  ],
});
