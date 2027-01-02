---
paths:
  - "lib/**/*.ts"
  - "app/base/**/*.ts"
  - "features/**/{api,actions,types,schema}.ts"
---
# Data and auth
- Current client (to be replaced): `app/base/lib/client/base.ts` on top of `lib/actions.ts`. `app/api/proxy` is unused.
- New code: `server-only` fetch functions plus one specific server action per mutation. Never expose a generic path-taking action.
- Validate input with Zod. Never send `accessToken` to the client.
- Check the backend DTO before typing a payload; don't guess field names.
