import { DOCUMENT } from '@angular/common';
import { inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { SITE_CONFIG } from '../config/site-config';
import { Locale } from '../i18n/locales';
import { AlternateLink, buildMetaTags, PageMeta } from './meta-tags';

const REPEATED_PROPERTY = 'og:locale:alternate';
/** Tags that only some pages have: removed first, so they do not leak into the next page. */
const OPTIONAL_TAGS = ['name="robots"', 'property="og:url"'];

/** Writes a page's SEO tags into the document; works in the browser and while prerendering. */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly document = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly site = inject(SITE_CONFIG);

  apply(page: PageMeta, url: string, locale: Locale): void {
    const tags = buildMetaTags(page, { site: this.site, url, locale });

    this.title.setTitle(tags.title);
    // `updateTag` matches a single tag by name or property, so repeated properties
    // (one `og:locale:alternate` per other locale) are removed and added again instead.
    for (const old of this.meta.getTags(`property="${REPEATED_PROPERTY}"`)) {
      this.meta.removeTagElement(old);
    }
    for (const selector of OPTIONAL_TAGS) {
      this.meta.removeTag(selector);
    }
    for (const tag of tags.meta) {
      if (tag.property === REPEATED_PROPERTY) {
        this.meta.addTag(tag);
      } else {
        this.meta.updateTag(tag);
      }
    }
    this.setCanonical(tags.canonicalUrl);
    this.setAlternates(tags.alternates);
  }

  private setCanonical(href: string | undefined): void {
    let link = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (href === undefined) {
      link?.remove();
      return;
    }
    if (!link) {
      link = this.document.createElement('link');
      link.rel = 'canonical';
      this.document.head.appendChild(link);
    }
    link.href = href;
  }

  private setAlternates(alternates: readonly AlternateLink[]): void {
    for (const old of this.document.head.querySelectorAll('link[rel="alternate"][hreflang]')) {
      old.remove();
    }
    for (const { hreflang, href } of alternates) {
      const link = this.document.createElement('link');
      link.rel = 'alternate';
      link.hreflang = hreflang;
      link.href = href;
      this.document.head.appendChild(link);
    }
  }
}
