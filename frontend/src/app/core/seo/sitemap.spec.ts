import { buildRobotsTxt, buildSitemap, canonicalUrlOf } from './sitemap';

describe('canonicalUrlOf', () => {
  it('reads the canonical link of a page', () => {
    const html =
      '<head><link rel="alternate" hreflang="es" href="https://example.dev/es/">' +
      '<link rel="canonical" href="https://example.dev/en/"></head>';

    expect(canonicalUrlOf(html)).toBe('https://example.dev/en/');
  });

  it('does not depend on the attribute order', () => {
    expect(
      canonicalUrlOf('<link href="https://example.dev/a/?x=1&amp;y=2" rel="canonical" />'),
    ).toBe('https://example.dev/a/?x=1&y=2');
  });

  it('returns undefined for pages without a canonical link', () => {
    const html =
      '<head><meta name="robots" content="noindex"><link rel="icon" href="a.ico"></head>';

    expect(canonicalUrlOf(html)).toBeUndefined();
  });
});

describe('buildSitemap', () => {
  it('lists each URL once, sorted', () => {
    const sitemap = buildSitemap([
      'https://example.dev/es/',
      'https://example.dev/en/',
      'https://example.dev/es/',
    ]);

    expect(sitemap).toBe(
      '<?xml version="1.0" encoding="UTF-8"?>\n' +
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
        '  <url>\n    <loc>https://example.dev/en/</loc>\n  </url>\n' +
        '  <url>\n    <loc>https://example.dev/es/</loc>\n  </url>\n' +
        '</urlset>\n',
    );
  });

  it('escapes XML special characters', () => {
    expect(buildSitemap(['https://example.dev/?a=1&b=2'])).toContain(
      '<loc>https://example.dev/?a=1&amp;b=2</loc>',
    );
  });
});

describe('buildRobotsTxt', () => {
  it('allows every crawler and points to the sitemap', () => {
    expect(buildRobotsTxt('https://example.dev/sitemap.xml')).toBe(
      'User-agent: *\nAllow: /\n\nSitemap: https://example.dev/sitemap.xml\n',
    );
  });
});
