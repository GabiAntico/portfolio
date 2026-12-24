# Decision Log — Portfolio

Living record of the product, design, architecture and technology decisions for this project.
It is the source for writing `AGENTS.md` and defining the development workflow.

**How to use this file**

- Each decision has an ID (`D-XXX`), a status and a date.
- Statuses: `Accepted` · `Proposed` (recommended, awaiting confirmation) · `Under discussion` · `Under review` (previously accepted, being reconsidered) · `Pending` (not decided yet) · `Superseded by D-XXX`.
- Decisions are never deleted: if one changes, mark it `Superseded` and add a new one, or record the change inside the entry with its date.
- At the end there is a **Pending** section and an **Input for AGENTS.md** section.

---

## Summary

| ID    | Decision                                                                                                                                            | Status             | Date       |
| ----- | --------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ | ---------- |
| D-001 | Goal: public portfolio to showcase projects to companies                                                                                            | Accepted           | 2026-11-29 |
| D-002 | Two-stage evolution: static site → backend + admin panel                                                                                            | Accepted           | 2026-11-29 |
| D-003 | Decouple data access behind a `ProjectsRepository`                                                                                                  | Accepted           | 2026-11-29 |
| D-004 | The public site is always static, even once a backend exists                                                                                        | Accepted           | 2026-11-29 |
| D-005 | Frontend: modern Angular (standalone, signals, zoneless)                                                                                            | Accepted           | 2026-11-29 |
| D-006 | Rendering: SSG / prerender with `@angular/ssr`                                                                                                      | Accepted           | 2026-11-29 |
| D-007 | Styling: Tailwind CSS v4 + CSS-variable design tokens                                                                                               | Accepted           | 2026-12-03 |
| D-008 | Languages: English and Spanish                                                                                                                      | Accepted           | 2026-12-03 |
| D-009 | i18n: Transloco, locale in the URL, initial locale = saved preference → browser → `en`                                                              | Accepted           | 2026-12-04 |
| D-010 | Bilingual content in the data model (`LocalizedText`)                                                                                               | Accepted           | 2026-12-05 |
| D-011 | `Project` data model from day one                                                                                                                   | Accepted           | 2026-11-29 |
| D-012 | Frontend hosting: Cloudflare Pages                                                                                                                  | Accepted           | 2026-12-04 |
| D-013 | Domain: `gabrielantico.pages.dev` first, `gabrielantico.dev` later                                                                                  | Accepted           | 2026-12-04 |
| D-014 | CI with GitHub Actions (PR checks); deploy via Cloudflare                                                                                           | Accepted           | 2026-12-03 |
| D-015 | Monorepo: `frontend/` + `backend/`                                                                                                                  | Accepted           | 2026-11-29 |
| D-016 | Testing and quality: Vitest, Playwright, ESLint, Prettier                                                                                           | Accepted           | 2026-11-29 |
| D-017 | Contact form via Web3Forms/Formspree; Cloudflare Web Analytics                                                                                      | Proposed           | 2026-11-29 |
| D-018 | Backend: Java 25 LTS + Spring Boot 4.x                                                                                                              | Accepted (phase 3) | 2026-11-29 |
| D-019 | Database: PostgreSQL (Neon) + Flyway                                                                                                                | Proposed (phase 3) | 2026-11-29 |
| D-020 | Backend hosting: Google Cloud Run with GraalVM native image                                                                                         | Proposed (phase 3) | 2026-11-29 |
| D-021 | Image storage: Cloudflare R2                                                                                                                        | Proposed (phase 4) | 2026-11-29 |
| D-022 | Admin auth: GitHub OAuth2 with a single-user allowlist                                                                                              | Proposed (phase 4) | 2026-11-29 |
| D-023 | Admin panel as a lazy `/admin` route inside the Angular app                                                                                         | Proposed (phase 4) | 2026-11-29 |
| D-024 | Roadmap in 5 phases (0–4)                                                                                                                           | Accepted           | 2026-12-03 |
| D-025 | Public GitHub repository                                                                                                                            | Accepted           | 2026-12-03 |
| D-026 | Package manager: pnpm (workspace at the monorepo root)                                                                                              | Accepted           | 2026-12-03 |
| D-027 | Git flow: `feature/` `fix/` `refactor/` `docs/` → `develop` (squash); `develop` and `hotfix/` → `main` (merge commit); releases with release-please | Accepted           | 2026-12-04 |
| D-028 | Local git hooks (pre-commit, commit-msg, pre-push) with Husky + lint-staged                                                                         | Accepted           | 2026-12-03 |
| D-029 | The repo lives on the owner's personal GitHub account                                                                                               | Accepted           | 2026-12-04 |
| D-030 | Commit messages: Conventional Commits, enforced with commitlint                                                                                     | Accepted           | 2026-12-04 |
| D-031 | Project language: English for everything (code, comments, commits, PRs, docs)                                                                       | Accepted           | 2026-12-04 |
| D-032 | Repository: `GabiAntico/portfolio`; Cloudflare Pages project: `gabrielantico`                                                                       | Accepted           | 2026-12-04 |
| D-033 | AI review of every PR: Claude, posting as the `gabrielantico-reviewer` GitHub App                                                                   | Accepted           | 2026-12-05 |
| D-034 | Small PRs in verified increments, with a handoff on GitHub (`incremental-handoff` skill)                                                            | Accepted           | 2026-12-05 |
| D-035 | SEO: per-page meta tags, canonical and `hreflang` from route data; trailing-slash URLs                                                              | Accepted           | 2026-12-05 |
| D-036 | Design tokens ("Caramel and Rust") as Tailwind theme variables; dark/light theme without a flash                                                    | Accepted           | 2026-12-05 |
| D-037 | Typography (self-hosted Manrope), page width and app shell (skip link, header, navigation, footer)                                                  | Accepted           | 2026-12-05 |
| D-038 | Projects page: route resolver, cards and a technology filter kept in a signal                                                                       | Accepted           | 2026-12-05 |
| D-039 | Project detail page: resolver, prerender per slug, Markdown with `marked`, card links                                                               | Accepted           | 2026-12-05 |
| D-040 | Home page: hero with one call to action and up to three featured projects                                                                           | Accepted           | 2026-12-06 |
| D-041 | Localized 404 page published as `/<lang>/404.html` and `/404.html`; noindex pages                                                                   | Accepted           | 2026-12-06 |
| D-042 | Link-preview images on every page; `sitemap.xml` and `robots.txt` generated from the prerendered pages                                              | Accepted           | 2026-12-06 |
| D-043 | Site structure from the content spec: one landing page with seven sections plus case studies; both locales kept                                     | Accepted           | 2026-12-06 |
| D-044 | Landing hero from the content spec; the owner's profile data in `profile.json`, shown only when present                                             | Accepted           | 2026-12-06 |
| D-045 | Landing projects section replaces the projects page; the navbar marks the section in view                                                           | Accepted           | 2026-12-06 |
| D-046 | "How I work" section: five-stage flow as tabs from `lg`, a full list below it; principles and AI note                                               | Accepted           | 2026-12-06 |
| D-047 | Stack section from `stack.json`; technologies used by published projects link to them                                                               | Accepted           | 2026-12-06 |
| D-048 | Background timeline from `background.json`; typographic "about me" section until real photos exist                                                  | Accepted           | 2026-12-06 |
| D-049 | Contact section with the profile's actions; "Contact" call to action in the navbar; hero falls back to it without a CV                              | Accepted           | 2026-12-06 |
| D-050 | Case-study template: category and stage, key facts, numbered Markdown sections, previous and next project                                           | Accepted           | 2026-12-06 |
| D-051 | Phase 1 Lighthouse audit; scripts load from root paths (`deployUrl: "/"`) so Cloudflare's preload hints resolve                                     | Accepted           | 2026-12-06 |
| D-052 | Site icon: a dark "G." on caramel, as SVG with ICO and home-screen fallbacks                                                                        | Accepted           | 2026-12-22 |
| D-053 | Motion without libraries; animated theme and language switches with View Transitions                                                                | Accepted           | 2026-12-22 |
| D-054 | Content that appears on scroll and the hero's entrance                                                                                              | Accepted           | 2026-12-22 |
| D-055 | Animated page changes, navigation underline, covers and stages                                                                                      | Accepted           | 2026-12-22 |

---

## Product

### D-001 — Project goal

- **Status:** Accepted · 2026-11-29
- **Decision:** build a portfolio website to showcase the owner's projects to companies and recruiters.
- **Consequences:** priorities are first impression, load speed, SEO, good link previews when shared (LinkedIn), and a clean repository, since the code itself is part of the portfolio.

### D-024 — Roadmap

- **Status:** Accepted · 2026-12-03

| Phase         | Deliverable                                                                                                |
| ------------- | ---------------------------------------------------------------------------------------------------------- |
| 0. Setup      | Repo, `ng new`, lint, Tailwind, base i18n, CI and a "hello world" deployed on Cloudflare                   |
| 1. Static MVP | Layout, pages, JSON data, prerender, SEO/Open Graph, responsive, dark mode, accessibility, Lighthouse ≥ 95 |
| 2. Polish     | Full EN/ES translations, contact form, analytics, animations, e2e tests                                    |
| 3. Backend    | Projects API with Spring Boot + Postgres, OpenAPI, Testcontainers, Docker and deployment                   |
| 4. Admin      | Login, CRUD, image upload and a "Publish" button that rebuilds the site                                    |

**Planned pages** (all under `/:lang/`): Home · Projects (filter by technology) · Project detail `/:lang/projects/:slug` · About / CV (downloadable PDF) · Contact · 404 · `/admin` (phase 4).

---

## Architecture

### D-002 — Two-stage evolution

- **Status:** Accepted · 2026-11-29
- **Decision:** start with a 100% static Angular site with the projects stored in the repo. Later, add a Java backend with a database and an admin panel only the owner can access.
- **Reason:** zero cost, fast to ship and no infrastructure to maintain at the start.

### D-003 — Data-source abstraction

- **Status:** Accepted · 2026-11-29
- **Decision:** components depend on a `ProjectsRepository` contract (abstract class or `InjectionToken`) and never access the data source directly.
  - Phase 1: implementation that reads `projects.json`.
  - Phase 3+: implementation that reads the API (at build time or at runtime).
