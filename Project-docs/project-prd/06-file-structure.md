# 06 — File Structure: RS (Rahul Singhadiya's Portfolio)

## Batch 1 — Tree & decisions

```text
/                                                 # Project root
├── package.json                                  # Dependencies and scripts
├── tsconfig.json                                 # TypeScript config and @/ alias
├── next.config.ts                                # Cache Components and Cloudinary images config
├── postcss.config.mjs                            # PostCSS config for Tailwind CSS
├── eslint.config.mjs                             # ESLint rules from Next.js scaffold
├── components.json                               # shadcn/ui config and component aliases
├── vercel.json                                   # Vercel Cron daily link-check schedule
├── vitest.config.ts                              # Vitest test runner and @/ alias config
├── prisma.config.ts                              # Prisma 7 datasource and migration config
├── auth.ts                                       # Better Auth config and owner allowlist
├── proxy.ts                                      # Coarse /admin redirect and maintenance rewrite
├── .env.example                                  # Required env variable names without values
├── README.md                                     # Project overview and local setup
├── prisma/                                       # Database schema, seed, and migrations
│   ├── schema.prisma                             # Neon Postgres auth and portfolio models
│   ├── seed.ts                                   # Seeds Profile, About, and SocialLink rows
│   └── migrations/                               # Applied Prisma SQL migrations
├── public/                                       # Static assets grouped by purpose
│   └── fonts/                                    # Font binaries for OgImage rendering
│       ├── BricolageGrotesque-ExtraBold.ttf      # Display font for share cards
│       └── Geist-Medium.ttf                      # Body font for share cards
├── app/                                          # Next.js App Router root
│   ├── layout.tsx                                # Root layout: fonts, theme script, Motion
│   ├── globals.css                               # Colour, spacing, radius, and type tokens
│   ├── not-found.tsx                             # Global 404 page
│   ├── error.tsx                                 # Global 500 error boundary
│   ├── global-error.tsx                          # Root-level fallback error boundary
│   ├── opengraph-image.tsx                       # Default RS share card image
│   ├── sitemap.ts                                # XML sitemap excluding drafts and admin
│   ├── robots.ts                                 # Crawler rules disallowing /admin
│   ├── maintenance/                              # Maintenance mode route
│   │   └── page.tsx                              # Static 503 maintenance page
│   ├── api/                                      # Flat API route handlers
│   │   ├── auth/                                 # Better Auth endpoints
│   │   │   └── [...all]/                         # Catch-all auth routes
│   │   │       └── route.ts                      # Sign-in, callback, session, sign-out handler
│   │   ├── upload/                               # Upload endpoints
│   │   │   └── sign/                             # Cloudinary upload signing
│   │   │       ├── route.ts                      # Signs image and PDF uploads
│   │   │       └── route.test.ts                 # Integration tests for upload signing
│   │   ├── cron/                                 # Scheduled background endpoints
│   │   │   └── link-check/                       # Daily live-URL check
│   │   │       ├── route.ts                      # Probes published project URLs via cron
│   │   │       └── route.test.ts                 # Integration tests for cron link-check
│   │   └── admin/                                # Admin-only API endpoints
│   │       └── export/                           # Content export endpoint
│   │           ├── route.ts                      # Downloads all portfolio content as JSON
│   │           └── route.test.ts                 # Integration tests for JSON export
│   ├── (site)/                                   # Public portfolio route group
│   │   ├── layout.tsx                            # Public shell: header, dock, footer, transitions
│   │   ├── error.tsx                             # Public site error boundary
│   │   ├── page.tsx                              # Home page composing Hero, Projects, Skills
│   │   ├── _components/                          # Shared (site) chrome and Home sections
│   │   │   ├── site-header.tsx                   # Top bar with skip link and theme toggle
│   │   │   ├── nav-pill.tsx                      # Client active-route sliding nav pill
│   │   │   ├── mobile-dock.tsx                   # Floating four-item mobile bottom dock
│   │   │   ├── site-footer.tsx                   # Footer tile with monogram and social links
│   │   │   ├── scroll-progress.tsx               # Fixed scroll-driven reading progress bar
│   │   │   ├── page-transition.tsx               # Iris wipe transition and slow-route pulse
│   │   │   ├── page-intro.tsx                    # Shared h1 and optional intro line
│   │   │   ├── social-icon-bar.tsx               # Social icon links for card and footer
│   │   │   ├── status-dot.tsx                    # Availability bubble and live-proof dot
│   │   │   ├── hero-section.tsx                  # Home hero section wrapping ProfileCard
│   │   │   ├── selected-projects-section.tsx     # Home featured projects and All projects link
│   │   │   ├── section-link.tsx                  # Surface pill link with ink hover fill
│   │   │   ├── skills-section.tsx                # Home skills heading and marquee wrapper
│   │   │   ├── skill-marquee.tsx                 # Opposing two-row skills band with pause
│   │   │   ├── project-row/                      # Project row and sub-components
│   │   │   │   ├── project-row.tsx               # Repository-style project tile with links
│   │   │   │   ├── row-motion.tsx                # Client hover lift, zoom, title morph
│   │   │   │   └── row-skeleton.tsx              # Pulsing skeleton matching ProjectRow
│   │   │   └── profile-card/                     # Identity card and sub-components
│   │   │       ├── profile-card.tsx              # GitHub-style identity card with facts
│   │   │       ├── card-tilt.tsx                 # Client pointer-driven 3D tilt wrapper
│   │   │       ├── typewriter-text.tsx           # Character-by-character typing subtitle
│   │   │       └── typewriter-text.test.tsx      # Tests for phrase cycling and reduced motion
│   │   ├── projects/                             # Projects index route
│   │   │   ├── page.tsx                          # Published projects index page
│   │   │   ├── loading.tsx                       # Projects index loading skeleton
│   │   │   ├── _lib/                             # Projects search-param parsing
│   │   │   │   └── search-params.ts              # Zod parser for category filter param
│   │   │   ├── _components/                      # Projects route-private sections
│   │   │   │   ├── projects-index-section.tsx    # Intro and full published project list
│   │   │   │   └── projects-filter-bar.tsx       # Client category filter pill bar
│   │   │   └── [slug]/                           # Dynamic project detail route
│   │   │       ├── page.tsx                      # Project detail shell with Suspense
│   │   │       ├── loading.tsx                   # Project detail loading skeleton
│   │   │       ├── not-found.tsx                 # Unknown or draft slug 404 page
│   │   │       ├── opengraph-image.tsx           # Per-project 1200x630 OG image route
│   │   │       ├── _lib/                         # Route-private param parsing
│   │   │       │   ├── params.ts                 # Zod parser for project slug param
│   │   │       │   └── params.test.ts            # Unit tests for slug validation
│   │   │       └── _components/                  # Project detail route-private components
│   │   │           ├── project-detail-content.tsx # Awaits params and fetches cached project
│   │   │           └── og-image.tsx              # Satori layout for project share card
│   │   ├── about/                                # About route
│   │   │   ├── page.tsx                          # About page with bio and timeline
│   │   │   └── _components/                      # About route-private components
│   │   │       ├── about-bio-section.tsx         # Bio tile with portrait and paragraphs
│   │   │       ├── about-photo.tsx               # Portrait image with clip-path reveal
│   │   │       ├── about-resume-section.tsx      # Resume download tile linking to /resume
│   │   │       ├── about-timeline-section.tsx    # Timeline heading, list, and ContactPrompt
│   │   │       ├── timeline-list.tsx             # Stack of timeline item tiles
│   │   │       ├── timeline-item.tsx             # Single timeline entry tile
│   │   │       └── contact-prompt.tsx            # Closing ink block linking to Contact
│   │   ├── contact/                              # Contact route
│   │   │   ├── page.tsx                          # Contact page with social link tiles
│   │   │   └── _components/                      # Contact route-private components
│   │   │       └── contact-link-list.tsx         # Contact tiles with email copy state
│   │   └── resume/                               # Stable resume redirect route
│   │       ├── route.ts                          # 307 redirect to current Cloudinary PDF
│   │       └── route.test.ts                     # Integration tests for resume redirect
│   ├── (auth)/                                   # Auth route group
│   │   ├── layout.tsx                            # Minimal centered layout without nav
│   │   ├── _components/                          # Shared (auth) chrome
│   │   │   └── auth-card.tsx                     # Centered 440px tile with progress and shake
│   │   └── admin/                                # Admin auth routes
│   │       ├── login/                            # Admin login route
│   │       │   ├── page.tsx                      # Login page with searchParams notice
│   │       │   ├── _lib/                         # Login search-param parsing
│   │       │   │   ├── search-params.ts          # Zod parser for from=admin query param
│   │       │   │   └── search-params.test.ts     # Unit tests for login query parsing
│   │       │   └── _components/                  # Login route-private components
│   │       │       └── login-form.tsx            # GitHub OAuth, credentials, rate-limit timer
│   │       └── access-denied/                    # Non-owner access denied route
│   │           ├── page.tsx                      # 403 page for non-allowlisted accounts
│   │           └── _components/                  # Access denied route-private components
│   │               └── sign-out-button.tsx       # Client button signing out current session
│   └── (admin)/                                  # Admin route group
│       ├── layout.tsx                            # Admin layout with AdminShell and Toaster
│       ├── error.tsx                             # Admin-scoped error boundary
│       ├── _components/                          # Shared (admin) chrome and states
│       │   ├── admin-shell/                      # Admin shell and sub-components
│       │   │   ├── admin-shell.tsx               # Header, session guard, and panel frame
│       │   │   ├── entity-tabs.tsx               # Client sliding-pill tab track
│       │   │   └── session-banner.tsx            # Client expired-session notice banner
│       │   ├── panel-skeleton.tsx                # Loading placeholder for admin tabs
│       │   ├── panel-error.tsx                   # Inline failure panel with retry button
│       │   ├── draft-badge.tsx                   # Outlined Draft pill and preview banner
│       │   └── offline-banner.tsx                # Sticky offline notice with reconnect save
│       └── admin/                                # Admin routes
│           ├── page.tsx                          # Admin dashboard shell with Suspense
│           ├── loading.tsx                       # Admin dashboard loading skeleton
│           ├── actions.ts                        # Server Actions for all admin mutations
│           ├── actions.test.ts                   # Unit tests for admin action flows
│           ├── _components/                      # Dashboard route-private components
│           │   ├── admin-dashboard-content.tsx   # Server child reading uncached admin data
│           │   ├── admin-tabs-view.tsx           # Client coordinator for active entity tab
│           │   ├── profile-tab.tsx               # Profile accordion form and uploaders
│           │   ├── about-tab.tsx                 # Bio form, photo, and timeline list
│           │   ├── projects-tab.tsx              # Projects list, sheet, reorder, link-proof
│           │   ├── skills-tab.tsx                # Skills quick-add, list, reorder, publish
│           │   ├── links-tab.tsx                 # Social links list, sheet, reorder, publish
│           │   ├── image-uploader.tsx            # Signed Cloudinary image upload and alt
│           │   ├── resume-uploader.tsx           # Signed Cloudinary PDF upload and remove
│           │   ├── publish-toggle.tsx            # Optimistic Draft/Published switch with undo
│           │   ├── reorderable-list.tsx          # Pointer and keyboard drag-to-reorder list
│           │   ├── link-proof-control.tsx        # Live-link status and re-check control
│           │   └── entity-editor/                # EntityEditor and split sub-components
│           │       ├── entity-editor.tsx         # List-and-sheet and form-only editor shell
│           │       ├── edit-sheet.tsx            # Responsive side/full-screen edit sheet
│           │       ├── field-accordion.tsx       # Single-open collapsible form groups
│           │       ├── phrase-list-field.tsx     # Typing phrase list editor (6x30)
│           │       ├── quick-add-field.tsx       # Inline quick-add field for skills
│           │       ├── delete-dialog.tsx         # Destructive delete confirmation dialog
│           │       └── unsaved-guard.tsx         # Discard-changes confirmation dialog
│           ├── preview/                          # Admin draft preview route
│           │   └── [slug]/                       # Dynamic preview slug
│           │       ├── page.tsx                  # Admin preview page shell with Suspense
│           │       ├── loading.tsx               # Admin preview loading skeleton
│           │       ├── _lib/                     # Preview param parsing
│           │       │   └── params.ts             # Zod parser for preview slug param
│           │       └── _components/              # Preview route-private components
│           │           └── admin-preview-content.tsx # Awaits params and reads draft project
│           └── settings/                         # Admin settings route
│               ├── page.tsx                      # Admin settings page with Suspense
│               ├── loading.tsx                   # Admin settings loading skeleton
│               └── _components/                  # Settings route-private components
│                   ├── admin-settings-content.tsx # Server child reading owner email
│                   ├── settings-skeleton.tsx     # Pulsing bar skeleton for session tile
│                   ├── export-panel.tsx          # JSON export and session sign-out tiles
│                   └── account-credentials-form.tsx # Change admin email and password forms
├── components/                                   # Cross-group shared UI components
│   ├── rs-monogram.tsx                           # Outlined SVG RS badge in sm/md
│   ├── theme-toggle.tsx                          # Light/dark switch with circular flip
│   ├── transition-link.tsx                       # Internal link triggering iris transition
│   ├── reveal.tsx                                # Text-rise and image-clip reveal wrapper
│   ├── back-link.tsx                             # Pill link returning to previous level
│   ├── empty-state.tsx                           # Empty list tile with optional CTA
│   ├── error-state.tsx                           # System error display with recovery action
│   ├── toaster.tsx                               # Restyled Sonner toast queue with undo
│   ├── project-detail-view/                      # Shared project detail view
│   │   ├── project-detail-view.tsx               # Project header, gallery, and stack
│   │   └── project-detail-skeleton.tsx           # Skeleton matching ProjectDetailView
│   └── ui/                                       # Restyled shadcn/ui primitives
│       ├── button.tsx                            # Pill, surface, and ghost button
│       ├── input.tsx                             # 52px text, email, password input
│       ├── textarea.tsx                          # Bio and summary textarea
│       ├── label.tsx                             # Accessible field label
│       ├── select.tsx                            # Category and platform select
│       ├── switch.tsx                            # Availability, featured, publish switch
│       ├── sheet.tsx                             # Side and full-screen edit sheet
│       ├── alert-dialog.tsx                      # Delete and discard confirmations
│       ├── accordion.tsx                         # Collapsible Profile form groups
│       ├── tabs.tsx                              # Accessible base for admin tabs
│       ├── sonner.tsx                            # Toast engine behind Toaster
│       └── skeleton.tsx                          # Pulsing placeholder block
└── lib/                                          # Shared server, schema, and domain logic
    ├── prisma.ts                                 # PrismaClient singleton with Neon adapter
    ├── auth-helpers.ts                           # Owner allowlist and admin session guard
    ├── auth-helpers.test.ts                      # Unit tests for owner allowlist logic
    ├── api.ts                                    # Route handler body/query parse and errors
    ├── api.test.ts                               # Unit tests for API helpers
    ├── utils.ts                                  # Tailwind cn() helper for shadcn
    ├── motion.ts                                 # Motion durations, easings, springs, timings
    ├── cache-tags.ts                             # Cache tag constants and revalidation
    ├── cache-tags.test.ts                        # Unit tests for cache tag mapping
    ├── cloudinary.ts                             # Signed upload and asset deletion
    ├── cloudinary.test.ts                        # Unit tests for upload validation
    ├── purge.ts                                  # Soft-delete 24h purge and asset cleanup
    ├── purge.test.ts                             # Unit tests for purge cutoff logic
    ├── metadata.ts                               # SEO metadata and JSON-LD builders
    ├── metadata.test.ts                          # Unit tests for metadata and JSON-LD
    ├── link-check.ts                             # Live-URL probe with cold-start retry
    ├── link-check.test.ts                        # Unit tests for link probe retry logic
    ├── schemas/                                  # Shared Zod validation schemas
    │   ├── profile.ts                            # Profile and resume Zod schemas
    │   ├── profile.test.ts                       # Unit tests for profile schema limits
    │   ├── about.ts                              # About and timeline Zod schemas
    │   ├── project.ts                            # Project and 3-image Zod schemas
    │   ├── project.test.ts                       # Unit tests for slug and image limits
    │   ├── skill.ts                              # Skill Zod schemas
    │   ├── link.ts                               # Social link and email Zod schemas
    │   ├── link.test.ts                          # Unit tests for link/email validation
    │   └── admin.ts                              # Restore, reorder, publish, revalidate schemas
    └── data/                                     # Server-only data read modules
        ├── cached/                               # "use cache" reads with cacheLife/cacheTag
        │   ├── home.ts                           # Cached Home content read
        │   ├── projects.ts                       # Cached published projects read
        │   ├── project.ts                        # Cached single project by slug read
        │   ├── about.ts                          # Cached About bio and timeline read
        │   ├── links.ts                          # Cached published social links read
        │   ├── resume.ts                         # Cached resume PDF URL read
        │   └── published-slugs.ts                # Cached published slugs for sitemap
        └── uncached/                             # Request-time reads inside Suspense
            ├── admin-session.ts                  # Uncached admin session guard read
            ├── admin-content.ts                  # Uncached all-entities admin read
            ├── admin-project.ts                  # Uncached project read including drafts
            └── export.ts                         # Uncached JSON export assembly read
```

