# 02 — Pages: RS (Rahul Singhadiya's Portfolio)

Roles (from 01-idea): public visitor (no login) and the single allowlisted **Admin**. `↑` = same as the first row of that page. `↺ #n` = reused page, first listed at row n.

## Phase 1 — MVP

| # | Page | Route | Route Group | Section | Auth (role) | Description | States | Backend (endpoint — purpose) | Page Component | Global Components | Primary CTA |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1a | Home | `/` | (site) | Hero | No | Monogram, name, one-line role, availability dot, social icons | error | `getHomeContent()` — profile, featured projects, skills, links | `HomePage` | SiteHeader, SiteFooter, InversionMask, PageTransition, RSMonogram, StatusDot, SocialIconBar | View work |
| 1b | Home | `/` | (site) | Selected Projects | No | 3 to 5 featured project rows with hover/tap preview | empty (section hidden) | ↑ | ↑ | ↑ + ProjectRow | ↑ |
| 1c | Home | `/` | (site) | Skills | No | Plain skill list | empty (section hidden) | ↑ | ↑ | ↑ | ↑ |
| 2 | Projects | `/projects` | (site) | — | No | Typographic index of published projects; hover/tap image reveal | loading, empty, error | `getProjects()` — published projects, ordered | `ProjectsIndexPage` | SiteHeader, SiteFooter, InversionMask, PageTransition, ProjectRow, EmptyState | Open a project |
| 3a | Project detail | `/projects/[slug]` | (site) | Header | No | Dynamic segment `[slug]`: one template serves every project; title, summary, GitHub/live links | loading, not-found, error | `getProjectBySlug(slug)` — project, images, stack | `ProjectDetailPage` | SiteHeader, SiteFooter, InversionMask, PageTransition, BackLink, ProjectDetailView | Open Live Demo |
| 3b | Project detail | `/projects/[slug]` | (site) | Images | No | 1 to 3 images | image-missing (typographic placeholder) | ↑ | ↑ | ↑ | ↑ |
| 3c | Project detail | `/projects/[slug]` | (site) | Stack | No | Tech tags | — | ↑ | ↑ | ↑ | ↑ |
| 4a | About | `/about` | (site) | Bio | No | Two-column photo + short bio, one column on mobile | empty (no photo, layout reflows) | `getAbout()` — bio, photo, timeline | `AboutPage` | SiteHeader, SiteFooter, InversionMask, PageTransition | Contact me |
| 4b | About | `/about` | (site) | Timeline | No | Plain education/timeline list | empty (section hidden) | ↑ | ↑ | ↑ | ↑ |
| 5 | Contact | `/contact` | (site) | — | No | One-line prompt + vertical social link rows; email copy; no form | empty (all links hidden, email only), error | `getSocialLinks()` — enabled links | `ContactPage` | SiteHeader, SiteFooter, InversionMask, PageTransition, RSMonogram | Copy email |
| 6 | Admin login | `/admin/login` | (auth) | — | No | GitHub OAuth + email/password; no sign-up link | loading, error (bad credentials), permission-denied (non-allowlisted → row 8) | `ALL /api/auth/[...all]` — Better Auth sign-in, callback, sign-out, session (catch-all) | `AdminLoginPage` | AuthCard, RSMonogram, Toaster | Sign in |
| 7a | Admin dashboard | `/admin` | (admin) | Profile tab | Yes — Admin | Edit name, role, availability, hero line, photo; sign-out in shell | loading, error, validation-error, upload-error, permission-denied (no session → row 6) | `getAdminSession()` — guard on every request; `getAdminContent()` — all entities; `saveProfile` — update profile; `POST /api/upload/sign` — Cloudinary signed upload | `AdminDashboardPage` | AdminShell, Toaster, EmptyState | Save |
| 7b | Admin dashboard | `/admin` | (admin) | About tab | Yes — Admin | Edit bio, photo, timeline items | validation-error, upload-error | `saveAbout` — update about + timeline | ↑ | ↑ | ↑ |
| 7c | Admin dashboard | `/admin` | (admin) | Projects tab | Yes — Admin | Create, edit, delete projects and images | empty, validation-error (duplicate slug) | `upsertProject` — create/update; `deleteProject` — remove | ↑ | ↑ | ↑ |
| 7d | Admin dashboard | `/admin` | (admin) | Skills tab | Yes — Admin | Create, edit, delete skills | empty, validation-error | `upsertSkill` — create/update; `deleteSkill` — remove | ↑ | ↑ | ↑ |
| 7e | Admin dashboard | `/admin` | (admin) | Social links tab | Yes — Admin | Edit links; feeds `/contact`, hero, footer | empty, validation-error (invalid URL) | `upsertLink` — create/update; `deleteLink` — remove | ↑ | ↑ | ↑ |
| 8 | Access denied | `/admin/access-denied` | (auth) | — | No | Signed-in account is not the allowlisted admin; offers sign-out | permission-denied | None (static); sign-out via `/api/auth/[...all]` | `AccessDeniedPage` | AuthCard, ErrorState | Sign out |
| 9 | Not found (404) | (any unmatched URL) | (root) | — | No | Styled 404; also served for unknown project slugs via `notFound()` | not-found | None (static) | `NotFoundPage` | RSMonogram, ErrorState, BackLink | Back home |
| 10 | Server error (500) | (any route on unhandled error) | (root) | — | No | `error.tsx` + `global-error.tsx` with retry | error | None (static) | `ErrorPage` | RSMonogram, ErrorState | Try again |

