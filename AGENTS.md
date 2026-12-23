# AGENTS.md

Instructions for AI agents and contributors working on this repository.
The reasoning behind every rule lives in [`docs/DECISIONS.md`](docs/DECISIONS.md) (referenced as `D-XXX`).

## Project

Personal portfolio of Gabriel Antico, shown to companies and recruiters. The code itself is part of the portfolio, so it must look like professional, modern work.

- **Now (phases 0–2):** static, bilingual (EN/ES) Angular site, prerendered and hosted on Cloudflare Pages. Projects live as JSON in the repo.
- **Later (phases 3–4):** Java 25 + Spring Boot API, PostgreSQL and an owner-only admin panel. The public site stays static: the backend triggers rebuilds (D-004).

## Golden rules

1. **English everywhere**: code, comments, commits, branches, PRs, docs. Spanish only as site content (`es` translations, `es` fields of `LocalizedText`) (D-031).
2. **Never commit or push directly to `main` or `develop`**. Work on a branch and open a PR (D-027).
3. **Never skip hooks** (`--no-verify`, `HUSKY=0`). If a hook fails, fix the cause (D-028).
4. **Always use pnpm**, never npm or yarn (D-026).
5. **No secrets in the repo**: it is public (D-025).
6. **Never bump versions, edit `CHANGELOG.md` or create tags by hand**: release-please owns them (D-027).
7. **Use the owner's personal GitHub identity** (`GabiAntico`, noreply email). Check `git config user.email` and `gh auth status` before committing, pushing or using `gh` (D-029).
8. **Record new architecture or technology decisions** in `docs/DECISIONS.md`.

## Repository layout

```
.
├── frontend/                 # Angular app (pnpm workspace package "frontend")
│   ├── src/app/
│   │   ├── core/             # app-wide services: config, i18n, layout, SEO, theme, data access
│   │   │   ├── config/       # SITE_CONFIG: the site's URL and name
│   │   │   ├── i18n/         # locales, Transloco loader, locale guard/service/redirect
│   │   │   ├── layout/       # app shell: header, footer, nav items, language switcher, theme toggle
│   │   │   ├── markdown/     # renderMarkdown(): Markdown content (case-study sections) to HTML
│   │   │   ├── motion/       # ViewTransitions: animated whole-page changes (D-053); appReveal: content that appears on scroll (D-054); animatePageChange and appProjectCover (D-055)
│   │   │   ├── profile/      # the owner's profile, stack and background: PROFILE, STACK, BACKGROUND tokens
│   │   │   ├── projects/     # Project model, ProjectsRepository and its static implementation
│   │   │   ├── seo/          # meta tags, SeoService and route-driven SEO
│   │   │   └── theme/        # themes, ThemeService (light/dark), design-token contrast spec
│   │   ├── features/         # one folder per page/feature (home, projects, not-found)
│   │   └── shared/           # reusable presentational components
│   ├── src/data/             # projects.json, profile.json, stack.json and background.json (site content, validated by their specs)
│   ├── src/i18n/             # en.json, es.json (UI translations)
│   ├── src/index.html        # inline theme and locale-redirect scripts
│   ├── public/               # static files: site icons and manifest (D-052), og-image.png (link-preview image, D-042)
│   └── scripts/              # post-build steps: 404 pages (D-041), sitemap.xml and robots.txt (D-042)
├── backend/                  # Spring Boot API (phase 3, not created yet)
├── .agents/skills/           # agent skills shared by every tool (incremental-handoff)
├── docs/DECISIONS.md         # decision log
├── docs/design/              # visual identity, content and navigation spec, wireframe, og-image.html (link-preview image source)
├── .github/workflows/        # ci.yml (PR checks), ai-review.yml, release.yml (release-please)
└── .husky/                   # git hooks
```

## Commands

Run from the repository root (Node 24, pnpm 11):