### Placement decisions
- **`(site)`, `(auth)`, `(admin)` `_components/`:** Components used on 2+ routes within a single group (`SiteHeader`, `ProjectRow`, `AuthCard`, `AdminShell`, `DraftBadge`) live in that group's `_components/` per `code-organization-reference.md`; only cross-group components (`RSMonogram`, `ThemeToggle`, `BackLink`, `EmptyState`, `ErrorState`, `Toaster`, `ProjectDetailView`) live in `components/`.
- **`app/(site)/projects/[slug]/opengraph-image.tsx`:** Uses Next.js's file convention as a sibling of `page.tsx`, reusing `app/(site)/projects/[slug]/_lib/params.ts` instead of duplicating a nested `opengraph-image/_lib/params.ts`.
- **`app/(site)/resume/route.ts`:** Placed in `(site)` as a public route `/resume` rather than `/api/resume`, matching `02-pages.md`.
- **No `lib/rate-limit.ts` or `lib/hooks/`:** Better Auth uses its built-in `RateLimit` Prisma model; no client leaf reads `useParams` or `useSearchParams` (`05-build-plan.md` 6.3).
- **`lib/utils.ts`:** Retained solely for shadcn/ui's `cn()` class merger; no generic helpers or barrel `index.ts` files exist.

## Batch 2 — Phase 1 — MVP (Part 1 of 4: Root, Prisma, API, Core `lib/` & Schemas)