No sign-up, onboarding, or email-reset pages: 01-idea disables sign-up and drops Resend (recovery is GitHub OAuth). Offline is a state (admin save banner), not a route: no PWA in the stack.

## Phase 2 — Sticky / defensible

| # | Page | Route | Route Group | Section | Auth (role) | Description | States | Backend (endpoint — purpose) | Page Component | Global Components | Primary CTA |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 11 | Admin dashboard (↺ #7) | `/admin` | (admin) | — | Yes — Admin | Reused from Phase 1: drag-to-reorder, Draft/Published toggle on projects, skills, links; resume upload (Profile tab); per-project "Re-check link" | error (reorder failed), upload-error (not a PDF / too large) | `reorderItems(entity, ids)` — save order; `setPublishState(entity, id, published)` — draft/publish; `saveResume(publicId)` — store resume; `recheckLink(projectId)` — probe now; `GET /api/cron/link-check` — daily demo-URL probe (cron secret) | ↑ #7 | AdminShell, Toaster, EmptyState, DraftBadge | Publish |
| 12 | Admin preview | `/admin/preview/[slug]` | (admin) | — | Yes — Admin | Dynamic segment `[slug]`: view any project, including drafts, with a Draft badge | loading, not-found, permission-denied (→ row 6) | `getProjectBySlugAdmin(slug)` — project including drafts | `ProjectPreviewPage` | AdminShell, DraftBadge, ProjectDetailView, BackLink | Publish |
| 13 | Projects (↺ #2) | `/projects` | (site) | — | No | Reused from Phase 1: adds live-proof dot per row; drafts excluded | offline (proof shown as "Offline") | `getProjects()` — now includes proof status | ↑ #2 | ↑ #2 + StatusDot | ↑ #2 |
| 14 | Project detail (↺ #3) | `/projects/[slug]` | (site) | — | No | Reused from Phase 1: adds "Live · checked 2d ago" dot beside the demo link; draft slug returns 404 | offline (proof shown as "Offline") | `getProjectBySlug(slug)` — now includes proof status | ↑ #3 | ↑ #3 + StatusDot | ↑ #3 |
| 15 | Home (↺ #1) | `/` | (site) | — | No | Reused from Phase 1: adds hero "Resume" link, hidden when none uploaded | empty (no resume, link hidden) | `getHomeContent()` — now includes resume URL | ↑ #1 | ↑ #1 | ↑ #1 |
| 16 | Resume | `/resume` | (site) | — | No | Route handler: 307 redirect to the current Cloudinary PDF; URL never changes | empty (no resume → 404) | `GET /resume` — redirect to current resume | None (route handler) | None | Download resume |
| 17 | Project OG image | `/projects/[slug]/opengraph-image` | (site) | — | No | Dynamic segment `[slug]`: 1200×630 social card from title + monogram | error (falls back to generic monogram card) | `GET /projects/[slug]/opengraph-image` — generate image | `OgImage` | None | — (link-preview asset) |

## Phase 3 — Polish, scale, admin tooling

| # | Page | Route | Route Group | Section | Auth (role) | Description | States | Backend (endpoint — purpose) | Page Component | Global Components | Primary CTA |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 18 | Admin settings | `/admin/settings` | (admin) | — | Yes — Admin | Export all content as JSON; sign-out | loading (exporting), empty (zero rows still exports), error, offline, permission-denied (→ row 6) | `GET /api/admin/export` — JSON download | `AdminSettingsPage` | AdminShell, Toaster | Export JSON |
| 19 | Admin dashboard (↺ #7) | `/admin` | (admin) | — | Yes — Admin | Reused: saves revalidate affected pages at once, "Saved, live in seconds"; failed revalidation shows an error | revalidation-error, offline | None new (server actions revalidate) | ↑ #7 | ↑ #11 | ↑ #7 |
| 20 | Admin login (↺ #6) | `/admin/login` | (auth) | — | No | Reused: repeated failed logins are throttled | rate-limited | `ALL /api/auth/[...all]` — rate limit added | ↑ #6 | ↑ #6 | ↑ #6 |
| 21 | Home (↺ #1) | `/` | (site) | — | No | Reused: keyboard-operable InversionMask and reduced-motion fallback on all (site) pages; Person JSON-LD and metadata on Home/About | reduced-motion | None new | ↑ #1 | ↑ #1 | ↑ #1 |
| 22 | Maintenance | `/maintenance` | (root) | — | No | Shown on public routes when maintenance flag is on (proxy rewrite); admin stays reachable | maintenance | None (static) | `MaintenancePage` | RSMonogram, ErrorState | Refresh |
| 23 | Sitemap | `/sitemap.xml` | (root) | — | No | Metadata route listing published pages and project slugs; excludes drafts | — | `getPublishedSlugs()` — published slugs | `sitemap.ts` | None | — (crawler asset) |
| 24 | Robots | `/robots.txt` | (root) | — | No | Allows public pages, disallows `/admin`, links sitemap | — | None (static) | `robots.ts` | None | — (crawler asset) |

## Summary tables

### 1. Phase summary
| Phase | Page Count | Endpoint Count | New Pages | Reused Pages |
|---|---|---|---|---|
| Phase 1 — MVP | 10 | 17 | 10 | 0 |
| Phase 2 — Sticky / defensible | 7 | 8 | 3 | 4 |
| Phase 3 — Polish, scale, admin tooling | 7 | 2 | 4 | 3 |

### 2. Route group registry
| Route Group | Pages Using It | Shell/Layout (≤20 words) |
|---|---|---|
| (site) | 7 | 760px centered column, SiteHeader, SiteFooter, InversionMask, PageTransition; public, read-only. |
| (auth) | 2 | Centered AuthCard on plain black/white; no site nav or footer. |
| (admin) | 3 | AdminShell with entity tabs and sign-out; every request re-checks Admin session server-side. |
| (root) | 5 | Root layout only: fonts, theme class; global 404, error, maintenance, sitemap, robots. |

### 3. Routing concepts registry
| Concept | Route / Page | Why it is needed (≤15 words) | Phase |
|---|---|---|---|
| Dynamic segment `[slug]` | `/projects/[slug]` | One template serves every project record. | Phase 1 |
| Catch-all `[...all]` | `/api/auth/[...all]` | Better Auth serves all its sign-in, callback, session paths here. | Phase 1 |
| Dynamic segment `[slug]` | `/admin/preview/[slug]` | Preview any project, including drafts, before publishing. | Phase 2 |
| Dynamic segment `[slug]` | `/projects/[slug]/opengraph-image` | Generate a distinct share card per project. | Phase 2 |

No parallel slots or intercepting routes: plain routes only for everything else.

### 4. Global component registry
| Component | Used On (page count) | Purpose | First Introduced (phase) |
|---|---|---|---|
| SiteHeader | 5 | Nav (Home, Projects, About, Contact), RS logo, theme toggle | Phase 1 |
| SiteFooter | 5 | Monogram, social icons, copyright | Phase 1 |
| InversionMask | 5 | Cursor/tap black-white inversion layer | Phase 1 |
| PageTransition | 5 | Short enter/exit motion between public pages | Phase 1 |
| RSMonogram | 6 | "RS" logo and visual anchor | Phase 1 |
| SocialIconBar | 5 | Social icons in Home hero and SiteFooter | Phase 1 |
| StatusDot | 3 | Availability dot; live-proof dot from Phase 2 | Phase 1 |
| ProjectRow | 2 | Typographic project row with hover/tap preview | Phase 1 |
| ProjectDetailView | 2 | Shared project detail body (public and admin preview) | Phase 1 |
| BackLink | 3 | Back to home, projects, or admin | Phase 1 |
| EmptyState | 2 | One-line empty message for lists | Phase 1 |
| ErrorState | 4 | Large typographic message with a recovery action | Phase 1 |
| AuthCard | 2 | Centered card for login and access-denied | Phase 1 |
| AdminShell | 3 | Admin layout: tabs, sign-out, session guard | Phase 1 |
| Toaster | 3 | Save, error, and upload feedback toasts | Phase 1 |
| DraftBadge | 2 | Marks unpublished items | Phase 2 |