| Command                             | Purpose                                                                                             |
| ----------------------------------- | --------------------------------------------------------------------------------------------------- |
| `pnpm install`                      | Install dependencies                                                                                |
| `pnpm start`                        | Dev server (http://localhost:4200)                                                                  |
| `pnpm build`                        | Production build + prerender + 404 pages, sitemap and robots.txt → `frontend/dist/frontend/browser` |
| `pnpm test`                         | Unit tests (Vitest, single run)                                                                     |
| `pnpm lint`                         | ESLint (angular-eslint)                                                                             |
| `pnpm typecheck`                    | TypeScript check of app and specs                                                                   |
| `pnpm format` / `pnpm format:check` | Prettier                                                                                            |

Angular CLI: `pnpm --filter frontend ng <command>` (e.g. `ng generate component`).

**Before opening a PR**, all of these must pass: `pnpm format:check && pnpm lint && pnpm typecheck && pnpm test && pnpm build`.

## Working in small increments (D-034)

Any work that takes more than one step or one PR follows the skill in [`.agents/skills/incremental-handoff/SKILL.md`](.agents/skills/incremental-handoff/SKILL.md). Read it before starting. In short:

- Split the work into small PRs with one purpose each, and each PR into small verified commits, pushed as you go.
- The handoff lives on GitHub, never in the repository: a `plan` issue when the work needs two or more PRs, and a `<!-- handoff -->` comment on the draft PR, edited in place.
- **Before starting any work, check for open handoffs**: `gh issue list --label plan --state open` and `gh pr list --state open --draft`. Closed issues and PRs are history; do not read them unless asked.
- PRs stay in draft while work is in progress (the AI review skips drafts) and are marked ready for review once complete.

## Git workflow (D-027, D-030)

### Branches

| Branch                              | Created from | PR into   | Merge method |
| ----------------------------------- | ------------ | --------- | ------------ |
| `feature/<kebab-name>`              | `develop`    | `develop` | Squash       |
| `fix/<kebab-name>`                  | `develop`    | `develop` | Squash       |
| `refactor/<kebab-name>`             | `develop`    | `develop` | Squash       |
| `docs/<kebab-name>`                 | `develop`    | `develop` | Squash       |
| `hotfix/<kebab-name>`               | `main`       | `main`    | Merge commit |
| `develop` (release promotion)       | —            | `main`    | Merge commit |
| `main` (back-merge after a release) | —            | `develop` | Merge commit |

- `develop` is the repository's default branch. `main` and `develop` are protected by rulesets: PR required, CI checks must pass, allowed merge methods enforced.
- Names: lowercase kebab-case after the prefix (`feature/contact-form`). Validated by the pre-push hook.
- Delete work branches after merging; never reuse a squash-merged branch.
- **Never squash** anything that goes into `main` or back into `develop`: it breaks the shared history.

### Commits and PR titles

[Conventional Commits](https://www.conventionalcommits.org/): `type(scope): description`, imperative mood, lowercase, no trailing period.

- Types: `feat`, `fix`, `refactor`, `docs`, `test`, `style`, `perf`, `build`, `ci`, `chore`, `revert`.
- Branch ↔ type: `feature/` → `feat`, `fix/` and `hotfix/` → `fix`, `refactor/` → `refactor`, `docs/` → `docs`. Tooling changes (`ci`, `build`, `chore`, `test`) go on a `feature/` branch with the matching type.
- Breaking changes: `feat!: …` or a `BREAKING CHANGE:` footer.
- Common scopes: `i18n`, `ui`, `projects`, `seo`, `ci`, `deps`, `frontend`, `backend`.
- **The PR title must also be a Conventional Commit**: it becomes the squashed commit message and feeds the CHANGELOG. CI checks it.

### AI review (D-033)

- Every PR is reviewed by Claude, posting as `gabrielantico-reviewer[bot]` (`.github/workflows/ai-review.yml`). It runs when the PR is opened, reopened or marked ready for review.
- To request a new review after pushing changes, add the `ai-review` label.
- The review is advisory (not a required check), but its comments are conversations that must be resolved before merging. **Reply to each one before resolving it**: `Fixed in <sha>`, or why the code stays as is.
- Review your own diff locally before opening the PR, so fewer findings land on it.

### Releases

1. PR `develop` → `main` (merge commit).
2. release-please opens a `chore(main): release X.Y.Z` PR. Review it and merge it.
3. That creates the `vX.Y.Z` tag and GitHub Release, and an Action opens a back-merge PR `main` → `develop`. Merge it with a merge commit.

### Hooks (D-028)

- `pre-commit`: Prettier + ESLint `--fix` on staged files (lint-staged).
- `commit-msg`: commitlint.
- `pre-push`: branch-name validation, blocks updates to `main`/`develop`, then `lint`, `typecheck` and `test`.

## Frontend conventions

### Angular (D-005)

- Standalone components only, `ChangeDetectionStrategy.OnPush`, zoneless: state in **signals** (`signal`, `computed`, `toSignal`), no reliance on zone.js.
- Built-in control flow (`@if`, `@for`, `@switch`), never `*ngIf`/`*ngFor`.
- `inject()` instead of constructor injection. In async guards/resolvers, call every `inject()` **before the first `await`**.
- File naming follows the 2025 style guide: `home.ts`, `language-switcher.ts`, class `Home` (no `.component` suffix).
- Lazy-load feature pages with `loadComponent`.
- Selector prefix: `app-`.

### Rendering and routing (D-006, D-009)

- Every public route lives under `/:lang/` and must be **prerenderable**. When adding a parameterized route, add it to `app.routes.server.ts` with `getPrerenderParams` (one entry per locale and per slug).
- No server runtime: never depend on a Node server, request objects or server-only APIs at runtime (D-004).
- Guard browser-only APIs (`localStorage`, `window`, `navigator`) with `isPlatformBrowser` or `afterNextRender`; they do not exist while prerendering.
- The site base URL comes from `SITE_CONFIG` (`core/config/site-config.ts`); never hardcode a domain (D-013).

### SEO (D-035)

- Every page sets its SEO tags. Static pages add `data: { seo: { titleKey, descriptionKey } satisfies RouteSeo }` to their route, with `<feature>.meta.title` and `<feature>.meta.description` keys in both translation files. Pages with dynamic content call `SeoService.apply()`.
- Never write `<title>`, meta or `<link rel="canonical">` tags by hand: `SeoService` owns them.
- Canonical and `hreflang` URLs end with a slash (`/en/projects/`); `buildMetaTags()` takes care of it.
- Pages that must stay out of search results (the 404 page) set `noindex: true` in their `RouteSeo`: no canonical, `hreflang` or `og:url` (D-041). The sitemap is generated from the canonical links of the prerendered pages, so it leaves them out on its own; never edit `sitemap.xml` or `robots.txt` by hand (D-042).
- Every page has a link-preview image: the site default (`SITE_CONFIG.image`, `public/og-image.png`) or its own `PageMeta.image` (a project's cover). Its source is `docs/design/og-image.html`; render the PNG again after changing it (D-042).

### i18n (D-008, D-009)

- No hardcoded user-visible text in templates or components: use Transloco keys (`{{ 'home.title' | transloco }}`).
- Every key must exist in **both** `frontend/src/i18n/en.json` and `es.json`. Group keys by feature (`home.*`, `projects.*`).
- Locales are defined once in `core/i18n/locales.ts`. The initial-locale logic is duplicated on purpose in the inline script of `src/index.html`: change both together.
- Only the language switcher saves the locale preference (`localStorage['preferred-locale']`).
- Translatable data fields use `LocalizedText` (`{ en, es }`) (D-010).

### Data (D-003, D-011)

- Components never read data sources directly: always through `ProjectsRepository`, the `PROFILE` token for the owner's profile (D-044), the `STACK` token for their technical skills (D-047) or the `BACKGROUND` token for their timeline (D-048).
- Profile elements (availability, CV, contact links) render only when `profile.json` has them; never add placeholder data (D-044).
- The static JSON must keep exactly the shape the future API will return. Changes to the `Project` model update the JSON, the types, `projects-data.spec.ts` and (phase 3) the API and Flyway migration together.
- Every image has alt text in both locales and its intrinsic `width`/`height`. Project covers are 16:10 (D-038).
- Pages load their data with a route resolver, so it is in the prerendered HTML, and receive it as a component input (D-038).
- Markdown fields (a project's `sections`) are rendered with `renderMarkdown()`, bound with `[innerHTML]` and styled with the `markdown` utility. Their headings start at level 3: the page title is the `h1` and each section title an `h2` (D-039, D-050).

### Styling (D-007)

- Tailwind CSS v4 utilities in templates. Colors only through the semantic token utilities defined in `src/styles.css` (`bg-surface`, `text-fg-muted`, `text-accent`…): the default palette is disabled and raw HEX values are not allowed (D-036). Never use `dark:` variants: tokens switch with the theme. The `light:` variant only shows or hides theme-specific content (icons), never colors.
- New or changed color tokens must keep `design-tokens.spec.ts` passing (WCAG AA in both themes). Decorative tokens (`border`, `accent-decorative`, `accent-secondary`) are never used for text or control outlines.
- The theme lives in `core/theme/`. The inline theme script in `src/index.html` duplicates `resolveTheme()` on purpose: change both together. Only the theme toggle saves the preference (`localStorage['preferred-theme']`).
- Design reference: `docs/design/visual-identity.md` (colors, tokens, themes) and `docs/design/content-and-navigation.md` (site structure, sections, layout and proposed copy, with `wireframe.png`). The latter is adapted to these conventions by D-043 and its opening note: routes stay under `/:lang/`, anchors and URL segments in English, every text in the translation files.
- Motion (D-053): no animation library. Use the `ease-out-soft` easing and the `--motion-base` / `--motion-slow` durations; whole-page changes go through `ViewTransitions.run()`. Titles, texts and cards of a new section get `appReveal` (D-054), never in the first screen. A new page gets `canActivate: [animatePageChange(loadPage)]` (D-055), never `withViewTransitions()`. Everything must work, and all content must be visible, without animation: no JavaScript, no browser support or `prefers-reduced-motion`.
- Typography: Manrope (self-hosted, `font-sans`). Page width and side padding: the `page-container` utility, never ad-hoc `max-w-*` + `px-*` (D-037).
- A new page or landing-page section adds its entry to `NAV_ITEMS` (`core/layout/nav-items.ts`) in the same PR, with a translated label (a section uses `fragment`, D-043), except the contact section, which the navbar reaches through its call to action (D-049). Never link to something that does not exist yet.
- Avoid component stylesheets unless Tailwind cannot express it. Use `NgOptimizedImage` for images.

### Accessibility and quality (D-016)

- Semantic HTML, labelled controls, keyboard support, sufficient contrast. ESLint's template accessibility rules are enabled; do not disable them.
- Target Lighthouse ≥ 95 in every category.

### Tests

- Vitest via `ng test`. Spec files next to the code (`*.spec.ts`).
- Test logic (pure functions, services, guards) and key rendering behavior. Provide `provideRouter` and `provideTransloco` in component tests as needed.

## Deployment (D-012, D-014)

- Cloudflare Pages builds from Git: `main` → production (`gabrielantico.pages.dev`), other branches → preview URLs.
- Build command `pnpm build`, output directory `frontend/dist/frontend/browser`.
- Keep `deployUrl: "/"` in `angular.json`: Cloudflare turns preload links into headers that ignore `<base href>`, so assets need root paths (D-051).
- GitHub Actions only runs PR checks (`ci.yml`), the AI review (`ai-review.yml`) and releases (`release.yml`); it does not deploy.
