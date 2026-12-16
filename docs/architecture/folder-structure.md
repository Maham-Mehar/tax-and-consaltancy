# AccuTax monorepo structure

Full-stack **Next.js** monorepo: two apps, shared backend packages, PostgreSQL via **Prisma**.

```text
accutax/
├── apps/
│   ├── website/          # Customer site (:3000) — public, auth, dashboard, APIs
│   └── admin/            # Admin panel (:3001) — /admin/*, admin APIs
├── packages/
│   ├── backend/          # Server-only domain + use cases (shared)
│   ├── database/         # Prisma schema, client, seed
│   ├── validation/       # Zod schemas
│   ├── types/            # Service catalog & shared TS types
│   ├── api-contracts/    # API response shapes
│   ├── ui/               # Shared React UI (PageShell, …)
│   └── config/
├── tests/                # Vitest (unit/integration)
├── docs/architecture/
└── .github/workflows/    # CI
```

## Boundaries

| Layer | Package / app | Notes |
|-------|----------------|-------|
| UI routes | `apps/*/src/app` | Thin pages & Route Handlers |
| HTTP helpers | `apps/*/src/lib/http.ts` | `jsonOk` / `jsonError` |
| Business logic | `@accutax/backend` | `server-only` |
| Database | `@accutax/database` | Prisma — never import from client components |
| Validation | `@accutax/validation` | Zod — safe for forms & API |

## Six services

Workflow modules live under `packages/backend/src/modules/`:

- `tax-services/fbr-tax-filing`
- `business-registration/*` (NTN, SECP, sole prop, AOP)
- `compliance/dnbfb-aml-compliance`

Canonical slugs: `@accutax/types`.