- **Rule:** the static JSON has **exactly the same shape** as the API response. Migrating means swapping the provider or the URL, not the components.

### D-004 — The public site is always static

- **Status:** Accepted · 2026-11-29
- **Decision:** even with a backend, the public site keeps being served as prerendered HTML from a CDN. Publishing from the admin makes the backend trigger a rebuild (GitHub Actions `repository_dispatch` or a deploy hook). The build reads the API and regenerates the site.
- **Reason:** free-tier Java backends scale to zero and are slow to start. This way visitors never wait for a cold start, the site never goes down when the backend sleeps, and SEO is optimal.
- **Consequences:** a content change takes as long as a build (~1–3 min) to go live. Acceptable for a portfolio.

```
Phase 1:
  GitHub repo ──push──▶ CI (lint·test·build) + Cloudflare build (prerender) ──deploy──▶ Cloudflare CDN ◀── visitors

Phases 3–4:
  Owner ──▶ /admin ──▶ Spring Boot API ──┬──▶ PostgreSQL
                          │              └──▶ Cloudflare R2 (images)
                          └── "Publish" ──▶ rebuild ──▶ Cloudflare CDN ◀── visitors
```

### D-015 — Monorepo

- **Status:** Accepted · 2026-11-29
- **Decision:** a single repository with this structure:

```
portfolio/
├── frontend/              # Angular
│   └── src/app/
│       ├── core/          # ProjectsRepository, SEO, i18n, layout
│       ├── features/      # home, projects, project-detail, about, contact, (admin)
│       ├── shared/        # reusable UI components
│       └── data/          # projects.json (phase 1)
├── backend/               # Spring Boot (phase 3)
├── docs/                  # DECISIONS.md, etc.
└── .github/workflows/     # CI
```

---

## Frontend

### D-005 — Modern Angular

- **Status:** Accepted · 2026-11-29
- **Decision:** use the latest stable Angular at `ng new` time, with standalone components, signals, the built-in control flow (`@if`, `@for`) and zoneless change detection.
- **Phase 0 (2026-12-04):** scaffolded with Angular CLI **22.3.0** (`--ssr --zoneless --style tailwind --routing`), 2025 file-naming style guide (`home.ts`, class `Home`), Vitest as test runner, TypeScript 6.
- **Reason:** the code is also shown to companies, so it must reflect current Angular.

### D-006 — SSG / prerender

- **Status:** Accepted · 2026-11-29
- **Decision:** prerender every public route at build time with `@angular/ssr` and static output. Parameterized routes such as `/:lang/projects/:slug` are enumerated from the data.
- **Reason:** SEO and Open Graph previews (LinkedIn and similar bots do not run JS). Hosting is static and free.
- **Consequences:** no Node server in production. `/admin` is excluded from prerendering and rendered client-side only.
- **Phase 0 (2026-12-04):** `outputMode: "static"` in `angular.json`; the generated Express `server.ts` was removed. `app.routes.server.ts` prerenders `/` and `/:lang` (params from `LOCALES`); unknown routes fall back to client rendering (`index.csr.html`).

### D-007 — Tailwind CSS

- **Status:** Accepted · 2026-12-03
- **Decision:** Tailwind CSS v4. Theme colors, typography and spacing are defined as CSS variables, with light and dark mode support.
- **Colors:** semantic tokens and the theme policy are defined in D-036.
- **Rejected alternatives:** custom SCSS, Angular Material.
- **Images:** `NgOptimizedImage` and WebP/AVIF formats.

### D-008 — Languages: English and Spanish

- **Status:** Accepted · 2026-12-03
- **Decision:** the site is available in English and Spanish from phase 0. Both the UI and the project content are translated.

### D-009 — i18n implementation

- **Status:** Accepted · 2026-12-04
- **Decision:**
  - **Library:** Transloco (runtime translation, one single build).
  - **Locale in the URL:** every public route is prefixed with the locale: `/en/...` and `/es/...`. Each locale is prerendered separately. Every page sets `<html lang>`, `hreflang` alternates and a canonical URL.
  - **Switching locale** is a router navigation to the same route under the other prefix: **no page reload**.
- **Initial locale** when visiting `/`, by priority:
  1. The locale the user picked on a previous visit (localStorage).
  2. The browser language (`navigator.languages`), if it is `es-*` or `en-*`.
  3. English (`en`) as fallback.
- **Behavior:**
  - Only the language switcher saves the preference. Arriving through a link to a specific locale does not change it.
  - The redirect from `/` happens in a minimal inline script that runs before Angular boots, to avoid a flash of the wrong locale.
- **Implementation (phase 0, 2026-12-04):**
  - `core/i18n/locales.ts`: `LOCALES`, `DEFAULT_LOCALE`, `LOCALE_STORAGE_KEY` (`preferred-locale`) and `resolvePreferredLocale()`. The inline script in `src/index.html` duplicates that logic on purpose (it must run before any bundle loads); both must change together.
  - Translations are bundled with dynamic `import()` of `src/i18n/{en,es}.json` instead of fetched over HTTP, so the same loader works in the browser and while prerendering.
  - `localeGuard` (`canMatch` on `:lang`) rejects unsupported locales, loads the translations before rendering, sets the active locale and `<html lang>`.
  - `/` renders `LocaleRedirect`: a fallback redirect if the inline script did not run, and plain links to `/en` and `/es` for crawlers and no-JS visitors.
- **Rejected alternatives:**
  - `@angular/localize`: one build per locale and a **full page reload** when switching locale. Its runtime performance edge is negligible on a prerendered site.
  - Locale stored only in the browser (no URL): only the default locale gets indexed, Open Graph previews always show the default locale, links can't target a locale, and the first load flashes the wrong language.

**Discussion record (2026-12-03)**

The owner initially objected to locale-in-URL because of page reloads. The reload is caused by `@angular/localize`, not by the URL: with Transloco, changing the URL prefix is a client-side navigation.

|                          | Transloco (runtime)                                                              | `@angular/localize` (compile time, official)                                |
| ------------------------ | -------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| Switching locale         | Instant, no reload                                                               | Full reload (each locale is a separate app)                                 |
| Builds                   | One                                                                              | One per locale (build time doubles)                                         |
| Performance              | Minimal cost: loads a translations JSON (can be inlined in the prerendered HTML) | Optimal: translations compiled into templates                               |
| Format                   | JSON with keys (`home.title`)                                                    | `i18n` markers in templates; extracted with `ng extract-i18n` to XLIFF/JSON |
| Dependency               | Third-party (jsverse), widely used and maintained                                | Official Angular                                                            |
| Dynamic content (API/DB) | Fits well                                                                        | Only templates; dynamic content handled separately anyway                   |
| Development              | `ng serve` shows every locale                                                    | `ng serve` serves one locale at a time                                      |
| Type safety              | String keys; validated with `transloco-keys-manager`                             | Missing translations caught at build time                                   |

|                                | Locale in the URL                             | Locale only in the browser                                 |
| ------------------------------ | --------------------------------------------- | ---------------------------------------------------------- |
| Reload on switch               | No (router navigation)                        | No                                                         |
| SEO                            | Both locales indexed; correct `hreflang`      | Only the default locale indexed                            |
| Open Graph preview             | In the link's locale                          | Always the default locale                                  |
| Share a link in a given locale | Yes                                           | No                                                         |
| First load                     | Correct: HTML already in the requested locale | Flash: prerendered default locale, swapped after hydration |
| Complexity                     | `:lang` route prefix and a redirect on `/`    | Lower                                                      |

### D-035 — SEO tags and URL policy

- **Status:** Accepted · 2026-12-05
- **Decision:** every page sets its title, meta description, canonical URL, `hreflang` alternates and Open Graph tags at render time, so they are in the prerendered HTML that crawlers and link previews read.
- **How it works** (`frontend/src/app/core/seo/`):
  - Static pages declare translation keys on their route: `data: { seo: { titleKey, descriptionKey } }`. After every `NavigationEnd`, `provideRouteSeo()` translates the deepest route's keys in the active locale and `SeoService` writes the tags. Running on navigation also covers language switches, which reuse the page component.
  - Pages with dynamic content (project detail) call `SeoService.apply()` with already-translated text.
  - `buildMetaTags()` is a pure function, unit-tested apart from the DOM.
  - Routes without `data.seo` keep the tags of the previous page. The language selector at `/` uses the home page's keys in the default locale and is its own canonical page (the `x-default` alternate), so the site's bare address has a full link preview (D-042).
- **Site URL:** `SITE_CONFIG` (`core/config/site-config.ts`) is the only place that holds the domain (D-013). Canonical URLs always point to production, also on preview builds; Cloudflare already sends `x-robots-tag: noindex` on previews (checked 2026-12-05).
- **Trailing slash:** canonical, `og:url` and `hreflang` URLs end with `/` (`/en/projects/`). Cloudflare Pages serves each prerendered page as `<path>/index.html` and answers `/en` with a 308 redirect to `/en/`, so the slash form is the one that returns 200. Internal router links may omit it.
- **Alternates:** one `hreflang` per locale plus `x-default` pointing to `/`, the language selector.
- **Open Graph locales:** `en_US` and `es_AR`.
- **Page titles** are full strings in the translation files (`home.meta.title`), with no template, so each page can phrase its title freely.
- **Link previews, `sitemap.xml` and `robots.txt`:** see D-042.

### D-036 — Design tokens and color theme

- **Status:** Accepted · 2026-12-05
- **Decision:** the "Caramel and Rust" identity ([`docs/design/visual-identity.md`](design/visual-identity.md)) is implemented as semantic color tokens in `frontend/src/styles.css`, with a dark and a light theme.
- **Tokens:**
  - Defined as Tailwind v4 theme variables (`@theme`), so each token is also a utility (`bg-surface`, `text-fg-muted`, `border-border-strong`).
  - Tailwind's default palette is disabled (`--color-*: initial`): components can only use the tokens, never raw colors or HEX values.
  - `text-primary` and `text-secondary` from the identity document are named `fg` and `fg-muted`, which read better as utilities (`text-fg`).
