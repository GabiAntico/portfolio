import { InjectionToken } from '@angular/core';
import type { ShareImage } from '../seo/meta-tags';

export interface SiteConfig {
  /** Production origin, without a trailing slash. Canonical URLs always point here (D-013). */
  readonly url: string;
  readonly name: string;
  /** Short mark shown in the header, e.g. `GA` (D-043). */
  readonly shortName: string;
  /** Public repository with the site's source code, linked from the footer. */
  readonly repositoryUrl: string;
  /** Default link-preview image, in `public/` (D-042). Pages can set their own. */
  readonly image: ShareImage;
}

/** The single place where the site's domain is defined. Change it here when the domain changes. */
export const SITE_CONFIG = new InjectionToken<SiteConfig>('SITE_CONFIG', {
  providedIn: 'root',
  factory: () => ({
    url: 'https://gabrielantico.pages.dev',
    name: 'Gabriel Antico',
    shortName: 'GA',
    repositoryUrl: 'https://github.com/GabiAntico/portfolio',
    image: {
      src: '/og-image.png',
      alt: {
        en: 'Gabriel Antico — Portfolio, on a dark background with caramel accents',
        es: 'Gabriel Antico — Portfolio, sobre un fondo oscuro con detalles color caramelo',
      },
      width: 1200,
      height: 630,
    },
  }),
});
