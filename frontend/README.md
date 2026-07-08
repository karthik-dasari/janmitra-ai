# JanMitra AI — Frontend

The web frontend for **JanMitra AI – The AI OS for Governance**. Next.js 15 (App Router),
React 19, TypeScript strict, Tailwind CSS v4.

## Quick start

```bash
cp .env.example .env.local
npm install
npm run dev        # http://localhost:3000
```

## Scripts

| Script              | Purpose                         |
| ------------------- | ------------------------------- |
| `npm run dev`       | Dev server                      |
| `npm run build`     | Production build                |
| `npm run lint`      | ESLint (zero warnings enforced) |
| `npm run typecheck` | `tsc --noEmit`                  |
| `npm test`          | Vitest unit tests               |
| `npm run test:e2e`  | Playwright end-to-end tests     |
| `npm run format`    | Prettier                        |

## Architecture

Feature-based modules under `src/modules/*` (see [src/modules/README.md](src/modules/README.md)),
composed into routes in `src/app`. Shared infrastructure:

```
src/
  app/          Routes only — thin composition of modules
    (marketing)/  Public site (landing)
    (auth)/       Login & auth flows
    (portals)/    Citizen / Representative / Department / Admin / AI / Settings / Profile
  components/   Shared presentational components (ui, common, layouts, forms, charts, maps, tables)
  modules/      Independent feature modules
  services/     Network layer (axios client, interceptors, token refresh) + domain services
  store/        Global Zustand stores (auth, sidebar, notifications, preferences)
  providers/    Root providers (theme, query, auth, intl, toast, error boundary)
  hooks/        Shared hooks
  i18n/ locales/  next-intl configuration + message catalogs (en, hi)
  config/ constants/ types/ utils/ lib/ styles/ assets/
```

### Conventions

- **Design tokens** live in `src/styles/globals.css` (Tailwind v4 `@theme`), ported from the
  Stitch "Markdown Design System". Light/dark themes switch via `next-themes` (`class` strategy).
- **No `any`**, no default exports outside `src/app`, absolute imports via `@/*`, barrel
  exports per folder.
- **Auth**: access token in memory only; refresh token in an httpOnly cookie. The axios
  client single-flights refresh on 401 and retries transient 5xx with backoff.
- **Routing guards**: `src/middleware.ts` redirects unauthenticated visits to protected
  portals to `/login`.