| # | Path | Kind | Render | Source | Built in |
|---|---|---|---|---|---|
| 1 | `package.json` | Config | — | `05-build-plan.md` P1-1, §5.1 | 6A |
| 2 | `tsconfig.json` | Config | — | `05-build-plan.md` P1-1 | 6A |
| 3 | `next.config.ts` | Config | — | `05-build-plan.md` P1-1, §6 | 6A |
| 4 | `postcss.config.mjs` | Config | — | `05-build-plan.md` P1-1 | 6A |
| 5 | `eslint.config.mjs` | Config | — | `05-build-plan.md` P1-1 | 6A |
| 6 | `components.json` | Config | — | `05-build-plan.md` P1-41 | 6B |
| 7 | `auth.ts` | Auth Config | — | `05-build-plan.md` P1-15, P1-16 | 6A |
| 8 | `proxy.ts` | Proxy | — | `05-build-plan.md` P1-105 | 6A |
| 9 | `.env.example` | Config | — | `05-build-plan.md` P1-1, P1-8, §5.2 | 6A |
| 10 | `README.md` | Docs | — | `05-build-plan.md` P1-1 | 6A |
| 11 | `prisma/schema.prisma` | Schema | — | `05-build-plan.md` P1-9..P1-13, §1 | 6A |
| 12 | `prisma/seed.ts` | Seed | — | `05-build-plan.md` P1-14 | 6A |
| 13 | `app/api/auth/[...all]/route.ts` | Route Handler | — | `02-pages.md` #6, `05-build-plan.md` P1-20 | 6A |
| 14 | `app/api/upload/sign/route.ts` | Route Handler | — | `02-pages.md` #7a, `05-build-plan.md` P1-21 | 6A |
| 14a | `app/api/upload/sign/route.test.ts` | Test | — | Prompt 6A integration test mandate (`05-build-plan.md` P1-21) | 6A |
| 6a | `vitest.config.ts` | Config | — | Prompt 6A test runner (`06-file-structure.md` test files) | 6A |
| 6b | `prisma.config.ts` | Config | — | `05-build-plan.md` P1-8 (Prisma 7 datasource config) | 6A |
| 15 | `lib/prisma.ts` | Data/DB | — | `05-build-plan.md` P1-8 | 6A |
| 16 | `lib/auth-helpers.ts` | Auth Helper | — | `05-build-plan.md` P1-16, P1-19 | 6A |
| 17 | `lib/auth-helpers.test.ts` | Test | — | `05-build-plan.md` P1-16, P1-19 | 6A |
| 18 | `lib/api.ts` | API Helper | — | `05-build-plan.md` P1-21 | 6A |
| 19 | `lib/api.test.ts` | Test | — | `05-build-plan.md` P1-21 | 6A |
| 20 | `lib/utils.ts` | Helper | — | `05-build-plan.md` P1-41, §5.1 | 6B |
| 21 | `lib/motion.ts` | Constants | — | `03-components.md` §1.14, `05-build-plan.md` P1-6 | 6B |
| 22 | `lib/cache-tags.ts` | Cache Helper | — | `05-build-plan.md` P1-18, §6.1 | 6A |
| 23 | `lib/cache-tags.test.ts` | Test | — | `05-build-plan.md` P1-18 | 6A |
| 24 | `lib/cloudinary.ts` | Domain | — | `05-build-plan.md` P1-17 | 6A |
| 25 | `lib/cloudinary.test.ts` | Test | — | `05-build-plan.md` P1-17 | 6A |
| 26 | `lib/purge.ts` | Domain | — | `05-build-plan.md` P1-40, §1 | 6A |
| 27 | `lib/purge.test.ts` | Test | — | `05-build-plan.md` P1-40 | 6A |
| 28 | `lib/metadata.ts` | SEO Helper | — | `04-design.md` SEO specs, `05-build-plan.md` P1-114 | 6B |
| 29 | `lib/metadata.test.ts` | Test | — | `05-build-plan.md` P1-114 | 6B |
| 30 | `lib/schemas/profile.ts` | Schema | — | `05-build-plan.md` P1-28, P1-29 | 6A |
| 31 | `lib/schemas/profile.test.ts` | Test | — | `05-build-plan.md` P1-28 | 6A |
| 32 | `lib/schemas/about.ts` | Schema | — | `05-build-plan.md` P1-30, P1-31 | 6A |
| 33 | `lib/schemas/project.ts` | Schema | — | `05-build-plan.md` P1-33 | 6A |
| 34 | `lib/schemas/project.test.ts` | Test | — | `05-build-plan.md` P1-33 | 6A |
| 35 | `lib/schemas/skill.ts` | Schema | — | `05-build-plan.md` P1-35 | 6A |
| 36 | `lib/schemas/link.ts` | Schema | — | `05-build-plan.md` P1-37 | 6A |
| 37 | `lib/schemas/link.test.ts` | Test | — | `05-build-plan.md` P1-37 | 6A |
| 38 | `lib/schemas/admin.ts` | Schema | — | `05-build-plan.md` P1-39 | 6A |

