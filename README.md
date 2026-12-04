# RS — Rahul Singhadiya's Portfolio

RS is a database-driven developer portfolio and private admin dashboard for Rahul Singhadiya. Recruiters and clients can inspect live-checked projects, background, and contact links, while the site owner edits all content, uploads images and a resume PDF, and exports data as JSON.

## Prerequisites

- Node.js 24+ and npm 11+
- Neon PostgreSQL database (pooled and direct URLs)
- GitHub OAuth App (for owner sign-in)
- Cloudinary account (for avatar, project images, and resume PDF)

## Setup

Install dependencies:

```bash
npm install
```

Copy `.env.example` to `.env` and fill in every variable:

| Variable | Purpose | Where to get it |
|---|---|---|
| `DATABASE_URL` | Pooled Postgres runtime URL | Neon Console (`-pooler` host) |
| `DIRECT_URL` | Unpooled Postgres URL for migrations | Neon Console (direct host) |
| `BETTER_AUTH_SECRET` | Session signing secret | `openssl rand -base64 32` |
| `BETTER_AUTH_URL` | Canonical app URL (`http://localhost:3000` locally) | Deployment domain or localhost |
| `GITHUB_CLIENT_ID` | GitHub OAuth client ID | GitHub Developer Settings |
| `GITHUB_CLIENT_SECRET` | GitHub OAuth client secret | GitHub Developer Settings |
| `ADMIN_EMAIL` | Allowlisted owner email | Your admin login email |
| `ADMIN_GITHUB_ID` | Allowlisted numeric GitHub user ID | GitHub user API (`/users/<username>`) |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name | Cloudinary Dashboard |
| `CLOUDINARY_API_KEY` | Cloudinary API key | Cloudinary Dashboard |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret | Cloudinary Dashboard |
| `CRON_SECRET` | Bearer secret for `/api/cron/link-check` | `openssl rand -base64 32` |
| `MAINTENANCE_MODE` | Set `"true"` to rewrite public routes to `/maintenance` | Manual toggle (`"false"` default) |

## Database

Apply migrations in development:

```bash
npx prisma migrate dev
```

Apply migrations in production:

```bash
npx prisma migrate deploy
```

Seed initial content (`Profile`: 1 row, `About`: 1 row, `SocialLink`: 4 rows):

```bash
npx prisma db seed
```

Reset the development database (drops all tables and re-applies migrations):

```bash
npx prisma migrate reset
```

## Run

Development server:

```bash
npm run dev
```

Production build:

```bash
npm run build
```

Production server:

```bash
npm run start
```

Tests:

```bash
npm test
```

Typecheck:

```bash
npx tsc --noEmit
```

## Project Structure

```text
app/
  (site)/       Public pages (/, /projects, /projects/[slug], /about, /contact, /resume)
  (auth)/       Owner sign-in and access-denied pages (/admin/login, /admin/access-denied)
  (admin)/      Authenticated dashboard, draft preview, and settings (/admin, /admin/preview/[slug], /admin/settings)
  api/          Route handlers (/api/auth/[...all], /api/upload/sign, /api/cron/link-check, /api/admin/export)
  maintenance/  Static 503 page shown when MAINTENANCE_MODE="true"
components/     Cross-group UI components and restyled shadcn/ui primitives (components/ui/)
lib/            Prisma singleton, auth helpers, Zod schemas, Cloudinary, link checker, cached/uncached data reads
prisma/         PostgreSQL schema, seed script, and SQL migrations
auth.ts         Better Auth configuration (GitHub OAuth, credentials, owner allowlist, DB rate limiting)
proxy.ts        Coarse /admin redirect and maintenance rewrite
```

## Auth and Roles

- Single role: `ADMIN`, granted only when a signing-in account matches `ADMIN_EMAIL` or `ADMIN_GITHUB_ID`.
- Public sign-up is disabled; any other GitHub account receives no role and is redirected to `/admin/access-denied`.
- To create the first admin user, sign in with the allowlisted GitHub account at `/admin/login` (or seed a `User` + `Account` record matching `ADMIN_EMAIL`).

## SEO

- Set `BETTER_AUTH_URL` to your canonical production origin (`https://...`) so `metadataBase`, canonical links, and JSON-LD URLs resolve correctly.
- Dynamic `/sitemap.xml` (published routes only) and `/robots.txt` (disallowing `/admin`) are served at the root.

## Deployment

1. Provision a Neon Postgres database, a GitHub OAuth App (with callback `<origin>/api/auth/callback/github`), and a Cloudinary account.
2. Set all 13 environment variables from `.env.example` on your host, ensuring `DATABASE_URL` uses the pooled connection string, `DIRECT_URL` uses the unpooled connection string, and `CRON_SECRET` is set for the daily `/api/cron/link-check` schedule in `vercel.json`.
3. Run `npx prisma migrate deploy`, then `npx prisma db seed` on first deploy.
4. Run `npm run build` and `npm run start`.
