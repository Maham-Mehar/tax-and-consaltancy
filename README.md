# AccuTax

Scalable Next.js full-stack monorepo for tax filing, business registration, and compliance.

## Structure

| Path | Purpose |
|------|---------|
| `apps/website` | Customer site — `:3000` |
| `apps/admin` | Admin panel — `:3001` |
| `packages/backend` | Shared server-only business logic |
| `packages/database` | PostgreSQL + Prisma |
| `packages/validation` | Zod schemas |
| `packages/types` | Shared types & service catalog |

See [docs/architecture/folder-structure.md](docs/architecture/folder-structure.md).

## Commands

```bash
npm install
cp .env.example .env.local   # set ACCUTAX_DATABASE_URL, AUTH_SECRET

npm run db:generate
npm run db:push              # from packages/database when DB is up
npm run db:seed

npm run dev:website          # http://localhost:3000
npm run dev:admin            # http://localhost:3001

npm run test                 # Vitest (root)
npm run e2e:website
npm run e2e:admin
npm run build
```

## Stack

Next.js 16 · React 19 · TypeScript · Tailwind 4 · PostgreSQL · Prisma · Zod · Vitest · Playwright

## Core services

1. FBR Tax Filing  
2. NTN Registration  
3. SECP Company Registration  
4. Sole Proprietorship Registration  
5. AOP / Partnership Registration  
6. DNFBP & AML Compliance  