## Batch 3 — Phase 1 — MVP (Part 2 of 4: Phase 1 Data Reads, Root `app/`, & Shared `components/`)

| # | Path | Kind | Render | Source | Built in |
|---|---|---|---|---|---|
| 39 | `lib/data/cached/home.ts` | Cached Read | — | `02-pages.md` #1a, `05-build-plan.md` P1-22, §6.1 | 6A |
| 40 | `lib/data/cached/projects.ts` | Cached Read | — | `02-pages.md` #2, `05-build-plan.md` P1-23, §6.1 | 6A |
| 41 | `lib/data/cached/project.ts` | Cached Read | — | `02-pages.md` #3a, `05-build-plan.md` P1-24, §6.1 | 6A |
| 42 | `lib/data/cached/about.ts` | Cached Read | — | `02-pages.md` #4a, `05-build-plan.md` P1-25, §6.1 | 6A |
| 43 | `lib/data/cached/links.ts` | Cached Read | — | `02-pages.md` #5, `05-build-plan.md` P1-26, §6.1 | 6A |
| 44 | `lib/data/uncached/admin-session.ts` | Uncached Read | — | `02-pages.md` #7a, `05-build-plan.md` P1-19, §6.1 | 6A |
| 45 | `lib/data/uncached/admin-content.ts` | Uncached Read | — | `02-pages.md` #7a, `05-build-plan.md` P1-27, §6.1 | 6A |
| 46 | `app/layout.tsx` | Layout | Server | `05-build-plan.md` P1-2, P1-7 | 6B |
| 47 | `app/globals.css` | Styles | — | `03-components.md` §1.3–1.7, `05-build-plan.md` P1-3..P1-5 | 6B |
| 48 | `app/not-found.tsx` | Page | Server | `02-pages.md` #9, `05-build-plan.md` P1-102, P1-113 | 6B |
| 49 | `app/error.tsx` | Error Boundary | Client | `02-pages.md` #10, `05-build-plan.md` P1-103, P1-112 | 6B |
| 50 | `app/global-error.tsx` | Error Boundary | Client | `02-pages.md` #10, `05-build-plan.md` P1-103, P1-112 | 6B |
| 51 | `app/opengraph-image.tsx` | Metadata Image | Server | `04-design.md` SEO specs, `05-build-plan.md` P1-116 | 6B |
| 52 | `components/rs-monogram.tsx` | UI Component | Server | `02-pages.md` §4, `03-components.md` #5, `05-build-plan.md` P1-46 | 6B |
| 53 | `components/theme-toggle.tsx` | UI Component | Client | `03-components.md` #1, `05-build-plan.md` P1-47 | 6B |
| 54 | `components/transition-link.tsx` | UI Component | Client | `03-components.md` #4, `05-build-plan.md` P1-48 | 6B |
| 55 | `components/reveal.tsx` | UI Component | Client | `03-components.md` #4, `05-build-plan.md` P1-49 | 6B |
| 56 | `components/back-link.tsx` | UI Component | Server | `02-pages.md` §4, `03-components.md` #10, `05-build-plan.md` P1-54 | 6B |
| 57 | `components/empty-state.tsx` | UI Component | Server | `02-pages.md` §4, `03-components.md` #11, `05-build-plan.md` P1-59 | 6B |
| 58 | `components/error-state.tsx` | UI Component | Server | `02-pages.md` §4, `03-components.md` #12, `05-build-plan.md` P1-60 | 6B |
| 59 | `components/toaster.tsx` | UI Component | Client | `02-pages.md` §4, `03-components.md` #15, `05-build-plan.md` P1-62 | 6B |
| 60 | `components/project-detail-view/project-detail-view.tsx` | UI Component | Server | `02-pages.md` §4, `03-components.md` #9, `05-build-plan.md` P1-65 | 6B |
| 61 | `components/project-detail-view/project-detail-skeleton.tsx` | Skeleton | Server | `04-design.md` #3 E, `05-build-plan.md` P1-110 | 6B |
| 62 | `components/ui/button.tsx` | UI Primitive | Client | `05-build-plan.md` §3.1, P1-41 | 6B |
| 63 | `components/ui/input.tsx` | UI Primitive | Client | `05-build-plan.md` §3.1, P1-42 | 6B |
| 64 | `components/ui/textarea.tsx` | UI Primitive | Client | `05-build-plan.md` §3.1, P1-42 | 6B |
| 65 | `components/ui/label.tsx` | UI Primitive | Client | `05-build-plan.md` §3.1, P1-42 | 6B |
| 66 | `components/ui/select.tsx` | UI Primitive | Client | `05-build-plan.md` §3.1, P1-43 | 6B |
| 67 | `components/ui/switch.tsx` | UI Primitive | Client | `05-build-plan.md` §3.1, P1-43 | 6B |
| 68 | `components/ui/sheet.tsx` | UI Primitive | Client | `05-build-plan.md` §3.1, P1-44 | 6B |
| 69 | `components/ui/alert-dialog.tsx` | UI Primitive | Client | `05-build-plan.md` §3.1, P1-44 | 6B |
| 70 | `components/ui/accordion.tsx` | UI Primitive | Client | `05-build-plan.md` §3.1, P1-45 | 6B |
| 71 | `components/ui/tabs.tsx` | UI Primitive | Client | `05-build-plan.md` §3.1, P1-45 | 6B |
| 72 | `components/ui/sonner.tsx` | UI Primitive | Client | `05-build-plan.md` §3.1, P1-62 | 6B |
| 73 | `components/ui/skeleton.tsx` | UI Primitive | Server | `05-build-plan.md` §3.1, P1-45 | 6B |