- **Theme policy:**
  - Order: the visitor's explicit choice (`localStorage['preferred-theme']`) → the system preference (`prefers-color-scheme`) → dark.
  - Dark values are the CSS default and light values override them on `:root[data-theme='light']`, so a visitor without JavaScript gets the preferred theme.
  - An inline script in `index.html` sets `data-theme` before the stylesheet loads, so there is no flash of the wrong theme. Its logic duplicates `resolveTheme()` in `core/theme/themes.ts` on purpose: change both together.
  - `ThemeService` exposes the theme as a signal, saves explicit choices and follows system changes until the visitor makes one. Only the toggle saves a preference.
  - Prerendered HTML is always built with the dark theme. Markup that differs per theme (the toggle icons) is rendered for both themes and switched with the `light:` CSS variant, so it is right from the first paint and hydration never changes the DOM structure. Bound text such as labels updates when the app hydrates.
- **Contrast:** `design-tokens.spec.ts` reads `styles.css` and checks WCAG 2 AA for every real pair in both themes (text 4.5:1, control outlines and focus 3:1), so a token change that breaks contrast fails CI. Results are in the identity document.
- **Rejected alternatives:** Tailwind's `dark:` variant on every element (doubles every color class and lets raw colors in); a theme stored in a cookie (needs a server, D-004); light as the fallback (the identity prefers dark).
- **Typography and layout:** see D-037.

### D-037 — Typography, layout and app shell

