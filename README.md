# Singhadiya.dev

Portfolio website for Rahul Singhadiya, a fresher BCA developer. Recruiters pick a developer role once to filter skills and projects together, open case studies, copy the email address, or download the resume. A protected `/admin` area lets the owner edit all content.

## Prerequisites

- Node.js 22 or newer (tested on Node 24)
- npm
- PostgreSQL database (Neon recommended)
- Cloudinary account for image and resume PDF uploads
- Optional: GitHub OAuth app and Umami Cloud website ID

## Setup

Install all dependencies (includes `prisma generate` via `postinstall`):

```bash
npm install
```

Copy `.env.example` to `.env` and fill in values:

```bash
cp .env.example .env
```

| Variable | What it is for | Where to get it |
|---|---|---|
| `DATABASE_URL` | Pooled PostgreSQL URL for runtime queries | Neon dashboard (pooled connection string) |
| `DIRECT_URL` | Direct PostgreSQL URL for Prisma migrations | Neon dashboard (direct connection string) |
| `AUTH_SECRET` | Signs Auth.js JWT sessions | Run `npx auth secret` |
| `AUTH_GITHUB_ID` | GitHub OAuth client ID | GitHub Developer Settings > OAuth Apps |
| `AUTH_GITHUB_SECRET` | GitHub OAuth client secret | GitHub Developer Settings > OAuth Apps |
| `ADMIN_GITHUB_ID` | Numeric GitHub user ID allowed as Admin | GitHub API (`/users/<username>`) |
| `ADMIN_EMAIL` | Seeded Admin email (development seed) | Choose your own email |
| `ADMIN_INITIAL_PASSWORD` | Seeded Admin password (min 10 chars recommended) | Choose a strong local password |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name | Cloudinary dashboard |
| `CLOUDINARY_API_KEY` | Cloudinary API key | Cloudinary dashboard |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret | Cloudinary dashboard |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin for metadata, sitemap, robots | `http://localhost:3000` locally, your domain in prod |
| `NEXT_PUBLIC_UMAMI_WEBSITE_ID` | Optional Umami Cloud website ID (cookie-less analytics) | Umami Cloud dashboard |
| `MAINTENANCE_MODE` | Set to `true` to redirect public visitors to `/maintenance` | Optional config flag (`false` by default) |

## Database

Uses PostgreSQL with Prisma 7 (`prisma/schema.prisma`, `prisma.config.ts`, `@prisma/adapter-neon`).

Create tables in development:

```bash
npx prisma migrate dev --name init
```

Deploy migrations in production:

```bash
npx prisma migrate deploy
```

Seed initial content (Admin user when `ADMIN_EMAIL` and `ADMIN_INITIAL_PASSWORD` are set, profile, 5 developer roles, 12 skills, 3 published projects, 3 social links, 1 resume placeholder, site defaults, education, and 3 timeline milestones):

```bash
npx prisma db seed
```

Reset the Admin password locally at any time:

```bash
npx tsx prisma/reset-admin-password.ts
```

## Run

```bash
npm run dev
npm run build
npm start
npm run lint
npm run typecheck
npm test
```

## Project structure

- `src/app/(marketing)/` — Public pages: `/`, `/projects`, `/projects/[slug]`, `/about`, `/contact`, `/privacy`
- `src/app/(account)/` — `/sign-in`, `/access-denied` (`noindex`)
- `src/app/(admin)/admin/` — Protected editors: overview, projects, skills, profile, about, links, content (`noindex`)
- `src/app/(system)/` — `/offline`, `/maintenance`
- `src/app/api/` — `health`, `resume`, `auth/[...nextauth]`, `uploads/signature`
- `src/actions/` — 30 validated Server Actions (all mutations check Admin session and call `updateTag`)
- `src/services/` — Domain logic and Prisma writes (`projects`, `skills`, `developer-roles`, `profile`, `about`, `links`, `content`, `auth`, `uploads`)
- `src/lib/data/cached/` — Public ISR reads (`"use cache"`, `cacheLife("hours")`, `cacheTag`)
- `src/lib/data/uncached/` — Admin per-request reads (each calls `connection()` and `requireAdminPage()`)
- `src/lib/schemas/` — Shared Zod schemas
- `src/sections/` — Page sections and private `parts/`
- `src/components/` — `ui/` primitives, `layout/` chrome, `shared/` controls, `feedback/`, `providers/`
- `src/store/` — Redux Toolkit `roleLens` slice
- `src/utils/` — Pure helpers (`links`, `content`, `about`, `auth`, `security`)
- `prisma/` — `schema.prisma`, `seed.ts`, `reset-admin-password.ts`
- `public/` — `brand/` SVG marks and `sw.js`

## Auth and roles

Roles: **Visitor** (public read-only) and **Admin** (owner only, no public sign-up).
Auth.js v5 uses JWT sessions (24 hours) with GitHub OAuth (restricted to `ADMIN_GITHUB_ID`) and email/password (`bcryptjs`, cost 12, rate-limited to 5 attempts per 15 minutes per IP).
Register GitHub OAuth callback URL as `<origin>/api/auth/callback/github` for local, preview, and production origins.

## SEO

Set `NEXT_PUBLIC_SITE_URL` before building. Next.js serves `/sitemap.xml`, `/robots.txt`, `/icon.svg`, `/apple-icon.png`, and the dynamic 1200x630 `/opengraph-image`. `(account)` and `(admin)` layouts are marked `noindex`.

## Deployment

1. Set every variable from `.env.example` on the host (use pooled `DATABASE_URL` and unpooled `DIRECT_URL`).
2. Register the production GitHub OAuth callback `<origin>/api/auth/callback/github`.
3. Enable PDF delivery in Cloudinary security settings if serving resumes through Cloudinary.
4. Run `npx prisma migrate deploy`.
5. Run `npm run build` and `npm start`.
6. Check `GET /api/health` (expects `200 { "data": { "status": "ok" } }`), `/sitemap.xml`, `/robots.txt`, `/`, and one `/sign-in` flow.
7. Rollback: revert the commit with `git revert <sha>` and redeploy; roll database changes forward with a new migration.

## What I'd change at scale

- Move rate limiting from PostgreSQL to Redis (for example Upstash) to cut write load on the primary database.
- Add Playwright end-to-end tests and Lighthouse CI checks in GitHub Actions on every pull request.
- Replace direct Cloudinary deletion calls inside mutation handlers with a small background job queue for retries.