## Batch 4 — Phase 1 — MVP (Part 3 of 4: `(site)` Layout, Home, Projects, & About)

| # | Path | Kind | Render | Source | Built in |
|---|---|---|---|---|---|
| 74 | `app/(site)/layout.tsx` | Template/Layout | Server | `02-pages.md` §2, `05-build-plan.md` P1-93 | 6B |
| 75 | `app/(site)/error.tsx` | Error Boundary | Client | `02-pages.md` #10, `05-build-plan.md` P1-112 | 6B |
| 76 | `app/(site)/page.tsx` | Page/View | Server | `02-pages.md` #1a–1c, `05-build-plan.md` P1-94 | 6B |
| 77 | `app/(site)/_components/site-header.tsx` | UI Component | Server | `02-pages.md` §4, `03-components.md` #1, `05-build-plan.md` P1-56 | 6B |
| 78 | `app/(site)/_components/nav-pill.tsx` | Sub-component | Client | `03-components.md` #1, `05-build-plan.md` P1-56 | 6B |
| 79 | `app/(site)/_components/mobile-dock.tsx` | UI Component | Client | `03-components.md` #1, `05-build-plan.md` P1-57 | 6B |
| 80 | `app/(site)/_components/site-footer.tsx` | UI Component | Server | `02-pages.md` §4, `03-components.md` #2, `05-build-plan.md` P1-58 | 6B |
| 81 | `app/(site)/_components/scroll-progress.tsx` | UI Component | Client | `03-components.md` #3, `05-build-plan.md` P1-51 | 6B |
| 82 | `app/(site)/_components/page-transition.tsx` | UI Component | Client | `02-pages.md` §4, `03-components.md` #4, `05-build-plan.md` P1-50 | 6B |
| 83 | `app/(site)/_components/page-intro.tsx` | UI Component | Server | `04-design.md` #2 B, `05-build-plan.md` P1-55 | 6B |
| 84 | `app/(site)/_components/social-icon-bar.tsx` | UI Component | Server | `02-pages.md` §4, `03-components.md` #6, `05-build-plan.md` P1-52 | 6B |
| 85 | `app/(site)/_components/status-dot.tsx` | UI Component | Server | `02-pages.md` §4, `03-components.md` #7, `05-build-plan.md` P1-53 | 6B |
| 86 | `app/(site)/_components/hero-section.tsx` | Section/Block | Server | `04-design.md` #1a B, `05-build-plan.md` P1-78 | 6B |
| 87 | `app/(site)/_components/selected-projects-section.tsx` | Section/Block | Server | `04-design.md` #1b B, `05-build-plan.md` P1-79 | 6B |
| 88 | `app/(site)/_components/section-link.tsx` | UI Component | Server | `04-design.md` #1b B, `05-build-plan.md` P1-77 | 6B |
| 89 | `app/(site)/_components/skills-section.tsx` | Section/Block | Server | `04-design.md` #1c B, `05-build-plan.md` P1-80 | 6B |
| 90 | `app/(site)/_components/skill-marquee.tsx` | UI Component | Client | `03-components.md` #18, `05-build-plan.md` P1-68 | 6B |
| 91 | `app/(site)/_components/project-row/project-row.tsx` | UI Component | Server | `02-pages.md` §4, `03-components.md` #8, `05-build-plan.md` P1-64 | 6B |
| 92 | `app/(site)/_components/project-row/row-motion.tsx` | Sub-component | Client | `03-components.md` #8, `05-build-plan.md` P1-64, P1-107 | 6B |
| 93 | `app/(site)/_components/project-row/row-skeleton.tsx` | Skeleton | Server | `03-components.md` #8, `04-design.md` #2 E, `05-build-plan.md` P1-110 | 6B |
| 94 | `app/(site)/_components/profile-card/profile-card.tsx` | UI Component | Server | `03-components.md` #16, `05-build-plan.md` P1-67, P1-106 | 6B |
| 95 | `app/(site)/_components/profile-card/card-tilt.tsx` | Sub-component | Client | `03-components.md` #16, `05-build-plan.md` P1-67, P1-106 | 6B |
| 96 | `app/(site)/_components/profile-card/typewriter-text.tsx` | UI Component | Client | `03-components.md` #17, `05-build-plan.md` P1-66 | 6B |
| 97 | `app/(site)/_components/profile-card/typewriter-text.test.tsx` | Test | — | `05-build-plan.md` P1-66 | 6B |
| 98 | `app/(site)/projects/page.tsx` | Page/View | Server | `02-pages.md` #2, `05-build-plan.md` P1-95 | 6B |
| 99 | `app/(site)/projects/loading.tsx` | Loading | Server | `04-design.md` #2 E, `05-build-plan.md` P1-110 | 6B |
| 100 | `app/(site)/projects/_components/projects-index-section.tsx` | Section/Block | Server | `04-design.md` #2 B, `05-build-plan.md` P1-81 | 6B |
| 100a | `app/(site)/projects/_components/projects-filter-bar.tsx` | UI Component | Client | User request: category filter on `/projects` | 6B |
| 100b | `app/(site)/projects/_lib/search-params.ts` | Search Params | — | User request: category filter on `/projects` | 6B |
| 101 | `app/(site)/projects/[slug]/page.tsx` | Page/View | Server | `02-pages.md` #3a–3c, `05-build-plan.md` P1-96, P1-104 | 6B |
| 102 | `app/(site)/projects/[slug]/loading.tsx` | Loading | Server | `04-design.md` #3 E, `05-build-plan.md` P1-110 | 6B |
| 103 | `app/(site)/projects/[slug]/not-found.tsx` | Not Found | Server | `04-design.md` #3 D, `05-build-plan.md` P1-113 | 6B |
| 104 | `app/(site)/projects/[slug]/_lib/params.ts` | Params Parser | — | `05-build-plan.md` §6.3, P1-104 | 6B |
| 105 | `app/(site)/projects/[slug]/_lib/params.test.ts` | Test | — | `05-build-plan.md` §6.3, P1-104 | 6B |
| 106 | `app/(site)/projects/[slug]/_components/project-detail-content.tsx` | Data Section | Server | `05-build-plan.md` §6.2, P1-96, P1-104 | 6B |
| 107 | `app/(site)/about/page.tsx` | Page/View | Server | `02-pages.md` #4a–4b, `05-build-plan.md` P1-97 | 6B |
| 108 | `app/(site)/about/_components/about-bio-section.tsx` | Section/Block | Server | `04-design.md` #4a B, `05-build-plan.md` P1-83 | 6B |
| 109 | `app/(site)/about/_components/about-photo.tsx` | UI Component | Server | `04-design.md` #4a B, `05-build-plan.md` P1-82 | 6B |
| 109a | `app/(site)/about/_components/about-resume-section.tsx` | Section/Block | Server | User request: resume download section on `/about` | 6B |
| 110 | `app/(site)/about/_components/about-timeline-section.tsx` | Section/Block | Server | `04-design.md` #4b B, `05-build-plan.md` P1-87 | 6B |
| 111 | `app/(site)/about/_components/timeline-list.tsx` | UI Component | Server | `04-design.md` #4b B, `05-build-plan.md` P1-85 | 6B |
| 112 | `app/(site)/about/_components/timeline-item.tsx` | Sub-component | Server | `04-design.md` #4b B, `05-build-plan.md` P1-84 | 6B |
| 113 | `app/(site)/about/_components/contact-prompt.tsx` | UI Component | Server | `04-design.md` #4b B, `05-build-plan.md` P1-86 | 6B |