- **Status:** Accepted · 2026-12-05
- **Typeface:** Manrope (variable, weights 200–800, SIL Open Font License), one family for the whole site. It is one of the two the identity document proposes. Manrope is more distinctive and editorial; Inter is the usual choice in developer portfolios. It is self-hosted with `@fontsource-variable/manrope` and imported in `styles.css`: no request to a font CDN, no third-party cookies, and the font is cached with the site. `unicode-range` makes browsers download only the subsets a page uses (Latin covers English and Spanish). `font-display: swap`. Changing the typeface means changing one import and the `--font-sans` token.
- **Scale:** Tailwind's defaults match the identity document: a 4 px spacing scale, `rounded-lg` (8 px) and `rounded-xl` (12 px). Page content is at most 1152 px wide (`--container-6xl`), within the 1120–1200 px range.
- **`page-container` utility** (`styles.css`): the shared width and side padding (16 px, 24 px from `sm`). The header, the footer and every page use it, so they stay aligned.
- **App shell** (`app.ts`, `core/layout/`):
  - Skip link, header, `<main id="main">`, footer; the footer stays at the bottom of short pages.
  - The skip link moves focus to `main` in code: with `<base href="/">` a plain `#main` link resolves to `/#main` and leaves the page.
  - Header: brand (the owner's name with an accent dot, linked to the locale home), primary navigation, language switcher and theme toggle. Since D-043 the brand is the `GA.` mark and the header is sticky.
  - Navigation: entries come from `NAV_ITEMS`. Each page adds its entry in the PR that creates it, so the navigation never links to a missing page; while the list is empty it is not rendered. The current page is marked with `aria-current="page"` and an underline, not only with color.
  - No menu button on small screens: with a few entries the navigation wraps to its own row, needs no JavaScript and keeps every link visible. To be revisited if the entries no longer fit. **Superseded by D-043 (2026-12-06):** the navbar gets five section links and a contact call to action, so small screens use an accessible drop-down menu, as the content spec asks.
  - Footer: copyright with the build year, and a link to the site's public repository (`SITE_CONFIG.repositoryUrl`), since the code is part of the portfolio.
  - Buttons show the pointer cursor: Tailwind v4 Preflight resets them to the default arrow, and `styles.css` restores `cursor: pointer` for enabled buttons in the base layer.
- **Rejected alternatives:** Google Fonts (third-party requests, privacy and an extra connection); a hamburger menu (more JavaScript and focus management for three or four links; **reconsidered in D-043**, which adopts a drop-down menu on small screens).

### D-038 — Projects page and technology filter

- **Status:** Accepted · 2026-12-05
- **Decision:** `/:lang/projects` lists every published project as a card (cover, years, title, summary, technologies), prerendered in both locales, with a filter by technology.
- **Superseded by D-045 (2026-12-06):** the page and its filter were removed; the landing page's projects section lists the projects. The card (`ProjectCard`), the 16:10 covers and the resolver pattern still apply.
- **Data loading:** a route resolver (`projectsResolver`) reads `ProjectsRepository.list()` before the page renders. The projects are in the prerendered HTML, and the page receives them as an input (`withComponentInputBinding`). Pages never call the repository from the component.
- **Filter:**
  - Options are the technologies of the published projects, most used first, then alphabetically; names are compared case-insensitively.
  - Toggle buttons with `aria-pressed` inside a labelled group: "All" plus one per technology, and selecting the active one again clears the filter. A polite live region announces "Showing X of Y".
  - The state lives in a signal, not in the URL. The prerendered HTML lists every project; reading a query parameter on the client would change the list while it hydrates. If shareable filtered URLs are needed, sync the parameter after hydration.
- **Cards:** the first cover loads eagerly (`priority`), the rest lazily. Covers are 16:10 so cards line up; `projects-data.spec.ts` enforces it. Cards link to the project detail page (D-039).
- **Empty state:** while there are no published projects the page shows a message and no filter.

### D-039 — Project detail page and Markdown

- **Status:** Accepted · 2026-12-05
- **Decision:** `/:lang/projects/:slug` shows one project: years, title, summary, links, cover, description, role, technologies and gallery. It is prerendered once per locale and published project (`projectPrerenderParams` in `app.routes.server.ts` reads `ProjectsRepository`), so adding a project to the JSON adds its pages with no route changes.
- **Data loading:** `projectResolver` finds the project by slug. An unknown slug redirects to the projects list (replacing the history entry) until the localized 404 page exists (phase 1 PR 10); then it will show that page instead.
- **SEO:** the content comes from data, so the page calls `SeoService.apply()` in an effect: the project's title plus the site name, and its summary as the description. The effect runs again when the language changes, since that reuses the component. The route has no `data.seo`, so the route-driven SEO leaves the tags alone. The cover is the page's link-preview image (D-042).
- **Markdown:** descriptions are rendered with [`marked`](https://marked.js.org/) (MIT, GitHub-flavored Markdown), synchronously, so the HTML is in the prerendered page. It only loads with the detail page chunk. The result is bound with `[innerHTML]`, so Angular's sanitizer still strips anything unsafe; the content is the owner's own. The `markdown` utility in `styles.css` styles it with the design tokens. Descriptions start their headings at level 2 (the project title is the page's `h1`); `projects-data.spec.ts` enforces it. **Updated by D-050 (2026-12-06):** the description became numbered sections, whose titles are the `h2`, so their Markdown starts at level 3.
- **Cards:** the title link covers the whole card (a stretched `::after`), so any part of it opens the project with a single link per card for screen readers; the card shows the focus outline.
- **Layout:** the description and a side column (role and technologies) sit side by side from `lg`, and stack below it. Links stay in the same tab. **Superseded by D-050 (2026-12-06).**
- **Rejected alternatives:** storing HTML instead of Markdown in the data (harder to write and review, and the API would return presentation); `@tailwindcss/typography` (another plugin whose default colors would all need remapping to the tokens); `ngx-markdown` (pulls in more than a single parse function).

### D-040 — Home page

- **Status:** Accepted · 2026-12-06
- **Hero:** following the visual identity: a short line with the role and main technologies, a two-part `h1` whose second line is in `accent`, a description in `fg-muted`, generous spacing and one primary call to action ("See projects"). The secondary call to action ("Contact me") comes with the contact page (phase 1 PR 9), so the hero never links to a missing page. The copy is a draft for the owner to review; it makes no claims about metrics or clients. **Superseded by D-044 (2026-12-06):** the hero follows the content specification.
- **Featured projects:** projects with `featured: true`, in display order, at most three (`FEATURED_LIMIT`), loaded by `featuredProjectsResolver` so they are prerendered. They reuse `ProjectCard` with `h3` titles under the section `h2`, plus a link to the full list. While no project is featured, the section is not rendered. **Superseded by D-045 (2026-12-06).**
- **Covers:** every card cover on the home page loads lazily: the hero text is the largest element in the first viewport, so no image needs `priority`.

### D-041 — Localized 404 page

- **Status:** Accepted · 2026-12-06
- **Hosting:** Cloudflare Pages serves the nearest `404.html` for a missing URL, walking up the folders to `/404.html`. A top-level `404.html` also turns off its single-page-app fallback (serving `/index.html` for every unknown path), which this site does not need: every page is prerendered.
- **Files:** the route `:lang/404` is prerendered per locale. `scripts/publish-404-pages.mjs` runs after `ng build`, moves each `<lang>/404/index.html` to `<lang>/404.html` and copies the default locale's one to `/404.html`. So `/es/anything` gets the Spanish page and `/fr/anything` the English one. The script imports `LOCALES` from `locales.ts` (Node strips the types) and fails the build if a page is missing.
- **Routing:** when the app boots on a missing URL it renders the same page, so hydration reuses the served HTML: `:lang/**` inside a locale, and a top-level `**` that activates the default locale (`defaultLocaleGuard`). Unknown project slugs show the page through `projectResolver` with `skipLocationChange`, keeping the URL the visitor typed. This replaces the temporary redirect to the projects list (D-039).
- **SEO:** the page is `noindex`. `RouteSeo` and `PageMeta` take `noindex`, which adds `<meta name="robots" content="noindex">` and leaves out the canonical, `hreflang` and `og:url`; `SeoService` removes them again on the next page.
- **Content:** a short message with links to the home page and the projects, with the primary and secondary button styles of the visual identity.

### D-042 — Link previews, sitemap and robots.txt

- **Status:** Accepted · 2026-12-06
- **Link previews:** every page sets `og:image` (absolute URL), `og:image:width`, `og:image:height` and `og:image:alt` in its locale, plus `twitter:card` = `summary_large_image`; X reads the Open Graph tags for the rest.
  - `PageMeta.image` takes a `ShareImage` (path, `LocalizedText` alt, size). Pages without one get the site's default, `SITE_CONFIG.image`. The project detail page passes its cover (D-039).
  - The default image is `public/og-image.png`, 1200 × 630 (the usual 1.91:1 link-preview size), with the name and the dark theme's colors. Its source is `docs/design/og-image.html`, rendered with headless Chrome (the command is in the file), so it uses the real typeface. It is a PNG because every link-preview service accepts it.
  - Some link-preview services may not show WebP images. Check how project covers render when the first project is published, and export a JPEG or PNG share image if needed.
- **`sitemap.xml` and `robots.txt`:** `scripts/generate-seo-files.mjs` runs after `ng build` and `publish-404-pages.mjs`. It reads every prerendered page and lists the canonical URL of each one that has it, so the sitemap follows the pages' own SEO tags: `noindex` pages (the 404 pages, D-041) have no canonical and stay out, and a new page or project is listed with no extra step. The origin comes from those canonical URLs (`SITE_CONFIG`), so the domain is still defined once.
  - The sitemap has only `<loc>`: the `hreflang` alternates are already in each page, and Google ignores `changefreq` and `priority`. No `lastmod` until there is a real modification date (phase 3).
  - `robots.txt` allows every crawler and points to the sitemap. The 404 pages are not disallowed: crawlers must fetch them to see `noindex`.
  - The parsing and the output live in `core/seo/sitemap.ts`, which has unit tests; the script only reads and writes files. Node strips its types, so it has no imports.
- **The site's address (`/`):** the language selector redirects visitors with JavaScript, but link previews and crawlers read its HTML. It gets the home page's title, description and image in the default locale (its route activates the default locale with `defaultLocaleGuard`), its own canonical URL `/` and the `hreflang` alternates, so it is also in the sitemap.
- **Rejected alternatives:** a hand-written sitemap (goes stale with every project); building the URL list from the routes and the projects in the script (repeats the routing and the `noindex` rules); a static `robots.txt` in `public/` (would hardcode the domain, D-013).

### D-043 — Site structure from the content specification

- **Status:** Accepted · 2026-12-06
- **Context:** the owner's specification of content, navigation and layout ([`docs/design/content-and-navigation.md`](design/content-and-navigation.md), with [`wireframe.png`](design/wireframe.png)) arrived after phase 1 PRs 1–7, 10 and 11. Its layout and copy are proposals the owner can adjust; these are the structural choices the owner confirmed.
- **One landing page with seven sections:** home, projects, how I work, stack, background, about me and contact, each with its own anchor, plus one case-study page per project (the current project detail page, D-039). About and contact become landing sections instead of pages (they were phase 1 PRs 8 and 9).
- **No projects list page:** `/:lang/projects` and its technology filter (D-038) are removed; with three or four projects the filter adds nothing. The landing's projects section shows them (two main ones in alternating editorial blocks, the rest in a grid), and the stack section can link technologies to projects. Case studies keep their URLs.
- **Both locales kept:** the bilingual setup (D-008, D-009) stays. The spec puts Spanish first and English in a second phase; since the setup already exists, the Spanish copy from the spec is translated to English and the owner reviews both before publishing.
- **URL segments and section anchors stay in English and shared by every locale:** `/es/projects/aulaquest`, `/en/projects/aulaquest` (not `/es/proyectos/…`); `#projects`, `#how-i-work`, `#stack`, `#background`, `#about`, `#contact`. One route per page, the locale is already in the URL, and a shared link works in both languages.
- **The spec adapts to the existing conventions:** its paths and content model were written without looking at the code. The document opens with a note that maps them onto the `/:lang/` routes, the translation files and the `Project` model; where they conflict, `AGENTS.md` wins.
- **Navbar:** mark, section links, theme toggle, language switcher and a "contact" call to action; sticky, with the active section marked. On small screens an accessible drop-down menu (this replaces the "no menu button" choice in D-037).
  - Implementation (phase 1 PR 14): the mark is `SITE_CONFIG.shortName` plus the accent dot, with the full name for screen readers. The header sticks to the top with a translucent background. `NAV_ITEMS` entries take a `path` inside the locale and an optional `fragment` for a landing-page section, and each section adds its entry when it exists; the "contact" call to action comes with the contact section. Below `lg` a menu button (`aria-expanded`, `aria-controls`) opens the list as a panel under the bar; it closes on navigation, on a link click and with Escape, which returns focus to the button. Without JavaScript the panel stays closed until the app hydrates.
  - Scrolling: `withInMemoryScrolling` makes new pages start at the top, back and forward restore the position, and `#section` links scroll. The marking of the active section and the offset for the sticky header: see D-045.
- **Footer:** name and role, location, year, the site's source code and "back to top" (to `#top`, the app root: the sticky header cannot be a scroll target). Social links come with the contact data. The language switcher stays in the header, since both locales are complete.
- **Content without data stays hidden:** sections and elements that depend on data the owner has not confirmed yet (CV, availability, contact links, photos, timeline entries) render only when the data exists, as the spec asks. Nothing is faked.
- **Pending decisions** (in the PRs that implement them): where the landing's content lives (a central content source, as the spec asks), the hero visual, and the case-study template's fields.

### D-044 — Landing hero and profile data

- **Status:** Accepted · 2026-12-06
- **Hero** (`features/home/hero.ts`), following the content spec (section 4.1) and the wireframe:
  - Text in 7 of 12 columns from `lg`: availability badge, greeting, role (small caps in `accent`), a two-part `h1` whose end is in `accent`, description, the "explore projects" primary call to action and "download CV" as the secondary one, then the location and the contact links.
  - A static visual in the other 5 columns: an ordered list of four steps (problem → design → build → solution), the last one filled with `accent`. Below `lg` it is hidden, as the spec allows ("simplified"): its message is already in the text. Animation and expandable steps are later work (spec section 6, "medium-high").
  - The copy is the spec's Spanish copy, with an English translation for the owner to review.
  - The primary call to action goes to the landing page's projects section (D-045).
- **Profile data** (`src/data/profile.json`, `core/profile/`): the owner's availability, CV per locale (a PDF under `public/`) and contact links (email, GitHub, LinkedIn), apart from components, as the spec asks ("centralize the content"). Components read it through the `PROFILE` token, so tests can replace it. `profile-data.spec.ts` validates it (PDF files exist, email format, `https` links).
- **Nothing is faked:** availability, the CV button and each link render only when the profile has them. The file starts empty (`availableForWork: false`) until the owner confirms the data (spec section 8). Texts such as the role and the location live in the translation files.
- **Rejected alternatives:** putting the profile in `SITE_CONFIG` (that holds the site's technical settings, not content); a repository with an async API like `ProjectsRepository` (the profile is small and static; if phase 3 serves it from the API, the token's factory changes and the components do not).

### D-045 — Landing projects section and active section

- **Status:** Accepted · 2026-12-06
- **Projects section** (`features/home/projects-section.ts`, `#projects`), following the content spec (section 4.2) and the wireframe:
  - The landing route loads every published project (`projectsResolver`). `landingProjects()` splits them: the first two featured ones (`MAIN_PROJECTS_LIMIT`) are main projects, the rest secondary. Without featured projects, every project is secondary.
  - Main projects are editorial blocks: the cover in 7 of 12 columns and the text in 5 (label, title, summary, up to five technologies, "explore case study"). From `lg` the first block shows the image first and the next one the text first, alternating. The text always comes first in the DOM, so the reading order does not change.
  - Secondary projects reuse `ProjectCard` in a two-column grid.
  - The block's only link is "explore case study", with the project's title for screen readers; the title is a heading, not a second link to the same page.
  - While there are no published projects, the section shows a short message. It never ships: phase 1 is done only with real projects.
- **The projects page is removed:** `/:lang/projects`, its filter and their specs (D-038, D-043). The hero's call to action, the navbar entry, the 404 page and the case study's back link go to `/:lang/#projects`. A case study keeps the "projects" entry marked (`NavItem.activeOn`). Old `/:lang/projects/` URLs get the 404 page; the site was never published, so no redirect is needed.
- **Active section:** `ActiveSection` watches the sections that use the `appSpySection` directive with an `IntersectionObserver` on a thin band at the middle of the viewport, so one section is active at a time. The navbar marks the entry of that section with `aria-current="true"`; the landing page's own entry is marked (`aria-current="page"`) only at the top, before any section. `isNavItemActive()` holds that logic, with unit tests. While prerendering no section is active, so the HTML marks "home".
- **Sticky header offset:** `#section` links scroll the section to just below the header: the header sets the router's `ViewportScroller` offset to its own height, since Angular scrolls with `window.scrollTo` and ignores `scroll-margin`. For anchor jumps the browser makes before the app starts, sections also have `scroll-margin-top` in `styles.css`.
- **Sticky header fix:** the header did not stay at the top (PR 14): a sticky element only moves inside its parent, and the `<header>` filled its host element exactly. The host element is now the sticky one.
- **Checked** with headless Chrome and sample data that was not committed: the blocks alternate, a `#projects` link leaves the section right below the header and marks "projects", a case study marks "projects" and links back to `#projects`, and the header stays at the top while scrolling.

### D-046 — "How I work" section

- **Status:** Accepted · 2026-12-06
- **Section** (`features/home/how-i-work-section.ts`, `#how-i-work`), following the content spec (section 4.3): heading, intro, a five-stage flow (detect, design, build, validate, evolve), three principles in an editorial row and a short note on AI-assisted development. All texts are in the translation files: the spec's Spanish copy and an English translation for the owner to review.
- **The flow has two layouts, chosen with CSS:**
  - From `lg`: the stages are tabs in a row with the selected stage's detail below, the first one selected by default, as the spec asks. It follows the ARIA tabs pattern: `tablist`, `tab` with `aria-selected` and `aria-controls`, `tabpanel`; only the selected tab is in the tab order, and the arrow keys (wrapping around), Home and End move and select. No animation.
  - Below `lg`: an ordered list with every stage and its text, so nothing depends on an interaction on small screens ("accordion or vertical list" in the spec).
  - Both are in the prerendered HTML; the one hidden with `display: none` is also hidden from screen readers. One markup for both was possible only with fragile CSS, for five short texts.
- **No navbar entry:** the spec keeps this section out of the navbar at first. It still registers with `appSpySection`, so while it is in view no entry is marked.
- **Principles** are an editorial row (`h3` + text) with a top border, not cards. The AI note is a single bordered block. It describes the owner's practice (this repository is built that way), as the spec asks to check.

### D-047 — Stack section

- **Status:** Accepted · 2026-12-06
- **Section** (`features/home/stack-section.ts`, `#stack`), following the content spec (section 4.4): heading, intro, the main stack and six groups (backend, frontend, data, software engineering, tools and deployment, AI-assisted development) in a grid of 1, 2 and 3 columns. No percentages or rankings. It has a navbar entry, "Stack", as the spec's navbar shows.
- **Data in `src/data/stack.json`**, read through the `STACK` token (like `PROFILE`, D-044), so the list can change without touching components and can come from the API later. A technology is a name shared by every locale (`"Angular"`) or a concept written in each one (`{ "en": "Design patterns", "es": "Patrones de diseño" }`). Group titles and descriptions live in the translation files, keyed by the group's `id`. `stack-data.spec.ts` checks unique ids, non-empty names, translations for every group and that highlighted technologies are in a group.
- **The list is the spec's candidate list.** The spec asks to validate it before publishing; the owner reviews it with the rest of the content (D-043).
- **Main stack:** `highlighted` (Java, Spring Boot, Angular, TypeScript) is shown as a line under the intro, and those tags have an accent border.
- **Links to projects:** a technology that appears in the `stack` of a published project (case-insensitive) is a toggle button (`aria-pressed`). It lists those projects below the grid, in a polite live region, linked to their case studies. The other technologies are plain text, so nothing links to an empty list. `projectsByTechnology()` derives the associations from the projects, which stay the only source.
- **Not done:** the spec's discreet icon per group. Icons are left for the visual pass, once the content is final.

### D-048 — Background and "about me" sections

- **Status:** Accepted · 2026-12-06
- **Background** (`features/home/background-section.ts`, `#background`), following the content spec (section 4.5): a vertical timeline, newest first.
  - Data in `src/data/background.json`, read through the `BACKGROUND` token, so entries can change without touching components and can come from the API later.
  - Each entry has a `kind` (`education`, `work` or `projects`), shown as a label, so projects are never presented as jobs. The `projects` entry links to `#projects` ("View projects").
  - Optional `subtitle` (institution or company) and `startDate`/`endDate` (ISO dates, shown as years like a project's, D-038). The spec asks to confirm them with the owner, so the entries start without dates and without the company. While no entry has dates, the date column is left out.
  - `background-data.spec.ts` checks unique ids, known kinds, texts in every locale, valid dates and the newest-first order.
  - The entries use the spec's copy, in the spec's order. The owner orders them by real dates once they add them.
- **About me** (`features/home/about-section.ts`, `#about`), following section 4.6: the heading beside three paragraphs (5 and 7 of 12 columns from `lg`), and the four values in a row below.
  - The spec asks for a clean typographic composition while there are no real photos. Real photos (a portrait and one of calisthenics) are added when the owner provides them, with their own model in `profile.json` at that time. Nothing is reserved for them now.
  - The texts live in the translation files: the spec's Spanish copy and an English translation for the owner to review.
  - The evidence the spec mentions (podiums, finished coursework) waits for the owner's confirmation; the coursework already appears in the background.
- **Navbar:** "Background" and "About me" entries, as the spec's navbar shows. At the bottom of the page the "about me" section cannot reach the header, but it crosses the middle of the viewport, so it is still marked.

### D-049 — Contact section and call to action

- **Status:** Accepted · 2026-12-06
- **Section** (`features/home/contact-section.ts`, `#contact`), following the content spec (section 4.7): a wide closing block with the message on the left and the actions on the right from `lg`, stacked full width below it.
- **Actions from `profile.json`** (D-044), in this order: "write to me" (`mailto:`), "connect on LinkedIn", GitHub and "download CV" (the CV in the active locale, as in the hero). Each renders only when the profile has it. The first one present is the primary action (accent fill), so with an email it is "write to me", as the spec asks. While the profile has none, the section is the message alone, and no call to action leads to it (below). No form and no "copy email" action, which the spec leaves optional.
- **Navbar call to action:** "Contact" links to `/:lang/#contact` and is visible at every width, as long as the profile has a way to reach the owner (`hasContact()` in `core/profile/profile.ts`: email, LinkedIn, GitHub or a CV), next to the language and theme controls, so it is "always easy to find" on mobile without opening the menu. It is the contact section's navbar entry: `NAV_ITEMS` stays the spec's list of links, and the call to action is not marked as the active section.
- **Hero fallback:** without a CV but with a contact link, the hero's secondary call to action is "Contact me", to `#contact`, as the spec allows (section 4.1). With a CV it is "download CV" again.

### D-050 — Case-study template

- **Status:** Accepted · 2026-12-06
- **The project page is a case study**, following the content spec (section 5), with the same navbar, footer and tokens as the landing page:
  1. "Back to projects" to `#projects`.
  2. Category and stage ("Web app · In use") above the `h1`, then the summary.
  3. The cover.
  4. Key facts in a description list: role, team (only when present), period (the project's years, D-038) and stack.
  5. Links (repository, website) when the project has them.
  6. The numbered sections, the gallery, and links to the previous and next projects.
- **Model** (`Project`, D-011): `description` is replaced by `sections`, one Markdown text per section: context and problem, solution and features, individual contribution, architecture and technical decisions, challenges, results and lessons. Architecture is optional, as the spec says it is not always useful.
  - New fields: `category` (localized text), `stage` (`in-use`, `academic`, `prototype`, `in-development`, with translated labels) and an optional `team`.
  - The spec's `contribution` summary stays the short `role`; the long version is its own section.
  - The JSON has no projects yet, so nothing had to be migrated. `projects-data.spec.ts` checks the new fields.
- **Sections:** rendered in a fixed order and numbered by position, so a case study without architecture goes from 03 to 04 with no gap. Each title is an `h2` with an id the section's `aria-labelledby` points to; the Markdown starts at `h3` (D-039 updated).
- **Previous and next:** `adjacentProjectsResolver` finds the neighbors in display order (`order`, published only) with `adjacentProjects()`, so the links are in the prerendered HTML. The first project has no "previous" link and the last one no "next" link; with a single project the navigation is left out.
- **Not done:** the spec's optional table of contents (a sticky one on desktop, a collapsible one on mobile) waits until a real case study is long enough to need it, and so do the per-project variations (diagrams, demos).
- **Checked** with headless Chrome and three sample projects that were not committed, at 390 px and 1280 px: six numbered sections with an `h3` from Markdown, the facts in four columns from `lg`, and the previous and next links, with no horizontal overflow.

### D-051 — Lighthouse audit (phase 1)

- **Status:** Accepted · 2026-12-06
- **Audit:** Lighthouse 12 on the Cloudflare preview, in its mobile and desktop presets, for `/es/`, `/en/` and `/es/404`. There are no published projects yet, so no case study could be audited; audit one when the first project is published.
- **Problem found:** console errors (Best Practices 96). Cloudflare Pages turns the HTML's `<link rel="modulepreload">` tags into a `Link` response header (Early Hints). The browser resolves a header's relative URLs against the page URL and ignores `<base href>`, so `chunk-….js` became `/es/chunk-….js`: two 404s and two wasted requests per page.
- **Fix:** `deployUrl: "/"` in `angular.json`. Scripts, styles and preload links now use root paths (`/main-….js`, `/chunk-….js`), which resolve the same way from every page. Do not remove it while the site is served from the domain root. Checked in Chrome: every chunk loads with a 200, and lazy routes and the language switch work.
- **Results after the fix**, on the preview:

  | Page      | Performance | Accessibility | Best Practices | SEO    |
  | --------- | ----------- | ------------- | -------------- | ------ |
  | `/es/`    | 99–100      | 100           | 100            | 66 (*) |
  | `/en/`    | 100         | 100           | 100            | 66 (*) |
  | `/es/404` | 100         | 100           | 100            | 63 (*) |

  (*) Cloudflare sends `x-robots-tag: noindex` on every preview deployment, and Lighthouse's "page is blocked from indexing" audit fails because of it. Production does not send it. Run against the local build, which does not send the header, SEO is 100 for `/es/` and `/en/`. The 404 page is `noindex` on purpose (D-041).

- **Target met** (Lighthouse ≥ 95 in every category, D-016) for the pages that exist. Lighthouse CI in the PR workflow stays a phase 2 item (D-016).

### D-052 — Site icon

- **Status:** Accepted · 2026-12-22
- **Mark:** the "G." of the header's "GA." wordmark, in Manrope ExtraBold: dark (`#191613`) on caramel (`#d69f55`). Compared at 16 px on light and dark browser tabs with "GA." (unreadable that small), a light "G." on the dark background (its shape disappears on dark tabs) and a symbol of the problem → solution flow (reads as a Git icon).
- **Files** in `frontend/public/`:
  - `favicon.svg`: the source, and the one most current browsers use. The letter is an outline, so it needs no font. The colors are the only HEX values outside the tokens, because an icon file cannot read the page's CSS.
  - `favicon.ico` (16, 32 and 48 px): for browsers without SVG icons and for clients that ask for `/favicon.ico` directly.
  - `apple-touch-icon.png` (180 px), `icon-192.png` and `icon-512.png`: home-screen icons, square and with the mark inside the maskable safe zone, because each system applies its own shape.
- **`site.webmanifest`** only gives Android the name and icons for a home-screen shortcut. It sets no `display`, so the site opens as a normal browser page.
- The paths are root-relative, like every other asset (D-051). After changing `favicon.svg`, export the other files again.

### D-053 — Motion

- **Status:** Accepted · 2026-12-22
- **No animation library:** CSS transitions and animations plus browser APIs cover what the site needs, and the bundle stays small. The visual identity (section 6) sets the limits: short, functional and never constant.
- **Shared values** in `styles.css`: the `ease-out-soft` easing for what moves into place, `--motion-base` (250 ms) for small elements and `--motion-slow` (500 ms) for large ones. Hover colors keep Tailwind's default duration.
- **Whole-page changes** go through `ViewTransitions.run()` (`core/motion/`), a wrapper of the View Transitions API. It names the transition in `data-transition` on the root element, so `styles.css` can style each one, and waits for Angular to render before the browser captures the new page.
  - **Theme:** the new theme grows in a circle from the toggle, whose sun and moon turn into each other. Other color transitions are off meanwhile: they would lag behind the circle.
  - **Language:** the texts cross-fade, and the highlight slides to the chosen language. The translations load before the transition starts, because the page stands still while it waits.
- **Fallbacks:** without the API, or with `prefers-reduced-motion`, the change is immediate. The global reduced-motion rule also covers the `::view-transition-*` pseudo-elements, which `*` does not match.
- **Scroll position:** switching the language used to send the visitor to the top, because it navigates to another URL. It is the same page, so that navigation now uses `scroll: 'manual'`.

### D-054 — Content that appears on scroll

- **Status:** Accepted · 2026-12-22
- **`appReveal`** (`core/motion/reveal.ts`) makes a title, text or card fade in and rise when the visitor scrolls to it, once. Elements that arrive together appear one after another, 80 ms apart, in reading order.
- **Visible by default:** the prerendered page hides nothing. The browser only hides, after rendering, what is still below the window, so nothing on screen flickers. Without JavaScript, without `IntersectionObserver`, with `prefers-reduced-motion` or on paper, everything is visible.
- **Why not CSS scroll-driven animations:** they follow the scroll position, so content would stay half visible when the visitor stops, and not every browser supports them.
- **The hero** uses CSS animations only, so it does not wait for the app. Its texts move but keep full opacity, because they must be readable from the first paint; the actions fade in and the "problem → solution" visual builds step by step.

### D-055 — Page changes, navigation and projects

- **Status:** Accepted · 2026-12-22
- **From a project to its case study, and back:** the pages cross-fade and the project's cover moves to its place in the other page. `appProjectCover` names a cover only while it moves: the browser draws named elements above the page, so the covers of other projects would pass over it.
- **`animatePageChange()` (a guard) instead of the router's `withViewTransitions()`:** that feature animates every navigation, so it would replace the language transition (D-053), run for `#section` links and ignore `prefers-reduced-motion`. The guard loads the page's code first, because the page stands still while a transition waits. It leaves out the first page and the back gestures that the browser animates itself.
- **`appReveal` waits for the transition to end** (D-054): otherwise a cover below the first screen would be hidden when the browser captures the new page.
- **Navigation:** one underline slides between the entries. It is measured in the browser, so the prerendered page, and the drop-down menu, keep the underline of the link itself.
- **Projects:** the cover zooms slightly on hover, and the whole block of a main project is now its link, like the cards: the zoom suggests that the cover can be clicked.
- **"How I work" stages:** the highlight slides to the selected tab and its text comes in from that side.

### D-016 — Testing and quality

- **Status:** Accepted · 2026-11-29
- **Decision:** unit tests with Vitest (Angular's default runner), e2e with Playwright, angular-eslint, Prettier, and Husky + lint-staged git hooks (D-028).
- **Quality target:** Lighthouse ≥ 95 in Performance, Accessibility, Best Practices and SEO.

### D-017 — Contact form and analytics

- **Status:** Proposed · 2026-11-29
- **Decision:** contact form through a free external service (Web3Forms or Formspree), so it does not depend on the backend. Analytics with Cloudflare Web Analytics, which is cookieless and therefore needs no consent banner.

---

## Data

### D-011 — `Project` model

- **Status:** Accepted · 2026-11-29 (updated by D-010; images and links changed on 2026-12-05; case-study fields on 2026-12-06, D-050)
- **Decision:** define the model from day one, designed to become the JPA entity and table in phase 3. Source of truth: `frontend/src/app/core/projects/project.ts`.

```ts
type Locale = 'en' | 'es';
type LocalizedText = Record<Locale, string>;

interface ProjectImage {
  src: string; // path under public/, e.g. /projects/aulaquest/cover.webp
  alt: LocalizedText;
  width: number; // intrinsic size, required by NgOptimizedImage
  height: number;
}

interface ProjectLink {
  type: 'repository' | 'website';
  url: string;
  label?: LocalizedText; // tells links of the same type apart
}

interface Project {
  id: string;
  slug: string; // same slug for both locales
  title: LocalizedText;
  summary: LocalizedText; // card text
  category: LocalizedText; // e.g. "Web app"
  stage: 'in-use' | 'academic' | 'prototype' | 'in-development';
  role: LocalizedText; // the owner's role
  team?: LocalizedText; // e.g. "Team of four"
  sections: {
    // Markdown, headings from level 3 (D-050)
    context: LocalizedText;
    solution: LocalizedText;
    contribution: LocalizedText;
    architecture?: LocalizedText;
    challenges: LocalizedText;
    results: LocalizedText;
  };
  stack: string[]; // ['Angular', 'Spring Boot', ...] — not translated
  coverImage: ProjectImage;
  gallery: ProjectImage[];
  links: ProjectLink[];
  startDate: string; // ISO 8601 (YYYY-MM-DD)
  endDate?: string; // absent while ongoing
  featured: boolean;
  order: number;
  status: 'draft' | 'published';
}
```

- **Changes on 2026-12-05 (phase 1, PR 1):**
  - Images went from plain paths to `ProjectImage`: alt text in both locales (accessibility, D-016) and the intrinsic size `NgOptimizedImage` needs to avoid layout shift.
  - `repoUrl` and `liveUrl` became a `links` list: one project can have several repositories (Call Metrics has a web app and a browser extension), and private repositories simply have no repository link.
- **Implementation (phase 1):**
  - Data: `frontend/src/data/projects.json`, with drafts included. `ProjectsRepository.list()` only returns published projects, sorted by `order`.
  - `StaticProjectsRepository` loads the JSON with a dynamic import, like the translations (D-009), so it works in the browser and while prerendering.
  - `projects-data.spec.ts` validates the JSON against the model (unique ids and slugs, both locales filled, ISO dates, images with alt text and size, https links), because JSON imports are only loosely typed.

### D-010 — Bilingual content in the model

- **Status:** Accepted · 2026-12-05 (proposed 2026-12-03; adopted when the model was implemented)
- **Decision:** translatable text fields use `LocalizedText` (`{ en, es }`) inside the same project. There is no separate project per locale.
- **Phase 3 consequences:** in the database they will be stored either as a translations table (`project_translation` with `project_id` + `locale`) or as JSONB columns. Decided when designing the backend; the API JSON shape stays the same.

---

## Infrastructure and deployment

### D-012 — Frontend hosting: Cloudflare

- **Status:** Accepted · 2026-11-29, narrowed to Cloudflare Pages on 2026-12-04
- **Decision:** deploy to **Cloudflare Pages**.
- **Why Pages and not Workers static assets (2026-12-04):** Pages gives the `<project>.pages.dev` URL chosen in D-013. Workers would give `<project>.<account-subdomain>.workers.dev`. Revisit once the custom domain is in place, when the free URL no longer matters.
- **Reason:** free, unlimited bandwidth, HTTPS, a preview per branch, and the same platform as R2 and Web Analytics.
- **Rejected alternatives:** Vercel, Netlify, GitHub Pages, Firebase Hosting.
- **Project setup (2026-12-05):**
  - Pages project `gabrielantico`, connected to `GabiAntico/portfolio` through the Cloudflare GitHub App (installed only on this repository).
  - Production branch `main`; every other branch gets a preview deployment.
  - Build command `pnpm build`, output directory `frontend/dist/frontend/browser`, root directory = repository root.
  - Environment variables: `PNPM_VERSION=11.29.0`, `NODE_VERSION=24`.
  - The dashboard's "Create application" flow now creates Workers by default; the Pages flow is reached from the Pages-specific "connect Git" page.
  - The first production build failed as expected: `main` only had the initial commit. Production goes live with the first release.

### D-013 — Domain

- **Status:** Accepted · 2026-12-03, updated 2026-12-04
- **Decision:** use Cloudflare's free subdomain at first, and move to a paid custom domain later.
  - **Target domain:** `gabrielantico.dev` (chosen 2026-12-04; confirmed available the same day, not bought yet).
  - **Free subdomain (accepted 2026-12-04):** Cloudflare Pages project named `gabrielantico` → `gabrielantico.pages.dev`, so the free URL and the future domain match. Confirmed on 2026-12-05 when the project was created.
  - **Registrar (proposed):** Cloudflare Registrar (sells at cost, DNS and HTTPS configured automatically). Any registrar works if its DNS points to Cloudflare.
- **Notes:** `.dev` is on the HSTS preload list, so it only works over HTTPS (Cloudflare handles it).
- **Consequences:** the site's base URL (canonical, Open Graph, sitemap, `hreflang`) comes from a single configuration value, so changing domains is trivial.

### D-014 — CI/CD

- **Status:** Accepted · 2026-12-03
- **History:**
  - 2026-11-29: GitHub Actions for everything (PR checks, preview and production deploys, phase 4 rebuilds).
  - 2026-12-03: reviewed because the owner wanted to avoid spending Actions minutes and move cheap checks to local hooks (D-028). Since the repo is public (D-025), Actions is free with no minute limit on standard runners.
- **Decision:**
  - **Phase 0:** GitHub Actions runs lint, typecheck, unit tests and build on every PR to `develop` and `main`. Branch protection requires these checks to pass before merging.
  - **Deploy:** Cloudflare's Git integration builds and deploys (`develop` → preview environment, `main` → production). Actions does not deploy.
  - **Phase 2:** e2e (Playwright) and Lighthouse CI are added to the PR workflow.
  - **Phase 4:** the rebuild after publishing from the admin uses a Cloudflare deploy hook (a POST to a URL).
  - Local hooks (D-028) are the first barrier; Actions is the safety net, since hooks can be skipped with `--no-verify`.

|                       | A. No Actions                        | **B. Minimal Actions (chosen)**        | C. Full Actions                |
| --------------------- | ------------------------------------ | -------------------------------------- | ------------------------------ |
| Build and deploy      | Cloudflare Git integration           | Cloudflare Git integration             | Actions                        |
| PR checks             | None (local hooks only)              | lint + typecheck + test + build        | B + e2e, Lighthouse CI, deploy |
| Quality guarantee     | Relies on nobody using `--no-verify` | Branch protection with required checks | Maximum                        |
| Visible to recruiters | No checks                            | Green checks on PRs                    | Same as B                      |

### D-025 — Public repository

- **Status:** Accepted · 2026-12-03
- **Decision:** the GitHub repository is public, because the code itself is part of the portfolio.
- **Consequences:** never commit secrets. Use GitHub Secrets and git-ignored `.env` files. GitHub Actions has no cost (D-014).
- **Repository settings (applied 2026-12-04):**
  - Created as `GabiAntico/portfolio` (D-032). **Default branch: `develop`**, so new PRs target it by default (Git flow).
  - Merge methods: squash and merge commit enabled, rebase disabled. Squash and merge commits use the PR title and body. Branches are deleted after merging. Wiki and Projects disabled.
  - Actions: read-only default token; Actions are allowed to create PRs (needed by release-please and the back-merge job).
  - **Rulesets** (no bypass actors):
    - `Protect develop`: no deletion, no force push, PR required (0 approvals, conversations resolved), allowed merge methods squash and merge commit, required checks `Format, lint, typecheck, test and build` and `PR title follows Conventional Commits`.
    - `Protect main`: same, but only merge commits allowed.
  - Because checks are required on `main` and `develop`, the PRs opened by release-please and the back-merge job **need `RELEASE_TOKEN`** to get their checks run (PRs opened with `GITHUB_TOKEN` do not trigger workflows).
- **Actions secrets and variables (2026-12-05):**
  - `RELEASE_TOKEN` (secret): fine-grained PAT limited to this repository, Contents and Pull requests read/write, expires 2027-12-05.
  - `REVIEW_APP_CLIENT_ID` (variable), `REVIEW_APP_PRIVATE_KEY` and `CLAUDE_CODE_OAUTH_TOKEN` (secrets): AI review (D-033).

### D-026 — pnpm

- **Status:** Accepted · 2026-12-03
- **Decision:** pnpm as package manager. The monorepo root has a `package.json` and a `pnpm-workspace.yaml` that includes `frontend/`. Cross-cutting tooling (Husky, lint-staged, commitlint) lives at the root.
- **Reason:** faster, uses less disk space and is strict about dependencies (undeclared packages can't be imported).
- **Versions (phase 0, 2026-12-04):**
  - Node **24 LTS**: `.nvmrc` and `engines: ">=24 <25"`.
  - pnpm **11.29.0**, pinned with `packageManager` and activated with Corepack. pnpm 12 was tried first, but its native Windows binary could not run on the owner's machine; revisit later.
- **Line endings:** `.gitattributes` forces LF in the repo (the machine has `core.autocrlf=true`), matching Prettier's default.

### D-027 — Branching: Git flow

- **Status:** Accepted · 2026-12-03, updated 2026-12-04
- **History:**
  - 2026-12-03: work branches → `develop`, `hotfix/` → `main`, releases as `develop` → `main` PRs with SemVer tags.
  - 2026-12-04 (first update): `release/X.Y.Z` branches added, with version/CHANGELOG generated on the release branch (kept below for reference).
  - 2026-12-04 (second update): the owner preferred **release-please** over `release/**` branches, since both would mean two PRs per release. `release/**` branches are dropped; release-please's release PR plays that role. Squash merge into `develop` accepted.

**Current flow**

- **Long-lived branches:**
  - `main`: production. Receives `develop` (promotion), `hotfix/**` and release-please PRs.
  - `develop`: integration. Receives work PRs.
- **Work branches** (created from `develop`, **squash-merged** into `develop` through a PR; the PR title must be a Conventional Commit and is linted in CI):
  - `feature/**`, `fix/**`, `refactor/**`, `docs/**`.
- **Release:**
  1. PR `develop` → `main` (**merge commit**), when `develop` is ready to ship.
  2. release-please (Action on `main`) opens or updates a `chore(main): release X.Y.Z` PR that bumps the version and updates `CHANGELOG.md`, computed from the Conventional Commits. The action sets `target-branch: main`: by default it targets the repository's default branch, `develop` (2026-12-22).
  3. Merging that PR creates the `vX.Y.Z` tag and the GitHub Release.
  4. Back-merge `main` → `develop` (merge commit) so `develop` gets the version bump. Automated with an Action that opens the PR.
- **Hotfix:** `hotfix/**` from `main`, PR to `main` (merge commit). release-please then opens a patch release PR. Back-merge to `develop` as above.
- **Tags:** every release on `main` gets a **SemVer tag** (`v1.0.0`, `v1.0.1`, `v1.1.0`), created by release-please.
- **Rules:** no direct commits to `main` or `develop`. Branch names are validated in the pre-push hook (D-028).
- **Technical note:** PRs opened by an Action with the default `GITHUB_TOKEN` do not trigger other workflows, so CI checks would not run on release-please and back-merge PRs. Resolved on 2026-12-05 with a fine-grained PAT stored as `RELEASE_TOKEN` (D-025).

**Superseded variant (2026-12-04, first update) — `release/**` branches**

- **Long-lived branches:**
  - `main`: production. Only receives `release/**` and `hotfix/**` branches.
  - `develop`: integration. Receives work PRs.
- **Work branches** (created from `develop`, merged back into `develop` through a PR):
  - `feature/**`: new functionality.
  - `fix/**`: bug fixes.
  - `refactor/**`: internal changes with no behavior change.
  - `docs/**`: documentation.
- **Release branches** (`release/X.Y.Z`, added 2026-12-04):
  1. Created from `develop` when it is ready to ship.
  2. The version is bumped and the CHANGELOG generated on the release branch, automatically from the Conventional Commits since the last tag (D-030).
  3. Only stabilization goes in (`fix:`, `docs:`, `chore:`); no new features.
  4. PR `release/X.Y.Z` → `main`.
  5. When it lands on `main`, an Action creates the `vX.Y.Z` tag and the GitHub Release with the CHANGELOG notes, and opens a back-merge PR `main` → `develop`.
- **Hotfixes** (`hotfix/X.Y.Z`): created from `main`, patch version bumped on the branch, PR to `main`; same tag, GitHub Release and back-merge to `develop` as a release.
- **Tags:** every release and hotfix on `main` gets a **SemVer tag** (`v1.0.0`, `v1.0.1`, `v1.1.0`).
- **Rules:** no direct commits to `main` or `develop`. Branch names are validated in the pre-push hook (D-028).
- **Release automation:** release-please opens its own release PR on `main`, which would duplicate the `release/**` branch (two PRs per release). Alternative considered: `commit-and-tag-version` / `git-cliff` run on the release branch. Resolved in favor of release-please without `release/**` branches.

**Merge strategy (accepted 2026-12-04)**

- **Squash merge** for work PRs into `develop`: one commit per PR, named after the PR title (a Conventional Commit). Clean history, clean CHANGELOG, easy to revert a whole change. Work branches are deleted after merging.
- **Merge commit (never squash)** for `develop` → `main`, `hotfix/**` → `main` and back-merges `main` → `develop`, to keep the branches' shared history and avoid recurring conflicts.

### D-028 — Local git hooks

- **Status:** Accepted · 2026-12-03
- **Decision:** run cheap checks locally, before code reaches GitHub, for fast feedback. Husky + lint-staged from the monorepo root.

| Hook         | What runs                                                                                                                                                            | Why there                                        |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| `pre-commit` | lint-staged: Prettier + ESLint `--fix` **only on staged files**                                                                                                      | Takes seconds                                    |
| `commit-msg` | commitlint with the Conventional Commits config (D-030)                                                                                                              | Consistent messages; enables automated CHANGELOG |
| `pre-push`   | Validate the branch name (`feature/`, `fix/`, `refactor/`, `docs/`, `hotfix/`); block direct pushes to `main`/`develop`; full lint + typecheck + unit tests (Vitest) | Slower, but runs once per push                   |

- **Bootstrap exception:** the pre-push hook blocks _updates_ to `main`/`develop`, but allows _creating_ them on the remote (remote SHA is all zeros). That lets the first push of a fresh repository through without any override flag.
- **Not in hooks:** production build with prerender, e2e (Playwright), Lighthouse. They are slow and run in CI or manually before a release.
- **Phase 3:** lint-staged also formats and checks Java (Spotless) when files in `backend/` change.
- **Limitation:** hooks can be skipped with `--no-verify`. Agent rules forbid it (see Input for AGENTS.md).

### D-029 — GitHub account and git identity

- **Status:** Accepted · 2026-12-03, configuration updated 2026-12-04
- **Decision:** the repository is created on the owner's **personal** GitHub account (`GabiAntico`), not on the institutional account previously logged in on this machine.
- **History:**
  - 2026-12-03: proposed to keep both accounts side by side (`includeIf` per folder + an SSH key with a host alias).
  - 2026-12-04: the owner chose to fully replace the institutional account with the personal one. The side-by-side setup was dropped.
- **Configuration (done on 2026-12-04):**
  - **Authentication:** the institutional `gh` session was logged out and the `git:https://github.com` entry was removed from the Windows Credential Manager. `gh` is logged in as `GabiAntico` with the `workflow` scope (required to push `.github/workflows/` files). Git uses `gh` as credential helper for `github.com` over HTTPS.
  - **Commit identity:** global `user.name` = `Gabriel Antico`, `user.email` = the GitHub noreply address (`152114087+GabiAntico@users.noreply.github.com`), so the personal email is not exposed in a public repo.
  - **Recommended on GitHub:** enable _Keep my email addresses private_ and _Block command line pushes that expose my email_.

### D-030 — Conventional Commits

- **Status:** Accepted · 2026-12-04
- **Decision:** commit messages follow [Conventional Commits](https://www.conventionalcommits.org/): `type(scope)?: description`. Enforced by commitlint (`@commitlint/config-conventional`) in the `commit-msg` hook.
- **Types:** `feat`, `fix`, `refactor`, `docs`, `test`, `style`, `perf`, `build`, `ci`, `chore`, `revert`. Breaking changes are marked with `!` or a `BREAKING CHANGE:` footer.
- **Branch ↔ type mapping (guideline):** `feature/` → `feat`, `fix/` and `hotfix/` → `fix`, `refactor/` → `refactor`, `docs/` → `docs`. Tooling changes (`ci`, `build`, `chore`, `test`) have no branch prefix of their own: they go on a `feature/` branch with the matching commit type.
- **Suggested scopes:** `frontend`, `backend`, `i18n`, `ci`, `deps`, or a feature name (`projects`, `contact`…). To be refined in AGENTS.md.
- **Consequences:** enables automated SemVer tags and CHANGELOG (see D-027 pending items).

### D-031 — Project language: English

- **Status:** Accepted · 2026-12-04
- **Decision:** everything in the project is written in English: code, identifiers, comments, commit messages, branch names, PR titles and descriptions, issues, documentation (including this file) and CI output messages.
- **Exception:** Spanish only appears as site content (`es` translation files and the `es` fields of `LocalizedText`).

### D-032 — Repository and project names

- **Status:** Accepted · 2026-12-04
- **Decision:**
  - **GitHub repository:** `GabiAntico/portfolio` (public, D-025). Short and self-explanatory next to the owner's username.
  - **Cloudflare Pages project:** `gabrielantico` → `gabrielantico.pages.dev` (D-013). The owner's full name, aligned with the future `gabrielantico.dev`.
- **Rejected alternatives for the repo:** `gabrielantico.dev`, `personal-website`, `gabriel-antico-portfolio`.

### D-033 — AI review of pull requests

- **Status:** Accepted · 2026-12-05
- **Decision:** every PR gets an automated review by Claude, posted under a dedicated GitHub App, **`gabrielantico-reviewer`**, owned by `GabiAntico` and installed only on this repository.
- **Reason:** a solo project has no second reviewer. An AI review catches bugs and convention breaks, and the review threads show how each PR was checked and answered. A bot identity makes it obvious that the comments are automated, instead of the owner commenting on their own PRs.
- **How it works** (`.github/workflows/ai-review.yml`):
  - `anthropics/claude-code-action@v1`, authenticated with the owner's Claude subscription (`CLAUDE_CODE_OAUTH_TOKEN`, generated with `claude setup-token`, valid for about a year). Reviews use the plan's limits; no API billing.
  - `actions/create-github-app-token` mints a short-lived token for the App (`REVIEW_APP_CLIENT_ID` variable, `REVIEW_APP_PRIVATE_KEY` secret), so comments appear as `gabrielantico-reviewer[bot]`.
  - App permissions: Contents read, Pull requests and Issues read/write, Metadata read. Webhook disabled (Actions drives it).
  - Runs when a PR is opened, reopened or marked ready for review. Not on every push, to avoid duplicate comments and wasted quota. **Adding the `ai-review` label** requests a new review; the workflow removes the label afterwards.
  - Skipped for drafts, PRs from forks (no access to secrets), release-please PRs and back-merges from `main`.
  - Claude can only read the repository and use `gh pr diff/view/comment` and inline comments. It cannot install packages or run code from the PR.
  - Scope: bugs, security problems, `AGENTS.md` violations and missing tests. No formatting or style comments (Prettier and ESLint cover them).
- **Rules:**
  - The review is **advisory**: it is not a required check, so an expired token or exhausted quota never blocks merging.
  - Its inline comments are review threads, and the rulesets require resolving conversations. Reply to each one before resolving it (`Fixed in <sha>`, or why it stays as is).
  - Running a local review before opening the PR is recommended, so fewer findings land on the PR.
- **Rejected alternatives:**
  - Official Claude GitHub App: simpler, but comments as `claude[bot]`; the owner wanted a custom identity.
  - A second GitHub account (machine user): looks like a person and is one more account to maintain.
  - Codex through `openai/codex-action`: needs OpenAI API billing (the Action does not support ChatGPT plans) and only returns a message, so inline comments need extra code. The App would stay the same if the engine is ever swapped.
  - Codex's built-in review (`@codex review`): posts as `chatgpt-codex-connector[bot]`, which cannot be renamed.

### D-034 — Small PRs in verified increments, with a handoff on GitHub

- **Status:** Accepted · 2026-12-05
- **Decision:** multi-step work follows the `incremental-handoff` skill, vendored in `.agents/skills/incremental-handoff/`.
  - Work is split into small PRs with one purpose each, and each PR into small verified commits that are pushed as they are made.
  - Each increment is claimed, verified (with the exact commands and results recorded) and self-reviewed before the next one starts.
- **Reason:** high-quality, easy-to-review history, and work that survives interruptions. Any agent, machine or person can resume from what is on GitHub; nothing depends on one agent's memory or one machine's files.
- **Where the handoff lives:**
  - A **plan issue** (label `plan`) when the work needs two or more PRs: request, acceptance criteria, PR checklist, next step. The last PR closes it.
  - A **handoff comment** on the draft PR (first line `<!-- handoff -->`), edited in place: increments, evidence, next step. Not in the PR description, because squash merges (D-027) use the description as the commit message, as configured in the repository settings (D-025).
  - Local fallback, only when pushing is not authorized: `.handoff/<topic>.md`, excluded through `.git/info/exclude`, deleted once merged.
- **Lifecycle — close, do not delete:** merging closes the PR and the last PR closes the plan issue. Closed items stay on GitHub as history but are never read to find current work: agents only look at open `plan` issues and open draft PRs. That keeps the repository free of handoff files and agents from spending context on stale ones.
- **Interaction with other decisions:** PRs stay in draft while in progress, so the AI review (D-033) runs once, when the PR is marked ready for review. CI and Cloudflare previews still run on every push.
- **Why vendored:** the skill lives in the repository so any tool or person cloning it gets the same rules, and it shows the workflow as part of the portfolio. The owner keeps a generic copy in `~/.agents/skills/` for other projects; update both together.
- **Rejected alternatives:**
  - Handoff files committed to the repository: they need PRs to update (`develop` is protected), clutter the history and accumulate.
  - Local-only handoff files: they cannot be resumed from another machine or by another person.

---

## Backend (phases 3–4)

### D-018 — Java + Spring Boot

- **Status:** Accepted (for phase 3) · 2026-11-29
- **Decision:** Java 25 LTS and Spring Boot 4.x, with Spring Web, Spring Data JPA, Bean Validation and Spring Security. API documented with springdoc-openapi. Tests with JUnit 5 and Testcontainers. Packaged with Docker.

### D-019 — Database

- **Status:** Proposed · 2026-11-29
- **Decision:** PostgreSQL hosted on Neon (free, serverless tier), with versioned migrations using Flyway.

### D-020 — Backend hosting

- **Status:** Proposed · 2026-11-29
- **Decision:** Google Cloud Run (scales to zero) with a GraalVM native image, to start in under 1 s.
- **Alternative:** an Oracle Cloud Always Free VM with Docker. Never sleeps, but the server must be maintained.

### D-021 — Image storage

- **Status:** Proposed · 2026-11-29
- **Decision:** Cloudflare R2 (10 GB free, no egress fees). Images are uploaded with presigned URLs generated by the backend.

### D-022 — Admin authentication

- **Status:** Proposed · 2026-11-29
- **Decision:** Spring Security with OAuth2 Login through GitHub and an allowlist containing only the owner's GitHub user ID. Session in an HttpOnly cookie with CSRF protection.
- **Reason:** no passwords stored, 2FA provided by GitHub, and it showcases Spring Security skills.
- **Alternative:** Cloudflare Access in front of `/admin` and the API (zero auth code).

### D-023 — Admin panel location

- **Status:** Proposed · 2026-11-29
- **Decision:** the admin is a lazy `/admin` route inside the same Angular app, excluded from prerendering and protected by a guard.
- **Reason:** less infrastructure. Real security lives in the backend; the admin chunk being public carries no risk.

---

## Pending

| Topic                  | Options / notes                                                                                                            | When    |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------- | ------- |
| 404 page               | Unknown routes currently fall back to the client-rendered app; add a localized 404 page                                    | Phase 1 |
| Commit scopes          | Common scopes are listed in `AGENTS.md` but not enforced by commitlint; decide whether to enforce a fixed list (see D-030) | Phase 1 |
| Visual identity        | Palette, typography, tone; reference portfolios the owner likes                                                            | Phase 1 |
| Initial project list   | Which projects, screenshots, EN/ES texts                                                                                   | Phase 1 |
| DB translation storage | Translations table vs JSONB (see D-010)                                                                                    | Phase 3 |

---

## Input for AGENTS.md

`AGENTS.md` was written in phase 0 (2026-12-04) from these rules; `CLAUDE.md` only imports it (`@AGENTS.md`) so Claude Code and other agents share one source. Keep this list and `AGENTS.md` in sync.

Rules derived from the decisions above:

- Write everything in English: code, comments, commits, branches, PRs, docs. Spanish only in `es` site content (D-031).
- Never access data from components; always go through `ProjectsRepository` (D-003).
- Any change to the `Project` model is applied at once to the JSON, the types and (in phase 3) the API and the Flyway migration (D-011).
- Every visible string is translated: no hardcoded text in templates; Transloco keys must exist in both `en` and `es` (D-008, D-009).
- Every public route lives under `/:lang/`, must be prerenderable and must set its SEO meta tags, `hreflang` and canonical URL (D-006, D-009).
- The base URL comes from configuration; never hardcode the domain (D-013).
- No server runtime dependencies for the public site (D-004).
- No secrets in the repo (D-025).
- Lint, typecheck, tests and build must pass before opening a PR (D-014, D-016).
- Always use pnpm, never npm or yarn (D-026).
- Always work on a `feature/`, `fix/`, `refactor/` or `docs/` branch created from `develop`. PRs target `develop`; never commit or push directly to `develop` or `main` (D-027).
- Work PRs into `develop` are squash-merged and their title must be a Conventional Commit. `develop` → `main`, `hotfix/**` → `main` and back-merges use merge commits, never squash (D-027).
- Never bump versions, edit `CHANGELOG.md` or create tags by hand: release-please owns them (D-027).
- Commit messages and PR titles follow Conventional Commits (D-030).
- Never use `--no-verify` or skip hooks. If a hook fails, fix the cause (D-028).
- Before committing, pushing or using `gh`, verify that the git identity and the active GitHub account are the owner's **personal** ones (D-029).
- Reply to every AI review comment before resolving it; the review is advisory but its threads must be resolved (D-033).
- Multi-step work follows `.agents/skills/incremental-handoff/SKILL.md`: small PRs, verified and pushed increments, handoff in a `plan` issue and a draft-PR comment. Check open handoffs before starting (D-034).
- Record every new architecture or technology decision in this file.
