import { InjectionToken } from '@angular/core';

export interface SiteConfig {
  /** Production origin, without a trailing slash. Canonical URLs always point here (D-013). */
  readonly url: string;
  readonly name: string;
}

/** The single place where the site's domain is defined. Change it here when the domain changes. */
export const SITE_CONFIG = new InjectionToken<SiteConfig>('SITE_CONFIG', {
  providedIn: 'root',
  factory: () => ({ url: 'https://gabrielantico.pages.dev', name: 'Gabriel Antico' }),
});
