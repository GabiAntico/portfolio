// Generates `sitemap.xml` and `robots.txt` from the prerendered pages (D-042). Runs after `ng build`
// and `publish-404-pages.mjs`.
//
// The sitemap lists every page with a canonical link, so it follows the pages' own SEO tags:
// `noindex` pages (the 404 pages) and the `/` redirect page are left out. The site's origin comes
// from those canonical URLs, which `SITE_CONFIG` sets. The logic lives in `sitemap.ts`, which has
// unit tests; Node strips its types.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildRobotsTxt, buildSitemap, canonicalUrlOf } from '../src/app/core/seo/sitemap.ts';

const browser = join(dirname(fileURLToPath(import.meta.url)), '../dist/frontend/browser');

const urls = readdirSync(browser, { recursive: true })
  .filter((file) => file.endsWith('.html'))
  .map((file) => canonicalUrlOf(readFileSync(join(browser, file), 'utf8')))
  .filter((url) => url !== undefined);
if (urls.length === 0) {
  throw new Error(`No page with a canonical link in ${browser}: is the site still prerendered?`);
}

writeFileSync(join(browser, 'sitemap.xml'), buildSitemap(urls));
writeFileSync(join(browser, 'robots.txt'), buildRobotsTxt(new URL('/sitemap.xml', urls[0]).href));

console.log(`Generated /sitemap.xml (${new Set(urls).size} pages) and /robots.txt`);