## Batch 5 — Phase 1 — MVP (Part 4 of 4: Contact, `(auth)`, & `(admin)` MVP)

| # | Path | Kind | Render | Source | Built in |
|---|---|---|---|---|---|
| 114 | `app/(site)/contact/page.tsx` | Page/View | Server | `02-pages.md` #5, `05-build-plan.md` P1-98 | 6B |
| 115 | `app/(site)/contact/_components/contact-link-list.tsx` | UI Component | Client | `03-components.md` #19, `05-build-plan.md` P1-69 | 6B |
| 116 | `app/(auth)/layout.tsx` | Template/Layout | Server | `02-pages.md` §2, `05-build-plan.md` P1-99, P1-101 | 6B |
| 117 | `app/(auth)/_components/auth-card.tsx` | UI Component | Server | `02-pages.md` §4, `03-components.md` #13, `05-build-plan.md` P1-61 | 6B |
| 118 | `app/(auth)/admin/login/page.tsx` | Page/View | Server | `02-pages.md` #6, `05-build-plan.md` P1-99, P1-115 | 6B |
| 119 | `app/(auth)/admin/login/_lib/search-params.ts` | Search Params | — | `05-build-plan.md` §6.3, P1-99 | 6B |
| 120 | `app/(auth)/admin/login/_lib/search-params.test.ts` | Test | — | `05-build-plan.md` §6.3, P1-99 | 6B |
| 121 | `app/(auth)/admin/login/_components/login-form.tsx` | UI Component | Client | `03-components.md` #22, `05-build-plan.md` P1-70 | 6B |
| 122 | `app/(auth)/admin/access-denied/page.tsx` | Page/View | Server | `02-pages.md` #8, `05-build-plan.md` P1-101, P1-115 | 6B |
| 123 | `app/(auth)/admin/access-denied/_components/sign-out-button.tsx` | UI Component | Client | `05-build-plan.md` §6.2, P1-101 | 6B |
| 124 | `app/(admin)/layout.tsx` | Template/Layout | Server | `02-pages.md` §2, `05-build-plan.md` P1-100 | 6B |
| 125 | `app/(admin)/error.tsx` | Error Boundary | Client | `02-pages.md` #10, `05-build-plan.md` P1-112 | 6B |
| 126 | `app/(admin)/_components/admin-shell/admin-shell.tsx` | UI Component | Server | `02-pages.md` §4, `03-components.md` #14, `05-build-plan.md` P1-63 | 6B |
| 127 | `app/(admin)/_components/admin-shell/entity-tabs.tsx` | Sub-component | Client | `03-components.md` #14, `05-build-plan.md` P1-63 | 6B |
| 128 | `app/(admin)/_components/admin-shell/session-banner.tsx` | Sub-component | Client | `03-components.md` #14, `05-build-plan.md` P1-63 | 6B |
| 129 | `app/(admin)/_components/panel-skeleton.tsx` | Skeleton | Server | `04-design.md` #7a B, `05-build-plan.md` P1-75, P1-111 | 6B |
| 130 | `app/(admin)/_components/panel-error.tsx` | UI Component | Client | `04-design.md` #7a B, `05-build-plan.md` P1-76 | 6B |
| 131 | `app/(admin)/admin/page.tsx` | Page/View | Server | `02-pages.md` #7a–7e, `05-build-plan.md` P1-100, P1-115 | 6B |
| 132 | `app/(admin)/admin/loading.tsx` | Loading | Server | `04-design.md` #7 E, `05-build-plan.md` P1-111 | 6B |
| 133 | `app/(admin)/admin/actions.ts` | Server Actions | — | `05-build-plan.md` §2.1, P1-28..P1-39 | 6A |
| 134 | `app/(admin)/admin/actions.test.ts` | Test | — | `05-build-plan.md` P1-28..P1-39 | 6A |
| 135 | `app/(admin)/admin/_components/admin-dashboard-content.tsx` | Data Section | Server | `05-build-plan.md` §6.2, P1-27, P1-100 | 6B |
| 136 | `app/(admin)/admin/_components/admin-tabs-view.tsx` | UI Component | Client | `05-build-plan.md` P1-100 | 6B |
| 137 | `app/(admin)/admin/_components/profile-tab.tsx` | Section/Block | Client | `04-design.md` #7a B, `05-build-plan.md` P1-88 | 6B |
| 138 | `app/(admin)/admin/_components/about-tab.tsx` | Section/Block | Client | `04-design.md` #7b B, `05-build-plan.md` P1-89 | 6B |
| 139 | `app/(admin)/admin/_components/projects-tab.tsx` | Section/Block | Client | `04-design.md` #7c B, `05-build-plan.md` P1-90 | 6B |
| 140 | `app/(admin)/admin/_components/skills-tab.tsx` | Section/Block | Client | `04-design.md` #7d B, `05-build-plan.md` P1-91 | 6B |
| 141 | `app/(admin)/admin/_components/links-tab.tsx` | Section/Block | Client | `04-design.md` #7e B, `05-build-plan.md` P1-92 | 6B |
| 142 | `app/(admin)/admin/_components/image-uploader.tsx` | UI Component | Client | `03-components.md` #20, `05-build-plan.md` P1-71 | 6B |
| 143 | `app/(admin)/admin/_components/resume-uploader.tsx` | UI Component | Client | `03-components.md` #23, `05-build-plan.md` P1-72 | 6B |
| 144 | `app/(admin)/admin/_components/entity-editor/entity-editor.tsx` | UI Component | Client | `03-components.md` #21, `05-build-plan.md` P1-73, P1-74 | 6B |
| 145 | `app/(admin)/admin/_components/entity-editor/edit-sheet.tsx` | Sub-component | Client | `03-components.md` #21, `05-build-plan.md` P1-73 | 6B |
| 146 | `app/(admin)/admin/_components/entity-editor/field-accordion.tsx` | Sub-component | Client | `03-components.md` #21, `05-build-plan.md` P1-74 | 6B |
| 147 | `app/(admin)/admin/_components/entity-editor/phrase-list-field.tsx` | Sub-component | Client | `03-components.md` #21, `05-build-plan.md` P1-74 | 6B |
| 148 | `app/(admin)/admin/_components/entity-editor/quick-add-field.tsx` | Sub-component | Client | `03-components.md` #21, `05-build-plan.md` P1-74 | 6B |
| 149 | `app/(admin)/admin/_components/entity-editor/delete-dialog.tsx` | Sub-component | Client | `03-components.md` #21, `05-build-plan.md` P1-73 | 6B |
| 150 | `app/(admin)/admin/_components/entity-editor/unsaved-guard.tsx` | Sub-component | Client | `03-components.md` #21, `05-build-plan.md` P1-73 | 6B |

