# 07 — LinkedIn Post & Resume Project Entry

## Angle
Why fresher developer portfolios go stale in code, and building a single-owner, DB-driven site with live-link proof before launch.

## Post
Most fresher portfolios rot in a Git repo because changing one project line means editing code and redeploying.

I'm wrapping up my own portfolio (RS) right now before deploying it, and I built it so I never have to touch source code to update my work. Everything on the public pages — projects, skills, timeline, resume PDF, and even the category filters — comes from Neon Postgres through a private admin.

Two small details took more thought than the layout itself. First, live demo links on free hosting go to sleep, so the daily link checker retries once on a cold start before marking a project offline instead of hiding it. Second, deleting anything in admin gives a 10-second Undo across reloads using soft deletes, then cleans up old Cloudinary assets on the next save.

The public pages stay plain: one dark GitHub-style identity card with a typing subtitle, repository-style project rows, and a stable `/resume` URL that redirects to whichever PDF I upload. Nothing is live yet, and I haven't tested how recruiters react to it in the wild.

For devs who built a custom portfolio instead of using a template, did you wire up your own admin or keep everything in code?

## Alternate hooks
1. Design restraint angle: I skipped the contact form, blog, and theme library on my portfolio and spent the time on a single dark identity card.
2. Auth scope angle: Disabling sign-up and locking `/admin` to one allowlisted GitHub ID saved me from building an entire multi-user auth flow.

## Visual
Attach a 10-second screen recording or screenshot of the Home (`/`) page showing the dark identity card, typing subtitle, and first project row peeking below, placed directly below the post.

## Resume project entry
RS (Personal Portfolio & CMS) | Deployment pending | November 2026
Tech: Next.js 16 (App Router), TypeScript, Tailwind CSS, shadcn/ui, Motion, Better Auth, Neon Postgres, Prisma, Cloudinary, Zod, Vitest

- Built a database-driven portfolio and single-owner admin CMS across 4 route groups and 13 Prisma models so content updates without redeploying.
- Locked admin access with Better Auth (GitHub OAuth and credentials), a server-side owner allowlist, and database-backed login rate limiting.
- Added daily live-demo health checks with cold-start retry, soft-delete 10-second undo, Cloudinary signed uploads, and a stable /resume redirect.
- Verified build and business logic with 18 Vitest suites (82 tests) and a passing Next.js 16 production build.

Compact version:
RS (Portfolio & CMS): Built a Next.js 16, Prisma, and Better Auth portfolio with an allowlisted admin, live-link checks, and 82 passing Vitest tests.

How to use it:
- Place under a "Projects" heading on a Full-Stack Developer resume, listing the 2-3 most relevant projects first.
- Keep 3-4 bullets and mirror job description keywords (Next.js, TypeScript, PostgreSQL, Prisma, OAuth) only where true.
- Replace "Deployment pending" with the live URL and public repo URL once deployed, and verify the README matches every claim.
- Check that `/resume` and every project link resolve before sending applications.
- Be ready to explain the single-owner Better Auth allowlist, tag revalidation, and soft-delete Cloudinary cleanup in interviews.

## Humanizer audit
- **Final AI-ness score:** 2/10 (plain builder voice, varied paragraph lengths, contractions, zero banned words, zero emoji or exclamation points, zero outcome inflation).
- **Top fixes applied:**
  1. Replaced generic "robust / scalable / seamless / implemented" phrasing with concrete verbs ("built", "locked", "added", "verified") and named mechanics (cold-start retry, 10-second soft-delete undo, `/resume` redirect).
  2. Cut any "thrilled to share" opener and "What do you think?" engagement bait; started directly with the repo-rot problem and closed with a single specific peer question.
  3. Kept `em` dashes to 2 total, varied sentence lengths across paragraphs, and stated explicitly that the site is not live yet.

## Fact check
- Portfolio not launched yet; target role is Full-Stack Developer — supplied by user.
- Problem of fresher portfolios rotting in code, DB-driven admin, no contact form/blog/theme library — `01-idea.md`.
- Single dark GitHub-style identity card with typing subtitle, repository-style project rows, Home `/` signature capture — `03-components.md`, `04-design.md`.
- Better Auth (GitHub OAuth + email/password), disabled sign-up, allowlisted owner, DB rate limit, soft-delete 10s undo + Cloudinary cleanup, daily link check with cold-start retry, stable `/resume` redirect — `01-idea.md`, `02-pages.md`, `05-build-plan.md`.
- 4 route groups `(site)`, `(auth)`, `(admin)`, `(root)` — `02-pages.md`.
- Stack (`Next.js 16`, `TypeScript`, `Tailwind`, `shadcn/ui`, `Motion`, `Better Auth`, `Neon Postgres`, `Prisma`, `Cloudinary`, `Zod`, `Vitest`), 13 Prisma models, editable project filters, 18 Vitest suites / 82 passing tests, and passing `next build` — `05-build-plan.md`, `prisma/schema.prisma`, and verified test/build runs.
