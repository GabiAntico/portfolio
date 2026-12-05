# Portfolio

Personal portfolio of Gabriel Antico: a bilingual (English/Spanish) static site that showcases my projects.

## Stack

- **Frontend:** Angular 22 (standalone, signals, zoneless), prerendered to static HTML with `@angular/ssr`
- **Styling:** Tailwind CSS v4
- **i18n:** Transloco, locale in the URL (`/en`, `/es`)
- **Tooling:** pnpm workspaces, ESLint, Prettier, Vitest, Husky, commitlint
- **Hosting:** Cloudflare Pages
- **Planned:** Java 25 + Spring Boot backend and an admin panel (see the roadmap)

## Getting started

Requirements: Node 24 (see `.nvmrc`) and pnpm 11 (`corepack enable pnpm`).

```sh
pnpm install
pnpm start        # dev server at http://localhost:4200
```

| Command          | What it does                                                          |
| ---------------- | --------------------------------------------------------------------- |
| `pnpm start`     | Dev server                                                            |
| `pnpm build`     | Production build with prerendering (`frontend/dist/frontend/browser`) |
| `pnpm test`      | Unit tests (Vitest)                                                   |
| `pnpm lint`      | ESLint                                                                |
| `pnpm typecheck` | TypeScript type check                                                 |
| `pnpm format`    | Format with Prettier                                                  |

## Documentation

- [`AGENTS.md`](AGENTS.md): workflow and conventions for contributors and AI agents
- [`docs/DECISIONS.md`](docs/DECISIONS.md): architecture and technology decision log
