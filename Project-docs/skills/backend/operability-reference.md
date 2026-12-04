# Operability Reference

Logging, API evolution, and background work — the concerns that show up once a route is live and being depended on, not just when it's first written.

## Logging & observability

- **Structured, not string-concatenated.** Log an object, not a sentence: `console.error({ route: "POST /api/projects", userId, err })`, not `console.error("Error creating project: " + err)`. Structured logs are greppable and parseable by log aggregators (Vercel's log drains, Axiom, Datadog) without regex.
- **What to log:** the route/action, the outcome (success/failure), the user/tenant id (for tracing, never for display), and — on failure — the error object itself server-side.
- **What to never log:** request bodies containing passwords/tokens/secrets, full session objects, PII beyond what's needed to trace an issue (an id is usually enough; avoid logging email/name/address in bulk).
- **Correlation across a request:** for multi-step handlers (validate → auth → external API call → DB write), a single request-scoped id (generate with `crypto.randomUUID()` at the top of the handler, include it in every log line for that request) makes it possible to trace one request through logs even under concurrent traffic.
- **Client-facing vs. server-facing errors stay separate.** The client gets `{ error: { code, message } }` with a safe, generic `message`. The full error (stack trace, Prisma error code, external API response body) is logged server-side only — never merge the two.
- **Log levels matter for signal-to-noise:** `console.error` for actual failures needing attention; `console.warn` for recoverable/expected edge cases (e.g., a webhook retry, a rate limit hit); avoid `console.log` in shipped handlers — it's noise in production log streams.

## API versioning & evolving contracts

Once a route has real clients (the app's own frontend counts once it's deployed), treat its request/response shape as a contract:

- **Prefer additive, backward-compatible changes:** add a new optional field, add a new endpoint — don't remove or rename an existing field/endpoint a client may still call.
- **If a breaking change is unavoidable:** version the route (`app/api/v2/projects/route.ts`) rather than mutating `v1`'s contract underneath existing callers. Keep `v1` alive with a deprecation window if any client still depends on it.
- **Deprecation, when needed:** return the deprecated response as normal, but add a response header (`Deprecation: true` or `Sunset: <date>`) so callers can detect it programmatically rather than being surprised when it's removed.
- **Internal-only APIs** (route handlers called exclusively by this project's own frontend, deployed together) have more freedom — a same-repo frontend change can ship alongside a backend change in one deploy. Reserve strict versioning discipline for routes with external/third-party/webhook callers.

## Pagination

Standardize on one shape so the frontend (see the `nextjs-frontend` skill's responsive reference) always knows what to expect from any paginated list endpoint.

**Cursor-based (preferred for most lists — stable under concurrent inserts/deletes):**

```ts
// GET /api/projects?cursor=<id>&limit=20
// Response:
{
  "data": [ /* items */ ],
  "nextCursor": "clx1y2z3..." // null when there are no more pages
}
```

```ts
const items = await prisma.project.findMany({
  take: limit + 1, // fetch one extra to know if there's a next page
  ...(cursor && { cursor: { id: cursor }, skip: 1 }),
  orderBy: { createdAt: "desc" },
});
const hasMore = items.length > limit;
const data = hasMore ? items.slice(0, limit) : items;
const nextCursor = hasMore ? data[data.length - 1].id : null;
```

**Offset-based (acceptable for small, rarely-changing collections, or when the client needs "page 4 of 10" style UI):**

```ts
// GET /api/projects?page=1&limit=20
// Response:
{
  "data": [ /* items */ ],
  "page": 1,
  "limit": 20,
  "total": 143,
  "totalPages": 8
}
```

Pick one style per resource and keep it consistent — don't mix cursor and offset shapes across similar list endpoints in the same project. Validate `limit`/`page`/`cursor` with Zod like any other query input (per `conventions.md`'s `parseQuery`); cap `limit` server-side (e.g., max 100) regardless of what the client requests.

## Rate limiting

Required on public and auth endpoints (signup, login, password reset, any unauthenticated POST) per the security baseline — these are the routes most exposed to abuse (credential stuffing, spam signups).

- **Single-instance/dev-friendly:** an in-memory token-bucket or fixed-window counter keyed by IP (or by email for auth endpoints specifically) — fine for early-stage projects on a single server instance, but resets on redeploy and doesn't share state across serverless instances.
- **Production/serverless-correct:** a shared store all instances can read/write — Upstash Redis (`@upstash/ratelimit` + `@upstash/redis`) is the common Vercel-ecosystem choice; sliding-window or token-bucket algorithm, keyed by IP and/or user id depending on the route.
- **Where it plugs into the handler chain:** rate-limit check happens first, before Zod validation — a flood of malformed requests shouldn't even reach validation logic:

```
rate limit check → validate (Zod) → auth → tenant check → business logic → response
```

- **Response on limit exceeded:** `429` status, `{ error: { code: "RATE_LIMITED", message: "Too many requests. Try again shortly." } }`, and a `Retry-After` header with the seconds until the window resets.
- Scope limits to the route's actual risk: a login endpoint might allow 5 attempts per 15 minutes per email; a general authenticated API might allow a much higher per-user ceiling primarily to catch runaway client bugs, not abuse.

## Webhooks

Route handlers receiving webhooks (Stripe, GitHub, a payment provider, etc.) have a different shape than normal API routes — the caller isn't the app's own frontend, and the request must be verified as genuinely from the claimed source.

- **Raw body access required for signature verification** — most providers sign the raw, unparsed request body; Next's route handlers give you this via `await req.text()` (don't call `req.json()` first, which consumes the stream and can alter whitespace the signature was computed against).
- **Verify the signature before doing anything else** — before parsing the payload into a usable shape, before any DB call. An unverified webhook is untrusted input from the public internet, full stop.
- **Idempotency:** webhook providers retry on timeout/non-2xx, so the same event can arrive more than once. Store the provider's event id and check for it before processing (`@@unique` constraint on `providerId` + a `try/catch` on the insert, or an explicit `findUnique` check) so a retry doesn't double-process (e.g., granting a purchase twice).
- **Respond fast, defer slow work:** acknowledge receipt (200) quickly; if the actual processing is slow (sending emails, calling other services), hand off to a background job (see below) rather than making the provider wait and potentially retry due to timeout.
- **Never trust payload fields for authorization** — a webhook's `userId`/`customerId` field should be looked up against your own records to confirm it corresponds to a real, expected entity; don't act on it blindly.


## Background / long-running work

When a request needs work that shouldn't block the response — sending an email, processing an uploaded image, calling a slow third-party API, generating a report:

- **`after()` from `next/server`** — for work that should happen after the response is sent but doesn't need to survive the serverless function's lifecycle ending immediately (best-effort logging, analytics events, a non-critical notification):

```ts
import { after } from "next/server";

export async function POST(req: NextRequest) {
  // ... validate, auth, create the resource, build the response ...
  after(() => {
    sendWelcomeEmail(user.email); // runs after response is sent
  });
  return NextResponse.json(result, { status: 201 });
}
```

- **A real job queue** — for work that must reliably complete even if it's slow, needs retries on failure, or needs to be observable/re-runnable (image processing, report generation, billing operations): a queue service (Inngest, Trigger.dev, or a Postgres-backed queue table processed by a cron/worker) rather than fire-and-forget. Don't reach for a queue prematurely — `after()` covers most "don't block the response" needs; reach for a queue when failure needs to be retried or tracked, not just when something is slow.
- **Never** do genuinely long-running work (minutes, not seconds) synchronously inside a route handler — serverless functions have execution time limits, and the client's connection may time out regardless.

## File uploads

- **Prefer presigned URLs over proxying the file through the route handler** — the client uploads directly to storage (S3, R2, Vercel Blob) using a short-lived presigned URL your backend generates; the handler never touches the file bytes, avoiding serverless body-size limits and unnecessary bandwidth through your own server.

```ts
// POST /api/uploads/presign
// 1. Validate + auth as normal.
// 2. Validate the claimed file type/size against an allowlist BEFORE issuing a URL.
// 3. Generate a presigned PUT URL scoped to one key, short expiry (e.g., 5 min).
// 4. Return { uploadUrl, fileKey } — client PUTs the file directly to uploadUrl.
// 5. A separate endpoint (or the same one, called after upload) records
//    the fileKey + metadata in Prisma once the client confirms upload succeeded.
```

- **Validate before issuing the URL, and re-validate on confirm** — check content-type/size claims client-side intent matches, but treat the confirm step as the source of truth (don't trust the client's self-reported size without a storage-side check where the provider supports it).
- **Store metadata, not files, in Postgres** — a `File` model with `key`, `url`, `mimeType`, `size`, `uploadedById`, `createdAt`; the actual bytes live in object storage, never as a DB blob.
- **Small, low-frequency uploads** (an avatar, a small document) can go through a normal route handler with `req.formData()` if presigned URLs are overkill for the project's scale — but set an explicit size limit and validate `mimeType` against an allowlist either way.
