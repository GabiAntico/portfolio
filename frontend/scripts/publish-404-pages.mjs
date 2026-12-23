// Publishes the prerendered 404 pages where Cloudflare Pages looks for them (D-041).
//
// Pages serves the nearest `404.html` for a missing URL, walking up to `/404.html`. Angular
// prerenders `/<lang>/404` as `<lang>/404/index.html`, so this moves each one to
// `<lang>/404.html` and copies the default locale's page to `/404.html`. Runs after `ng build`.
// It imports `locales.ts` directly (Node strips the types); the build script silences the warning
// about its module type, since this package is CommonJS for `eslint.config.js`.
import { copyFileSync, existsSync, renameSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DEFAULT_LOCALE, LOCALES } from '../src/app/core/i18n/locales.ts';

const browser = join(dirname(fileURLToPath(import.meta.url)), '../dist/frontend/browser');

for (const locale of LOCALES) {
  const prerendered = join(browser, locale, '404', 'index.html');
  if (!existsSync(prerendered)) {
    throw new Error(`Missing ${prerendered}: is ':lang/404' still prerendered?`);
  }
  renameSync(prerendered, join(browser, locale, '404.html'));
  // Without the folder, `/<lang>/404/` is a missing URL too and gets the 404 status.
  rmSync(join(browser, locale, '404'), { recursive: true });
}
copyFileSync(join(browser, DEFAULT_LOCALE, '404.html'), join(browser, '404.html'));

console.log(
  `Published 404 pages: /404.html and ${LOCALES.map((l) => `/${l}/404.html`).join(', ')}`,
);
