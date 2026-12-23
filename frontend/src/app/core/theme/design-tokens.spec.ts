import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

/**
 * Checks WCAG 2 AA contrast for every real foreground/background pair of the design tokens in
 * `src/styles.css`, in both themes (D-036). Decorative tokens (`border`, `accent-decorative`,
 * `accent-secondary`) carry no information and are not checked.
 */
const css = readFileSync(resolve(process.cwd(), 'src/styles.css'), 'utf8');

function tokensIn(block: string): Record<string, string> {
  const tokens: Record<string, string> = {};
  for (const [, name, value] of block.matchAll(/--color-([a-z-]+):\s*(#[0-9a-f]{6})/gi)) {
    tokens[name] = value;
  }
  return tokens;
}

function blockAfter(selector: string): string {
  const start = css.indexOf(selector);
  expect(start, `"${selector}" not found in styles.css`).toBeGreaterThanOrEqual(0);
  return css.slice(start, css.indexOf('}', start));
}

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const channel = parseInt(hex.slice(i, i + 2), 16) / 255;
    return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

const SURFACES = ['background', 'surface', 'surface-subtle'];
const TEXT = ['fg', 'fg-muted', 'accent', 'accent-hover'];
const CONTROLS = ['border-strong', 'focus'];

const themes = {
  dark: tokensIn(blockAfter('@theme {')),
  light: tokensIn(blockAfter(":root[data-theme='light'] {")),
};

describe.each(Object.entries(themes))('design tokens (%s theme)', (_theme, tokens) => {
  it('defines every checked token', () => {
    for (const name of [...SURFACES, ...TEXT, ...CONTROLS, 'on-accent']) {
      expect(tokens[name], name).toMatch(/^#[0-9a-f]{6}$/i);
    }
  });

  it('gives text at least 4.5:1 on every surface', () => {
    for (const fg of TEXT) {
      for (const bg of SURFACES) {
        expect(contrast(tokens[fg], tokens[bg]), `${fg} on ${bg}`).toBeGreaterThanOrEqual(4.5);
      }
    }
  });

  it('gives button text at least 4.5:1 on the accent, at rest and on hover', () => {
    expect(contrast(tokens['on-accent'], tokens['accent'])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(tokens['on-accent'], tokens['accent-hover'])).toBeGreaterThanOrEqual(4.5);
  });

  it('gives control outlines and focus at least 3:1 on every surface', () => {
    for (const ui of CONTROLS) {
      for (const bg of SURFACES) {
        expect(contrast(tokens[ui], tokens[bg]), `${ui} on ${bg}`).toBeGreaterThanOrEqual(3);
      }
    }
  });
});