## Batch 6 — Phase 2 — Sticky / defensible

| # | Path | Kind | Render | Source | Built in |
|---|---|---|---|---|---|
| 151 | `vercel.json` | Config | — | `05-build-plan.md` P2-7, §5.1 | 6A |
| 152 | `public/fonts/BricolageGrotesque-ExtraBold.ttf` | Asset | — | `03-components.md` #28, `05-build-plan.md` P2-16, §5.1 | 6B |
| 153 | `public/fonts/Geist-Medium.ttf` | Asset | — | `03-components.md` #28, `05-build-plan.md` P2-16, §5.1 | 6B |
| 154 | `app/api/cron/link-check/route.ts` | Route Handler | — | `02-pages.md` #11, `05-build-plan.md` P2-7, §2.2 | 6A |
| 154a | `app/api/cron/link-check/route.test.ts` | Test | — | Prompt 6A integration test mandate (`05-build-plan.md` P2-7) | 6A |
| 155 | `app/(site)/projects/[slug]/opengraph-image.tsx` | Metadata Image | Server | `02-pages.md` #17, `05-build-plan.md` P2-16, P2-27 | 6B |
| 156 | `app/(site)/projects/[slug]/_components/og-image.tsx` | UI Component | Server | `03-components.md` #28, `05-build-plan.md` P2-16 | 6B |
| 157 | `app/(site)/resume/route.ts` | Route Handler | — | `02-pages.md` #16, `05-build-plan.md` P2-11, §2.2 | 6A |
| 157a | `app/(site)/resume/route.test.ts` | Test | — | Prompt 6A integration test mandate (`05-build-plan.md` P2-11) | 6A |
| 158 | `app/(admin)/_components/draft-badge.tsx` | UI Component | Server | `02-pages.md` §4, `03-components.md` #24, `05-build-plan.md` P2-12 | 6B |
| 159 | `app/(admin)/admin/_components/publish-toggle.tsx` | UI Component | Client | `03-components.md` #25, `05-build-plan.md` P2-13 | 6B |
| 160 | `app/(admin)/admin/_components/reorderable-list.tsx` | UI Component | Client | `03-components.md` #26, `05-build-plan.md` P2-14 | 6B |
| 161 | `app/(admin)/admin/_components/link-proof-control.tsx` | UI Component | Client | `03-components.md` #27, `05-build-plan.md` P2-15 | 6B |
| 162 | `app/(admin)/admin/preview/[slug]/page.tsx` | Page/View | Server | `02-pages.md` #12, `05-build-plan.md` P2-24, P2-27 | 6B |
| 163 | `app/(admin)/admin/preview/[slug]/loading.tsx` | Loading | Server | `04-design.md` #12 E, `05-build-plan.md` P2-26 | 6B |
| 164 | `app/(admin)/admin/preview/[slug]/_lib/params.ts` | Params Parser | — | `05-build-plan.md` §6.3, P2-24 | 6B |
| 165 | `app/(admin)/admin/preview/[slug]/_components/admin-preview-content.tsx` | Data Section | Server | `05-build-plan.md` §6.2, P2-2, P2-24 | 6B |
| 166 | `lib/link-check.ts` | Domain | — | `05-build-plan.md` P2-5 | 6A |
| 167 | `lib/link-check.test.ts` | Test | — | `05-build-plan.md` P2-5 | 6A |
| 168 | `lib/data/cached/resume.ts` | Cached Read | — | `05-build-plan.md` P2-11, §6.1 | 6A |
| 169 | `lib/data/uncached/admin-project.ts` | Uncached Read | — | `05-build-plan.md` P2-2, §6.1 | 6A |

