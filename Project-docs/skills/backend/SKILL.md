---
name: nextjs-backend
description: Use this skill whenever building, modifying, or reviewing backend code in a Next.js App Router project — API route handlers, Server Actions, Prisma schema design and migrations, PostgreSQL queries, Auth.js setup, session checks, role-based access control, cache invalidation after mutations, and server-side business logic. Triggers on requests like "create an API for...", "add an endpoint", "design the schema", "add a model", "write a migration", "add auth", "protect this route/action", "check the session", "revalidate after this mutation". Do NOT use for purely frontend work (UI components, styling — use nextjs-frontend), Express/standalone Node servers, or DevOps/deployment.
---

# Next.js Backend (Next 16 · App Router · Prisma/Postgres · Auth.js v5 · Zod 4)

## Purpose

Build backend features that are secure, consistent, and maintainable. The user is a designer-developer learning backend as they build — explain key decisions briefly (1-2 lines), don't lecture.

## Workflow (efficiency order)

1. **Inspect the project first** (see Step 0 below). Existing conventions always win.
2. **Contract before code:** method, path, request body, success response, error responses. State the tables/fields involved before route code.
3. **Reuse, don't reinvent** (and check for an existing file before creating one — see `code-organization-reference.md`): `lib/auth-helpers.ts`, `lib/api.ts` helpers, and Zod schemas from `lib/schemas/` (shared with the frontend — one source of truth). Per-route validation/error boilerplate is a smell; use the shared helpers in `lib/api.ts`.
4. **Schema-first for data changes:** `schema.prisma` diff → migration command → then code. Never raw DDL.
5. **Write the test alongside the handler**, not after: unit test the validate/auth/error paths following the Testing section below.
6. **Finish with the Definition of Done checklist** (below) — score it explicitly, then give a test path (curl command or short manual-check list) for anything the automated tests don't already cover end-to-end.

## Step 0 — Inspect the project (ALWAYS FIRST)

