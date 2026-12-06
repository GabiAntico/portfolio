import { MetaDefinition } from '@angular/platform-browser';
import { SiteConfig } from '../config/site-config';
import { isLocale, Locale, LOCALES } from '../i18n/locales';

/** The SEO content of a page, already translated. */
export interface PageMeta {
  readonly title: string;
  readonly description: string;
  /** Keeps the page out of search results (e.g. the 404 page); it gets no canonical or hreflang links. */
  readonly noindex?: boolean;
}

export interface AlternateLink {
  readonly hreflang: string;
  readonly href: string;
}

export interface MetaTags {
  readonly title: string;
  /** Absent on `noindex` pages. */
  readonly canonicalUrl?: string;
  readonly alternates: readonly AlternateLink[];
  readonly meta: readonly MetaDefinition[];
}

const OPEN_GRAPH_LOCALES: Record<Locale, string> = { en: 'en_US', es: 'es_AR' };

/**
 * Builds every SEO tag of a page. `url` is the router URL, e.g. `/es/projects?tag=java`.
 *
 * URLs end with a slash because Cloudflare Pages serves each prerendered page as
 * `<path>/index.html` and redirects `/en` to `/en/` (D-035).
 */
export function buildMetaTags(
  page: PageMeta,
  { site, url, locale }: { site: Pick<SiteConfig, 'url' | 'name'>; url: string; locale: Locale },
): MetaTags {
  const segments = url.split(/[?#]/)[0].split('/').filter(Boolean);
  const pathSegments = isLocale(segments[0]) ? segments.slice(1) : segments;
  const urlFor = (target: Locale) => `${site.url}/${[target, ...pathSegments].join('/')}/`;
  const canonicalUrl = page.noindex ? undefined : urlFor(locale);

  return {
    title: page.title,
    canonicalUrl,
    alternates: canonicalUrl
      ? [
          ...LOCALES.map((target) => ({ hreflang: target, href: urlFor(target) })),
          { hreflang: 'x-default', href: `${site.url}/` },
        ]
      : [],
    meta: [
      { name: 'description', content: page.description },
      ...(page.noindex ? [{ name: 'robots', content: 'noindex' }] : []),
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: site.name },
      { property: 'og:title', content: page.title },
      { property: 'og:description', content: page.description },
      ...(canonicalUrl ? [{ property: 'og:url', content: canonicalUrl }] : []),
      { property: 'og:locale', content: OPEN_GRAPH_LOCALES[locale] },
      ...LOCALES.filter((other) => other !== locale).map((other) => ({
        property: 'og:locale:alternate',
        content: OPEN_GRAPH_LOCALES[other],
      })),
    ],
  };
}
