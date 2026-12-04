# Conventions Reference

Defaults for new projects. Existing project conventions always win over these.

For file naming, size triggers, module boundaries, the promotion rule, and cleanup, see `code-organization-reference.md`.

## Folder structure

```
app/
  api/
    auth/[...nextauth]/route.ts   # re-exports handlers from auth.ts
    <resource>/route.ts           # collection: GET (list), POST (create)
    <resource>/[id]/route.ts      # item: GET, PATCH, DELETE
auth.ts                           # Auth.js v5 config: { auth, handlers, signIn, signOut }
proxy.ts                          # coarse redirect-only protection (middleware.ts = legacy name)
lib/
  prisma.ts                       # PrismaClient singleton
  auth-helpers.ts                 # requireAuth / requireRole
  api.ts                          # parseBody / parseQuery / apiError (shared plumbing)
  schemas/                        # Zod schemas SHARED with the frontend (one source of truth)
  <domain>.ts                     # business logic too big for a handler
  data/cached/  data/uncached/    # server-only reads that Server Components call; business logic stays in <domain>.ts
prisma/
  schema.prisma
  migrations/
```

API routes stay flat by resource under `app/api/` — route groups `(group)` are for page routes (see `code-organization-reference.md`).

## Naming

- Routes: plural resource nouns, kebab-case (`/api/projects`, `/api/team-members`)
- Prisma models: PascalCase singular (`Project`, `TeamMember`); fields camelCase
- Zod schemas: `<action><Resource>Schema` (`createProjectSchema`, `updateProjectSchema`)
- Env vars: SCREAMING_SNAKE (`DATABASE_URL`, `DIRECT_URL`, `AUTH_SECRET`)

## Zod 4 notes

- Format validation errors for clients with `z.prettifyError(err)` —
  Zod 3's `error.flatten()` no longer exists.
- Keep schemas in `lib/schemas/<resource>.ts`, named
  `<action><Resource>Schema`, imported by BOTH route handlers/Server Actions
  and the frontend forms — one source of truth.
- Validate query strings too (`parseQuery` in `lib/api.ts`) — pagination,
  filters, and `id` params are user input as well.

## Revalidation after mutations

Next's caches (including Cache Components / `"use cache"` on the frontend)
only stay fresh if mutations invalidate them:

- After writes: `revalidateTag("<resource>")` (preferred — tag every read of
  that resource with the same tag) or `revalidatePath("/projects")`.
- Do this inside the Server Action / route handler, right after the write
  succeeds, before building the response.
- Pick stable, resource-level tag names ("projects", "leases"); don't tag
  per-row unless reads genuinely need that granularity.

## Error shape (all non-2xx responses)

```json
{ "error": { "code": "MACHINE_READABLE_CODE", "message": "Human-readable message." } }
```

Codes: `VALIDATION` (400), `UNAUTHENTICATED` (401), `FORBIDDEN` (403),
`NOT_FOUND` (404), `CONFLICT` (409), `INTERNAL` (500).

## Auth.js v5 setup checklist (new project)

1. `npm install next-auth@beta` (v5)
2. Create root `auth.ts` with providers + `session`/`jwt` callbacks that put
   `user.id` and `user.role` on the session
3. `app/api/auth/[...nextauth]/route.ts`:
   `export { GET, POST } from "@/auth"` (or re-export `handlers`)
4. Set `AUTH_SECRET` in `.env.local` (`npx auth secret`)
5. Optional `proxy.ts` for coarse redirects — real checks stay in handlers
   (`middleware.ts` is the legacy filename; rename if found)
6. Create `lib/auth-helpers.ts` (`requireAuth` / `requireRole`) and `lib/api.ts` (`parseBody` / `parseQuery` / `apiError`)

## Prisma + Neon setup checklist (new project)

Latest Prisma uses the `prisma-client` generator (client code generated into
your repo) plus a driver adapter; classic `@prisma/client` still works and is
what most existing projects use — match the project.

1. `npm install prisma @prisma/client` then `npx prisma init`
   (latest Prisma: add the driver adapter, e.g. `npm install @prisma/adapter-neon @neondatabase/serverless`)
2. Datasource block with both URLs:

   ```prisma
   datasource db {
     provider  = "postgresql"
     url       = env("DATABASE_URL")    // pooled (app runtime)
     directUrl = env("DIRECT_URL")      // unpooled (migrations)
   }
   ```

3. Create `lib/prisma.ts` (the global-cached PrismaClient singleton)
4. Every model gets:

   ```prisma
   id        String   @id @default(cuid())
   createdAt DateTime @default(now())
   updatedAt DateTime @updatedAt
   ```

5. Migrate with `npx prisma migrate dev --name <change-description>`

## Status code quick reference

| Situation | Status |
|---|---|
| Body/params fail Zod | 400 |
| No session | 401 |
| Session, but wrong role / other tenant | 403 |
| Resource doesn't exist (or exists in another tenant — don't reveal which) | 404 |
| Unique constraint hit (e.g., duplicate email) | 409 |
| Unexpected server error | 500 |

Tenant-safety note: for cross-tenant access, prefer returning 404 over 403 so
you don't leak the existence of other tenants' resources.