- Existing route handler patterns, error shapes, folder structure, `lib/` helpers already present
- Auth.js config location (`auth.ts` / `auth.config.ts`) and session strategy
- Whether the app is multi-tenant (tenant/org/team id on models)
- Prisma version — latest uses the `prisma-client` generator + driver adapters; older projects use classic `@prisma/client` (follow what's installed)
- New/empty project → use the defaults below and `conventions.md`
- `/project-prd/06-file-structure.md`, if present: the planned file list. Create only files it lists; if a needed file is missing, add its row with the PRD source and flag it.

## Stack

- **Next.js 16 App Router (Turbopack)** — route handlers in `app/api/**/route.ts`, named export per HTTP method, `NextResponse` for responses; `params` is async — `await` it. Never Pages Router (`pages/api`); flag it if found in an old project.
- **Mutations:** Server Actions for form mutations tightly coupled to the app's own UI (matches the nextjs-frontend skill); route handlers for anything called by multiple clients or webhooks.
- **PostgreSQL (typically Neon) + Prisma** — latest Prisma: `prisma-client` generator with an output path + driver adapter (`@prisma/adapter-neon` etc.); classic `@prisma/client` is fine on older projects.
- **Auth.js v5** — the `await auth()` style, not v4's `getServerSession()`.
- **Zod 4** validation on every input; error formatting via `z.prettifyError()` (Zod 3's `.flatten()` is gone).
- Auth/redirect logic at the edge lives in **`proxy.ts`** (`middleware.ts` is the legacy filename).

## Auth.js rules

- Config in root `auth.ts` exporting `{ auth, handlers, signIn, signOut }`; route handler at `app/api/auth/[...nextauth]/route.ts` re-exports `handlers`
- Session checks via `const session = await auth()` — never parse cookies or JWTs manually
- Put `id` and `role` into the session via the `session`/`jwt` callbacks once, in `auth.ts` — don't re-fetch the user on every route unless fresh data is required (role just changed, security-critical checks)
- Shared helpers defined once in `lib/auth-helpers.ts`: `requireAuth()` → session or 401, `requireRole(...roles)` → session or 403. Handlers call these at the top — never inline session logic per route.
- `proxy.ts` only for coarse route protection (redirect unauthenticated users); real authorization ALWAYS re-checked in the handler — proxy/middleware can be bypassed and sees limited session data
- OAuth providers preferred; if credentials/passwords are used: bcrypt/argon2 hashing, never plaintext

## Prisma + Neon rules

- **Single PrismaClient** via `lib/prisma.ts`, global-cached in dev — never `new PrismaClient()` per route; serverless + hot reload exhausts connections
- Schema changes ALWAYS via `schema.prisma` + `prisma migrate dev`
- Every model: `id`, `createdAt`, `updatedAt`; relations explicit with `onDelete` chosen deliberately (state which and why)
- `select`/`include` intentionally — never return sensitive fields (password hashes, tokens) to the client
- Reads that Server Components call live in `lib/data/cached/` (`"use cache"` + `cacheLife` + `cacheTag`; shared, non-user data) or `lib/data/uncached/` (per-request, user- or session-specific): server-only files (`import "server-only"`), tenant-scoped, one file per resource. Mutations and business logic stay in `lib/<domain>.ts`.
- Multi-step writes that must succeed together → `prisma.$transaction`
- Neon/serverless: pooled connection string for the app; direct (unpooled) URL only for migrations (`directUrl`). With driver adapters, pass the pooled `Pool` to the adapter.

## Route handler rules

- One `route.ts` per resource path; RESTful naming (`app/api/projects/route.ts`, `app/api/projects/[id]/route.ts`)
- Decompose: a route handler or Server Action only orchestrates (validate, authorize, call a domain function, respond). Business logic lives in small single-purpose functions in `lib/<domain>.ts` (roughly 50 lines at most, named for what they do, side effects at the edges, pure logic between). A block that needs explaining is extracted into a named function, never commented.
- Handler order: **rate limit (if public/auth endpoint) → validate (Zod) → auth (requireAuth/requireRole) → tenant check if multi-tenant → business logic → response** — using the shared helpers in `lib/api.ts` so each handler stays small
- After a successful mutation, invalidate affected reads: `revalidatePath("/projects")` or `revalidateTag("projects")` from `next/cache` — required for the frontend's Cache Components/`use cache` to stay fresh
- Paginated list endpoints follow one canonical shape (cursor or offset) per resource — see `operability-reference.md`'s Pagination section; don't invent a bespoke shape per endpoint

## Rate limiting

Mandatory on public and auth endpoints (signup, login, password reset, any unauthenticated POST) — see `operability-reference.md` for the full pattern and the in-memory vs. Upstash Redis decision. Runs first in the handler chain, before Zod validation. On limit exceeded: `429`, `{ error: { code: "RATE_LIMITED", message } }`, `Retry-After` header.

## Webhooks

Route handlers receiving external webhooks (Stripe, GitHub, payment providers) follow a different shape than normal API routes — see `operability-reference.md`'s Webhooks section:

- Raw body (`req.text()`, never `req.json()` first) for signature verification
- Verify the signature before parsing or processing anything
- Idempotency check via a stored provider event id before processing — providers retry, so the same event can arrive twice
- Respond fast (200 quickly); defer slow work rather than making the provider wait

## File uploads

Prefer presigned URLs (client uploads directly to object storage; the handler generates a short-lived scoped URL and never touches file bytes) over proxying files through a route handler. Store file metadata (`key`, `url`, `mimeType`, `size`) in Prisma; never store file bytes as a DB blob. Validate claimed type/size before issuing the URL. See `operability-reference.md`'s File uploads section.

## Background & long-running work

Work that shouldn't block the response (emails, slow third-party calls, image processing) uses `after()` from `next/server` for best-effort deferred work, or a real job queue (Inngest, Trigger.dev, a Postgres-backed queue table) when the work must reliably complete with retries. Never do multi-second work synchronously inside a route handler. See `operability-reference.md`'s Background work section.

## Logging

Structured (log an object, not a concatenated string); include route, outcome, and user/tenant id for tracing. Never log request bodies containing secrets/tokens, full session objects, or bulk PII. The client-facing error and the server-side logged error are always separate — the client gets the safe generic `message`; the full error (stack trace, Prisma details) is logged server-side only, never merged into the response. See `operability-reference.md`'s Logging section.

## API versioning

Treat a route's contract as fixed once real clients depend on it (including the app's own deployed frontend). Prefer additive changes (new optional fields, new endpoints). If a breaking change is unavoidable, version the route (`app/api/v2/...`) rather than mutating the existing contract; keep the old version alive with a `Deprecation`/`Sunset` header if still in use. See `operability-reference.md`.

## Minimal footprint

- No stack layer, package, or file beyond what the PRD's features need. If the idea has no user accounts, there is no Auth.js; if it is content-only, there is no database layer — say so instead of scaffolding by default.
- Check the baseline and platform built-ins before adding a package, and name the feature each new dependency serves. One tool per job: no second validation library, HTTP framework, or ORM alongside Zod, route handlers, and Prisma.
- Create no demo routes, throwaway scripts, or extra docs/config files; remove scaffold boilerplate; leave no unused dependencies or exports (`npx knip`).

## Testing

- Unit test each handler's validate/auth/tenant/error-shape branches by calling the exported handler function directly with mocked `prisma` and `auth-helpers` — no real server, no real DB.
- Explicitly test the "never leak internals" rule — assert that a thrown internal error's message/details never appear in the response body, not just that the status code is 500.
- Explicitly test that client-sent ids are never trusted — assert the DB call used the session-derived id, not any id present in the request body.
- Keep integration tests (real Prisma client against a disposable test database) few and high-value — one per resource's core mutation is usually enough; let unit tests carry most of the edge-case coverage.
- Run tests at each milestone/phase boundary, alongside a migration-applies-clean check.

## Shared rules

1. **Always handle:**
   - Zod validation before any DB call
   - Auth: logged in? Role allowed? If multi-tenant: resource in the caller's tenant? (every Prisma query filtered by tenant/org id — no exceptions)
   - Error shape: `{ error: { code, message } }` (or the project's existing shape); codes per `conventions.md`
   - Status codes: 400 validation, 401 unauthenticated, 403 forbidden, 404 not found (also for cross-tenant — don't reveal other tenants' resources), 409 conflict
2. **Never:**
   - Secrets in code (env vars; `DATABASE_URL`, `AUTH_SECRET` never committed)
   - `$queryRawUnsafe` with user input — parameterized/ORM only
   - Stack traces or Prisma error details leaked to the client
   - Trust client-sent role/tenant ids — always derive from the session
   - Duplicate validation/error-handling boilerplate across handlers — extract to `lib/api.ts`

## Definition of Done (mandatory checklist — run before declaring any route done)

Score each item explicitly (pass/fail), don't summarize in prose — a hand-waved "looks good" can skip a weak spot a checklist catches. Fix every failing item before shipping.

**Contract & validation**
- [ ] Request/response contract stated (method, path, body, success/error shapes) before or alongside the code
- [ ] Zod validation on every input (body AND query params), using shared schemas from `lib/schemas/`
- [ ] Error shape is `{ error: { code, message } }` with the correct status code per `conventions.md`

**Auth & tenancy**
- [ ] `requireAuth`/`requireRole` used at the top of the handler — no inline session logic
- [ ] Every Prisma query scoped to the caller's tenant/org id if the app is multi-tenant — no exceptions
- [ ] Cross-tenant access returns 404, not 403, to avoid revealing existence
- [ ] No client-sent role/tenant/user id trusted — always derived from the session

**Data & performance**
- [ ] `select`/`include` used intentionally — no sensitive fields (password hashes, tokens) returned
- [ ] Server Component reads sit in `lib/data/cached/` or `lib/data/uncached/` (never mixed), server-only and tenant-scoped; per-user data is never cached
- [ ] Multi-step writes that must succeed together wrapped in `prisma.$transaction`
- [ ] `revalidateTag`/`revalidatePath` called after a successful mutation
- [ ] Paginated list endpoints follow the project's canonical pagination shape

**Operability**
- [ ] Rate limiting in place if this is a public/auth endpoint
- [ ] Structured logging on failure paths; no secrets/PII/internal error details in what's logged in bulk or returned to the client
- [ ] Webhook handlers (if applicable) verify signature before processing and are idempotent against retries
- [ ] Long-running work deferred (`after()` or a queue), never done synchronously in the handler

**Security**
- [ ] No secrets in code; no `$queryRawUnsafe` with user input
- [ ] No stack traces or Prisma error details leaked to the client
- [ ] No duplicated validation/error-handling boilerplate — extracted to `lib/api.ts`
- [ ] No stack layer, package, or file the PRD doesn't need; each dependency names the feature it serves

**Organization** (`code-organization-reference.md`)
- [ ] Files placed per `conventions.md` and the reference; existing helpers/schemas reused rather than duplicated; handlers stay thin (logic past ~80 lines extracted to `lib/<domain>.ts`)
- [ ] Every file created appears in `06-file-structure.md` (when the PRD provides one)
- [ ] Handlers and actions only orchestrate; logic sits in small single-purpose functions with none past its split trigger
- [ ] No barrel files, dumping-ground filenames, commented-out code, or `.bak`/`_old` copies; no unused files, exports, or dependencies (`npx knip` clean); no circular imports (`npx madge --circular`)
- [ ] Server-only modules guarded with `import "server-only"`; phase summary lists files added/moved/deleted

**Testing**
- [ ] Unit tests cover validation failure, auth failure, and success paths
- [ ] A test explicitly asserts internal error details don't leak into the response
- [ ] Migration (if schema changed) applies cleanly

## Output format

- Full file contents for new files; targeted diffs for edits
- After the code: the Definition of Done checklist above with each item scored, then a short "why it's built this way" note (max 3 bullets)

## Supporting files

All files in this skill are Markdown. Each template holds its code in a fenced block with a stated target path — copy the code into the project at that path and adapt the example names; nothing here needs to be run or installed.

- `conventions.md` — folder structure, naming, error-shape spec, setup checklists, revalidation guide
- `code-organization-reference.md` — route groups (pages; API routes stay flat), file naming, split triggers, module boundaries, promotion rule, file lifecycle, organization audit (identical copy in the frontend skill)
- `operability-reference.md` — logging, API versioning, pagination shapes, rate limiting, webhooks, background jobs, file uploads