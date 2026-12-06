// Used by the post-build script `scripts/generate-seo-files.mjs`, which Node runs by stripping the
// types: keep this file free of imports and of TypeScript-only runtime syntax (enums, namespaces).

const LINK_TAG = /<link\b[^>]*>/gi;
const ATTRIBUTE = /([\w:-]+)\s*=\s*"([^"]*)"/g;

/**
 * The canonical URL of a prerendered page, or `undefined` if it has none. Pages kept out of
 * search results (`noindex`, D-041) and the `/` redirect page have none.
 */
export function canonicalUrlOf(html: string): string | undefined {
  for (const [tag] of html.matchAll(LINK_TAG)) {
    const attributes = new Map(
      Array.from(tag.matchAll(ATTRIBUTE), ([, name, value]) => [name.toLowerCase(), value]),
    );
    const href = attributes.get('href');
    if (attributes.get('rel') === 'canonical' && href) {
      return href.replaceAll('&amp;', '&');
    }
  }
  return undefined;
}

/** A `sitemap.xml` listing each URL once, sorted (D-042). */
export function buildSitemap(urls: Iterable<string>): string {
  const entries = [...new Set(urls)]
    .sort()
    .map((url) => `  <url>\n    <loc>${escapeXml(url)}</loc>\n  </url>\n`)
    .join('');
  return (
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    entries +
    '</urlset>\n'
  );
}

/** A `robots.txt` that allows every crawler and points to the sitemap (D-042). */
export function buildRobotsTxt(sitemapUrl: string): string {
  return `User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl}\n`;
}

function escapeXml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}
