/** Runs on staged files only, from the pre-commit hook (D-028). */
const quote = (files) => files.map((file) => JSON.stringify(file)).join(' ');

export default {
  'frontend/**/*.{ts,html}': (files) => [
    `prettier --write ${quote(files)}`,
    `pnpm --filter frontend exec eslint --fix ${quote(files)}`,
  ],
  '*.{js,mjs,cjs,json,css,md,yml,yaml}': 'prettier --write',
};
