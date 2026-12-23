import { MetaDefinition } from '@angular/platform-browser';
import { SiteConfig } from '../config/site-config';
import { isLocale, Locale, LOCALES } from '../i18n/locales';
import { LocalizedText } from '../i18n/localized-text';

/** An image for link previews (D-042). */
export interface ShareImage {
  /** Path on the site, e.g. `/og-image.png`. */
  readonly src: string;
  readonly alt: LocalizedText;
  readonly width: number;
  readonly height: number;
}

/** The SEO content of a page, already translated. */
export interface PageMeta {
  readonly title: string;
  readonly description: string;
  /** Keeps the page out of search results (e.g. the 404 page); it gets no canonical or hreflang links. */
  readonly noindex?: boolean;
  /** Link-preview image; the site's default image when absent. */
  readonly image?: ShareImage;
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
  {
    site,
    url,
    locale,
  }: { site: Pick<SiteConfig, 'url' | 'name' | 'image'>; url: string; locale: Locale },
): MetaTags {
  const segments = url.split(/[?#]/)[0].split('/').filter(Boolean);
  const hasLocale = isLocale(segments[0]);
  const pathSegments = hasLocale ? segments.slice(1) : segments;
  const urlFor = (target: Locale) => `${site.url}/${[target, ...pathSegments].join('/')}/`;
  // The language selector at `/` is its own canonical page: the `x-default` alternate.
  const ownUrl = hasLocale
    ? urlFor(locale)
    : `${site.url}/${segments.map((s) => `${s}/`).join('')}`;
  const canonicalUrl = page.noindex ? undefined : ownUrl;
  const image = page.image ?? site.image;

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
      { property: 'og:image', content: new URL(image.src, site.url).href },
      { property: 'og:image:width', content: String(image.width) },
      { property: 'og:image:height', content: String(image.height) },
      { property: 'og:image:alt', content: image.alt[locale] },
      { property: 'og:locale', content: OPEN_GRAPH_LOCALES[locale] },
      ...LOCALES.filter((other) => other !== locale).map((other) => ({
        property: 'og:locale:alternate',
        content: OPEN_GRAPH_LOCALES[other],
      })),
      // X reads the Open Graph tags for everything else.
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
  };
}
