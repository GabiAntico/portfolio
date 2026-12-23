import { DOCUMENT } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { Meta } from '@angular/platform-browser';
import { SITE_CONFIG } from '../config/site-config';
import { SeoService } from './seo.service';

describe('SeoService', () => {
  let seo: SeoService;
  let head: HTMLHeadElement;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        {
          provide: SITE_CONFIG,
          useValue: {
            url: 'https://example.dev',
            name: 'Ex',
            image: { src: '/og.png', alt: { en: 'Logo', es: 'Logo' }, width: 1200, height: 630 },
          },
        },
      ],
    });
    seo = TestBed.inject(SeoService);
    head = TestBed.inject(DOCUMENT).head;
  });

  const hrefs = (selector: string) =>
    Array.from(head.querySelectorAll<HTMLLinkElement>(selector)).map((link) => link.href);

  it('writes the title, meta tags, canonical and alternate links', () => {
    seo.apply({ title: 'Projects', description: 'All of them.' }, '/en/projects', 'en');

    expect(TestBed.inject(DOCUMENT).title).toBe('Projects');
    expect(head.querySelector('meta[name="description"]')?.getAttribute('content')).toBe(
      'All of them.',
    );
    expect(head.querySelector('meta[property="og:url"]')?.getAttribute('content')).toBe(
      'https://example.dev/en/projects/',
    );
    expect(hrefs('link[rel="canonical"]')).toEqual(['https://example.dev/en/projects/']);
    expect(hrefs('link[rel="alternate"][hreflang]')).toEqual([
      'https://example.dev/en/projects/',
      'https://example.dev/es/projects/',
      'https://example.dev/',
    ]);
  });

  it('replaces the previous page tags instead of duplicating them', () => {
    // Stale repeated tags, as if the site had more locales before.
    TestBed.inject(Meta).addTags([
      { property: 'og:locale:alternate', content: 'fr_FR' },
      { property: 'og:locale:alternate', content: 'de_DE' },
    ]);
    seo.apply({ title: 'Projects', description: 'All of them.' }, '/en/projects', 'en');
    seo.apply({ title: 'Inicio', description: 'Hola.' }, '/es', 'es');

    expect(head.querySelectorAll('meta[name="description"]')).toHaveLength(1);
    expect(
      Array.from(head.querySelectorAll('meta[property="og:locale:alternate"]')).map((tag) =>
        tag.getAttribute('content'),
      ),
    ).toEqual(['en_US']);
    expect(hrefs('link[rel="canonical"]')).toEqual(['https://example.dev/es/']);
    expect(hrefs('link[rel="alternate"][hreflang]')).toHaveLength(3);
  });

  it('keeps noindex pages out of search results, and indexes the next page again', () => {
    seo.apply({ title: 'Projects', description: 'All of them.' }, '/en/projects', 'en');
    seo.apply({ title: 'Not found', description: 'Missing.', noindex: true }, '/en/404', 'en');

    expect(head.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe('noindex');
    expect(head.querySelector('meta[property="og:url"]')).toBeNull();
    expect(head.querySelector('link[rel="canonical"]')).toBeNull();
    expect(head.querySelectorAll('link[rel="alternate"][hreflang]')).toHaveLength(0);

    seo.apply({ title: 'Inicio', description: 'Hola.' }, '/es', 'es');

    expect(head.querySelector('meta[name="robots"]')).toBeNull();
    expect(hrefs('link[rel="canonical"]')).toEqual(['https://example.dev/es/']);
  });
});
