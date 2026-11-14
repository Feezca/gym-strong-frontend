# AGENTS.md

Next.js 16 (App Router) frontend for a gym management system. Talks to a Spring Boot backend. UI copy and domain terms are Spanish (`socios`, `staff`, `rutinas`).

## Commands

- `npm install` then `npm run dev` — dev server uses `next dev --webpack`; Turbopack is intentionally not used.
- `npm run build` / `npm start`
- `npx tsc --noEmit` — the only meaningful verification. There are **no tests** and no test runner.
- `npm run lint` is broken: no ESLint dependency or config exists. Do not rely on it; use `tsc` + careful review.
- `next.config.mjs` sets `typescript.ignoreBuildErrors`, so `npm run build` will NOT catch type errors.
- `tsc` reports pre-existing errors only inside generated `.next/dev/types` (Next 16 `params`/`searchParams` Promise typing). Ignore errors under `.next/`; source files currently pass.

## Environment

`.env.local` (gitignored) requires: `API_URL` (Spring backend, defaults to `http://localhost:8080`), `NEXT_PUBLIC_API_URL`, `NEXTAUTH_URL`, `NEXTAUTH_SECRET`.

## Architecture

- All backend HTTP goes through server actions in `app/base/lib/client/base.ts` (`"use server"`): `get`, `post`, `put`, `del`, `serverFetch`. They build on `fetchWithAuth` (`lib/actions.ts`), which injects the Bearer token from the NextAuth session and the `x-uuid` workplace cookie.
- Server components call those helpers directly (e.g. `app/(admin)/admin/members/page.tsx`); client components can also call them (see `FormBuilder`).
- `app/api/proxy/[...path]/route.ts` is a separate raw passthrough proxy. Do not confuse it with the server-action client above.
- Route groups: `app/(public)`, `app/(admin)`, `app/(trainer)`, `app/(member)`. `middleware.ts` protects `/admin`, `/trainer`, `/member` via NextAuth.
- Auth: NextAuth v4 credentials provider posts to Spring `/api/auth/login`; JWT session carries `accessToken`, `role`, `refreshToken` (`lib/auth.ts`, `lib/actions.ts`). Root `/` redirects to `/login`.
- `@/*` maps to the repo root (`tsconfig.json`).

## Conventions

- shadcn/ui "new-york" style; add primitives to `components/ui`. Tailwind v4 via `@tailwindcss/postcss` (no `tailwind.config`); theme tokens live in `app/globals.css`.
- Generic forms use `components/form-builder.tsx` + `FieldDef` types in `components/types-form.ts`. Date fields are converted on submit to local `yyyy-mm-ddTHH:mm:ss` (accepts native `yyyy-mm-dd` and `dd-mm-yyyy`).
- Tables use `components/table/enetable.tsx` with `EneCellDef`; list pages receive paginated `ServerPage<T>` from the backend.
- Backend payload/response types live in `app/base/models/base-definitions.ts`; domain models in `lib/types.ts`.
- `FormBuilder` builds Tailwind classes via interpolation (`grid-cols-${columns}`, `col-span-${span}`); these classes are not statically detected by Tailwind v4, so verify layout classes exist before relying on them.

## Repo notes

- README states the repo is auto-synced from v0.app deployments; avoid assuming local git history is the source of truth.
- No CI workflows (`.github` is effectively empty).
