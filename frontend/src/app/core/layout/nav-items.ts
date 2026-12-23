import { InjectionToken } from '@angular/core';

export interface NavItem {
  /** Page inside the locale, without slashes: `''` is the landing page, `about` is `/:lang/about`. */
  readonly path: string;
  /** Section of that page, e.g. `projects` links to `#projects` (D-043). */
  readonly fragment?: string;
  /** Pages under this path also mark the entry, e.g. `projects` for every case study. */
  readonly activeOn?: string;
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
    { path: '', fragment: 'projects', activeOn: 'projects', labelKey: 'shell.nav.projects' },
    { path: '', fragment: 'stack', labelKey: 'shell.nav.stack' },
    { path: '', fragment: 'background', labelKey: 'shell.nav.background' },
    { path: '', fragment: 'about', labelKey: 'shell.nav.about' },
  ],
});

/**
 * Whether `item` is the current entry. `path` is the current page inside the locale, without
 * slashes (`''`, `projects/aula`); `section` is the landing-page section in view, if any.
 */
export function isNavItemActive(item: NavItem, path: string, section?: string): boolean {
  const isUnder = (base: string) => path === base || (base !== '' && path.startsWith(`${base}/`));
  if (item.activeOn !== undefined && isUnder(item.activeOn)) {
    return true;
  }
  if (!isUnder(item.path)) {
    return false;
  }
  if (item.fragment !== undefined) {
    return section === item.fragment;
  }
  // The landing page's own entry is current only at its top, before any section.
  return item.path !== '' || section === undefined;
}
