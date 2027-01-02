# AGENTS.md

Multi-tenant gym SaaS frontend: Next.js 16 App Router, React 19, Tailwind 4, shadcn/ui, NextAuth 4. Backend: Spring Boot (separate repo, `Feezca/gym-management-saas-be`). UI copy and domain terms are in Spanish.

## Commands
- `npm run dev` (webpack on purpose, not Turbopack)
- `npm run check`: type check, the only verification (no tests). Run it after changing code.
- `npm run build` ignores type errors. `npm run lint` is broken (no ESLint).

## Read only what the task needs
- Search (`rg`) before opening files. Read line ranges in large files.
- Never read `package-lock.json`, `.next/`, `node_modules/`.
- `components/table/enetable.tsx` (2000+ lines, to be replaced): never read it whole.
- `docs/` and `auditoria-gym-strong-frontend.md` (Spanish; known bugs and roadmap): search for the section, don't read it all.

## Direction
- Screens are being rebuilt from Stitch designs (`docs/stitch/`). Don't polish old screens.
- New code goes in `features/<domain>/{api,actions,schema,types}.ts` + `components/`; shared pieces in `components/shared/`, primitives in `components/ui/`.
- Server Components by default. `@/*` is the repo root.

## Gotchas
- Next 16: `params` and `searchParams` are Promises.
- Spring pages return `content`, `totalElements`, `number` (old code expects other names).
- Enum values from the backend are UPPERCASE.
- The backend resolves the tenant from the authenticated user, not from frontend headers.
- Env vars (`.env.local`): `API_URL`, `NEXT_PUBLIC_API_URL`, `NEXTAUTH_URL`, `NEXTAUTH_SECRET`.
