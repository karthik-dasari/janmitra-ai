# Feature Modules

Every domain area lives in its own module and is **independent**: a module may import
from `@/components`, `@/lib`, `@/services`, `@/store`, `@/hooks`, `@/types` — but never
from another module. Cross-module composition happens only in `src/app` routes.

## Canonical module layout

```
modules/<name>/
  components/   UI owned by this feature
  hooks/        Feature-specific hooks (TanStack Query wrappers etc.)
  services/     Business logic
  api/          Endpoint definitions calling @/services/http
  types/        Feature domain types
  schemas/      Zod schemas (forms + API validation)
  constants/    Static content, enums, config
  store/        Zustand slices scoped to the feature
  utils/        Pure helpers
  index.ts      Public API of the module — import ONLY from here
```

Create folders lazily — only when the module actually needs them (see `landing/` as the
reference implementation). Empty scaffolding is noise.

## Modules

| Module           | Purpose                                     | Status     |
| ---------------- | ------------------------------------------- | ---------- |
| `landing`        | Public marketing site                       | ✅ Active  |
| `auth`           | Login, session, RBAC                        | 🔜 Planned |
| `citizen`        | Citizen portal (issues, feedback, tracking) | 🔜 Planned |
| `representative` | Elected-representative dashboard            | 🔜 Planned |
| `department`     | Government department operations            | 🔜 Planned |
| `admin`          | Platform administration                     | 🔜 Planned |
| `ai`             | AI workspace (assistant, recommendations)   | 🔜 Planned |
| `analytics`      | Charts, reports, KPI dashboards             | 🔜 Planned |
| `notifications`  | In-app notification center                  | 🔜 Planned |
| `settings`       | User & org settings                         | 🔜 Planned |