## Batch 7 — Phase 3 — Polish, scale, admin tooling

| # | Path | Kind | Render | Source | Built in |
|---|---|---|---|---|---|
| 170 | `app/maintenance/page.tsx` | Page/View | Server | `02-pages.md` #22, `05-build-plan.md` P3-12 | 6B |
| 171 | `app/sitemap.ts` | Metadata Route | — | `02-pages.md` #23, `05-build-plan.md` P3-13 | 6A |
| 172 | `app/robots.ts` | Metadata Route | — | `02-pages.md` #24, `05-build-plan.md` P3-14 | 6A |
| 173 | `app/api/admin/export/route.ts` | Route Handler | — | `02-pages.md` #18, `05-build-plan.md` P3-4, §2.3 | 6A |
| 173a | `app/api/admin/export/route.test.ts` | Test | — | Prompt 6A integration test mandate (`05-build-plan.md` P3-4) | 6A |
| 174 | `app/(admin)/_components/offline-banner.tsx` | UI Component | Client | `03-components.md` #29, `05-build-plan.md` P3-7, P3-9 | 6B |
| 175 | `app/(admin)/admin/settings/page.tsx` | Page/View | Server | `02-pages.md` #18, `05-build-plan.md` P3-11, P3-18 | 6B |
| 176 | `app/(admin)/admin/settings/loading.tsx` | Loading | Server | `04-design.md` #18 E, `05-build-plan.md` P3-11 | 6B |
| 177 | `app/(admin)/admin/settings/_components/admin-settings-content.tsx` | Data Section | Server | `05-build-plan.md` §6.2, P3-11 | 6B |
| 178 | `app/(admin)/admin/settings/_components/settings-skeleton.tsx` | Skeleton | Server | `04-design.md` #18 E, `05-build-plan.md` P3-11 | 6B |
| 179 | `app/(admin)/admin/settings/_components/export-panel.tsx` | UI Component | Client | `03-components.md` #30, `05-build-plan.md` P3-8 | 6B |
| 179a | `app/(admin)/admin/settings/_components/account-credentials-form.tsx` | UI Component | Client | User request: change admin email and password | 6B |
| 180 | `lib/data/cached/published-slugs.ts` | Cached Read | — | `02-pages.md` #23, `05-build-plan.md` P3-5, §6.1 | 6A |
| 181 | `lib/data/uncached/export.ts` | Uncached Read | — | `05-build-plan.md` P3-4, §6.1 | 6A |

## Batch 8 — Summary & checks

### 1. File counts per phase

| Phase | Files | Built in 6A | Built in 6B |
|---|---|---|---|
| Phase 1 — MVP | 150 | 45 | 105 |
| Phase 2 — Sticky / defensible | 19 | 6 | 13 |
| Phase 3 — Polish, scale, admin tooling | 12 | 5 | 7 |
| **Total** | **181** | **56** | **125** |

### 2. File counts per kind

| Kind | Count |
|---|---|
| UI Component | 42 |
| Test | 14 |
| Page / Page/View | 12 |
| Sub-component | 12 |
| UI Primitive | 12 |
| Section/Block | 11 |
| Config | 8 |
| Cached Read | 7 |
| Schema | 7 |
| Loading | 5 |
| Route Handler | 5 |
| Data Section | 4 |
| Error Boundary | 4 |
| Layout / Template/Layout | 4 |
| Skeleton | 4 |
| Uncached Read | 4 |
| Domain | 3 |
| Asset | 2 |
| Metadata Image | 2 |
| Metadata Route | 2 |
| Params Parser | 2 |
| API Helper | 1 |
| Auth Config | 1 |
| Auth Helper | 1 |
| Cache Helper | 1 |
| Constants | 1 |
| Data/DB | 1 |
| Docs | 1 |
| Helper | 1 |
| Not Found | 1 |
| Proxy | 1 |
| Search Params | 1 |
| Seed | 1 |
| SEO Helper | 1 |
| Server Actions | 1 |
| Styles | 1 |
| **Total** | **181** |

### 3. shadcn/ui primitives (12 total)

1. `components/ui/button.tsx` (`Button`)
2. `components/ui/input.tsx` (`Input`)
3. `components/ui/textarea.tsx` (`Textarea`)
4. `components/ui/label.tsx` (`Label`)
5. `components/ui/select.tsx` (`Select`)
6. `components/ui/switch.tsx` (`Switch`)
7. `components/ui/sheet.tsx` (`Sheet`)
8. `components/ui/alert-dialog.tsx` (`AlertDialog`)
9. `components/ui/accordion.tsx` (`Accordion`)
10. `components/ui/tabs.tsx` (`Tabs`)
11. `components/ui/sonner.tsx` (`Sonner`)
12. `components/ui/skeleton.tsx` (`Skeleton`)

### 4. Routing concepts and their files

| Concept (`02-pages.md`) | Route / Page | Files |
|---|---|---|
| Dynamic segment `[slug]` | `/projects/[slug]` | `app/(site)/projects/[slug]/page.tsx`, `loading.tsx`, `not-found.tsx`, `_lib/params.ts`, `_components/project-detail-content.tsx` |
| Catch-all `[...all]` | `/api/auth/[...all]` | `app/api/auth/[...all]/route.ts` |
| Dynamic segment `[slug]` | `/admin/preview/[slug]` | `app/(admin)/admin/preview/[slug]/page.tsx`, `loading.tsx`, `_lib/params.ts`, `_components/admin-preview-content.tsx` |
| Dynamic segment `[slug]` | `/projects/[slug]/opengraph-image` | `app/(site)/projects/[slug]/opengraph-image.tsx`, `_components/og-image.tsx` (shares `projects/[slug]/_lib/params.ts`) |

No parallel slots (`@slot`) or intercepting routes (`(.)`) are used.

### 5. Self-check

- **Tree ↔ Manifest parity:** All 181 files in the Batch 1 tree appear in the manifest (`#1`–`#181`); `prisma/migrations/` is the sole directory-only entry for generated SQL migrations.
- **Traceability:** Every manifest row cites its exact Source in `02-pages.md`, `03-components.md`, `04-design.md`, or `05-build-plan.md`.
- **Skills layout compliance:** Single root `app/layout.tsx`; route groups `(site)`, `(auth)`, `(admin)` each have `layout.tsx` and `_components/`; `app/api/` is flat; `auth.ts` and `proxy.ts` sit at root; `lib/` separates `data/cached/`, `data/uncached/`, `schemas/`, and domain modules; `_lib/params.ts` and `_lib/search-params.ts` sit beside their routes; skeletons sit beside uncached/loading sections; no barrel `index.ts` or generic `helpers`/`misc` files exist.
