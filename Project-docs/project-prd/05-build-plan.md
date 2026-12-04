# 05 — Build Plan: RS (Rahul Singhadiya's Portfolio)

Stack (fixed by `01-idea.md`): Next.js 16 (App Router) + TypeScript, Tailwind + shadcn/ui, Motion, Better Auth, Neon Postgres + Prisma, Cloudinary, Zod, Vercel (Hobby) with Vercel Cron. Phase names follow `02-pages.md`: Phase 1 — MVP, Phase 2 — Sticky / defensible, Phase 3 — Polish, scale, admin tooling.

## 1. Data schema

Notes that apply to every table below:
- **Auth library:** `01-idea.md` replaced Auth.js with Better Auth, so the auth models are Better Auth's core four (User, Session, Account, Verification). Verification replaces Auth.js's VerificationToken; it is required by the library but unused, since no email flows exist.
- **Role model:** there is one role, Admin, the single allowlisted site owner. Visitors are not accounts. A signed-in account that is not the owner has no role and is sent to Access denied.
- **Singletons:** Profile and About each hold exactly one row.
- **Soft delete:** Projects, Skills, Social links, and Timeline items carry a deleted-at timestamp so the 10-second Undo in `04-design.md` works across page reloads; all public and admin reads ignore rows with a deleted-at value, and rows older than one day are purged (with their Cloudinary files) on the next admin save.
- **Draft status:** the status field exists from Phase 1 with every row published; the draft/publish controls ship in Phase 2.
- **Images and files:** Cloudinary files are stored as a secure link plus a public ID (needed to delete or replace them).

### 1.1 Enums

| Enum Name | Values | Used By | Phase |
|---|---|---|---|
| UserRole | ADMIN | User.role (empty means signed in but not the site owner) | MVP |
| ProjectCategory | FULL_STACK, FRONTEND, BACKEND, CLOUD (shown as Full-Stack, Frontend, Backend, Cloud) | Project.category | MVP |
| PublishStatus | DRAFT, PUBLISHED | Project.status, Skill.status, SocialLink.status | MVP (stored); controls in Phase 2 |
| SocialPlatform | EMAIL, GITHUB, LINKEDIN, X | SocialLink.platform | MVP |
| LinkProofStatus | UNCHECKED, LIVE, OFFLINE | Project.proofStatus | Phase 2 |

### 1.2 Auth models (Better Auth)

**User**

| Field | Type | Required/Optional | Relationship | Index? | Phase |
|---|---|---|---|---|---|
| id | String, primary key | Required | n/a | Primary | MVP |
| name | String | Required | n/a | No | MVP |
| email | String | Required | n/a | Unique | MVP |
| emailVerified | Boolean, default false | Required | n/a | No | MVP |
| image | String (link) | Optional | n/a | No | MVP |
| role | UserRole | Optional | n/a | No | MVP |
| createdAt | Date and time | Required | n/a | No | MVP |
| updatedAt | Date and time | Required | n/a | No | MVP |

**Session**

| Field | Type | Required/Optional | Relationship | Index? | Phase |
|---|---|---|---|---|---|
| id | String, primary key | Required | n/a | Primary | MVP |
| token | String | Required | n/a | Unique | MVP |
| userId | String | Required | Many sessions belong to one User (delete with user) | Yes | MVP |
| expiresAt | Date and time | Required | n/a | No | MVP |
| ipAddress | String | Optional | n/a | No | MVP |
| userAgent | String | Optional | n/a | No | MVP |
| createdAt, updatedAt | Date and time | Required | n/a | No | MVP |

**Account** (holds the GitHub link and the email/password credential)

| Field | Type | Required/Optional | Relationship | Index? | Phase |
|---|---|---|---|---|---|
| id | String, primary key | Required | n/a | Primary | MVP |
| accountId | String | Required | n/a | Unique together with providerId | MVP |
| providerId | String (github or credential) | Required | n/a | Unique together with accountId | MVP |
| userId | String | Required | Many accounts belong to one User (delete with user) | Yes | MVP |
| accessToken, refreshToken, idToken | String | Optional | n/a | No | MVP |
| accessTokenExpiresAt, refreshTokenExpiresAt | Date and time | Optional | n/a | No | MVP |
| scope | String | Optional | n/a | No | MVP |
| password | String (hashed) | Optional | n/a | No | MVP |
| createdAt, updatedAt | Date and time | Required | n/a | No | MVP |

**Verification**

| Field | Type | Required/Optional | Relationship | Index? | Phase |
|---|---|---|---|---|---|
| id | String, primary key | Required | n/a | Primary | MVP |
| identifier | String | Required | n/a | Yes | MVP |
| value | String | Required | n/a | No | MVP |
| expiresAt | Date and time | Required | n/a | No | MVP |
| createdAt, updatedAt | Date and time | Required | n/a | No | MVP |

**RateLimit** (Better Auth rate-limit storage in the database)

| Field | Type | Required/Optional | Relationship | Index? | Phase |
|---|---|---|---|---|---|
| id | String, primary key | Required | n/a | Primary | Phase 3 |
| key | String | Required | n/a | Unique | Phase 3 |
| count | Integer | Required | n/a | No | Phase 3 |
| lastRequest | Big integer (milliseconds) | Required | n/a | No | Phase 3 |

### 1.3 Content models

**Profile** (singleton; powers the home identity card and the Profile tab)

| Field | Type | Required/Optional | Relationship | Index? | Phase |
|---|---|---|---|---|---|
| id | String, primary key, one fixed value | Required | n/a | Primary | MVP |
| name | String | Required | n/a | No | MVP |
| role | String (for example Full-Stack Developer) | Required | n/a | No | MVP |
| description | String, up to 200 characters | Optional | n/a | No | MVP |
| location | String | Optional | n/a | No | MVP |
| pronouns | String | Optional | n/a | No | MVP |
| photoUrl | String (link) | Optional | n/a | No | MVP |
| photoPublicId | String | Optional | n/a | No | MVP |
| photoAlt | String | Optional | n/a | No | MVP |
| typingPhrases | List of strings, up to 6, each up to 30 characters | Required (may be empty) | n/a | No | MVP |
| availabilityEnabled | Boolean, default true | Required | n/a | No | MVP |
| availabilityText | String, default "Open to work" | Optional | n/a | No | MVP |
| resumeUrl | String (link) | Optional | n/a | No | MVP |
| resumePublicId | String | Optional | n/a | No | MVP |
| resumeFileName | String | Optional | n/a | No | MVP |
| resumeSizeBytes | Integer | Optional | n/a | No | MVP |
| updatedAt | Date and time | Required | n/a | No | MVP |

**About** (singleton)

| Field | Type | Required/Optional | Relationship | Index? | Phase |
|---|---|---|---|---|---|
| id | String, primary key, one fixed value | Required | n/a | Primary | MVP |
| bio | Long text (paragraphs separated by a blank line) | Required | n/a | No | MVP |
| photoUrl | String (link) | Optional | n/a | No | MVP |
| photoPublicId | String | Optional | n/a | No | MVP |
| photoAlt | String | Optional | n/a | No | MVP |
| updatedAt | Date and time | Required | n/a | No | MVP |

**TimelineItem**

| Field | Type | Required/Optional | Relationship | Index? | Phase |
|---|---|---|---|---|---|
| id | String, primary key | Required | n/a | Primary | MVP |
| period | String | Required | n/a | No | MVP |
| title | String | Required | n/a | No | MVP |
| detail | String | Optional | n/a | No | MVP |
| sortOrder | Integer | Required | n/a | Yes | MVP |
| deletedAt | Date and time | Optional | n/a | Yes | MVP |
| createdAt, updatedAt | Date and time | Required | n/a | No | MVP |

**Project**

| Field | Type | Required/Optional | Relationship | Index? | Phase |
|---|---|---|---|---|---|
| id | String, primary key | Required | n/a | Primary | MVP |
| slug | String, lowercase letters, digits, hyphens | Required | n/a | Unique | MVP |
| title | String | Required | n/a | No | MVP |
| tagline | String | Required | n/a | No | MVP |
| summary | Long text | Required | n/a | No | MVP |
| category | ProjectCategory | Required | n/a | No | MVP |
| liveUrl | String (link) | Optional | n/a | No | MVP |
| githubUrl | String (link) | Optional | n/a | No | MVP |
| stack | List of strings (technology names) | Required (may be empty) | n/a | No | MVP |
| featured | Boolean, default false | Required | n/a | No | MVP |
| sortOrder | Integer | Required | n/a | Together with status | MVP |
| status | PublishStatus, default PUBLISHED | Required | n/a | Together with sortOrder | MVP (stored); controls Phase 2 |
| proofStatus | LinkProofStatus, default UNCHECKED | Required | n/a | No | Phase 2 |
| proofCheckedAt | Date and time | Optional | n/a | No | Phase 2 |
| proofHttpStatus | Integer | Optional | n/a | No | Phase 2 |
| deletedAt | Date and time | Optional | n/a | Yes | MVP |
| createdAt, updatedAt | Date and time | Required | n/a | No | MVP |

**ProjectImage**

| Field | Type | Required/Optional | Relationship | Index? | Phase |
|---|---|---|---|---|---|
| id | String, primary key | Required | n/a | Primary | MVP |
| projectId | String | Required | Many images belong to one Project (delete with project); at most three per project, enforced when saving | Together with sortOrder | MVP |
| url | String (link) | Required | n/a | No | MVP |
| publicId | String | Required | n/a | No | MVP |
| alt | String | Required | n/a | No | MVP |
| width, height | Integer | Required | n/a | No | MVP |
| sortOrder | Integer | Required | n/a | Together with projectId | MVP |

**Skill**

| Field | Type | Required/Optional | Relationship | Index? | Phase |
|---|---|---|---|---|---|
| id | String, primary key | Required | n/a | Primary | MVP |
| name | String | Required | n/a | Unique among rows not deleted | MVP |
| sortOrder | Integer | Required | n/a | Together with status | MVP |
| status | PublishStatus, default PUBLISHED | Required | n/a | Together with sortOrder | MVP (stored); controls Phase 2 |
| deletedAt | Date and time | Optional | n/a | Yes | MVP |
| createdAt, updatedAt | Date and time | Required | n/a | No | MVP |

**SocialLink**

| Field | Type | Required/Optional | Relationship | Index? | Phase |
|---|---|---|---|---|---|
| id | String, primary key | Required | n/a | Primary | MVP |
| platform | SocialPlatform | Required | n/a | Unique among rows not deleted (one link per platform) | MVP |
| url | String (full link, or an email address for EMAIL) | Required | n/a | No | MVP |
| handle | String (display text shown on the Contact page) | Required | n/a | No | MVP |
| sortOrder | Integer | Required | n/a | Together with status | MVP |
| status | PublishStatus, default PUBLISHED (the Phase 1 "Visible" switch maps to this) | Required | n/a | Together with sortOrder | MVP (stored); controls Phase 2 |
| deletedAt | Date and time | Optional | n/a | Yes | MVP |
| createdAt, updatedAt | Date and time | Required | n/a | No | MVP |

### 1.4 Relationships summary

| From | To | Type | On delete |
|---|---|---|---|
| Session | User | Many to one | Delete sessions with the user |
| Account | User | Many to one | Delete accounts with the user |
| ProjectImage | Project | Many to one (max three) | Delete images with the project |
| Profile, About, Skill, SocialLink, TimelineItem | none | Standalone | n/a |

## 2. API design

**Method legend:** READ is a server-side data function called while rendering a page (no public URL); ACTION is a Next.js server action called from a form or button; GET, POST, and ALL are route handlers with a real URL. Names and routes are exactly those in `02-pages.md`. Every admin READ and ACTION first calls `getAdminSession()`, validates input with Zod, and returns either success or a list of field errors; every content ACTION also refreshes the cached pages it affects (tags are defined in section 6).

### 2.1 Phase 1 — MVP

| Method | Route | Purpose | Auth (role) | Phase |
|---|---|---|---|---|
| READ | `getHomeContent()` | Profile, featured published projects, published skills, visible social links, and the resume link for the Home page | Public | MVP |
| READ | `getProjects()` | All published projects in admin order, with thumbnails, for the Projects page | Public | MVP |
| READ | `getProjectBySlug(slug)` | One published project with images and stack; a missing or unpublished slug returns nothing so the page shows 404 | Public | MVP |
| READ | `getAbout()` | Bio, photo, and timeline items for the About page | Public | MVP |
| READ | `getSocialLinks()` | Published links in order for Contact, the footer, and the Home hero | Public | MVP |
| ALL | `/api/auth/[...all]` | Better Auth: email and password sign-in, GitHub sign-in start and callback, session lookup, sign-out; sign-up disabled; a hook admits only the allowlisted owner and gives everyone else no role | Public (login screen) | MVP |
| READ | `getAdminSession()` | Guard helper: returns the owner, or tells the caller to go to Admin login (no session) or Access denied (not the owner) | Admin | MVP |
| POST | `/api/upload/sign` | Returns signed Cloudinary upload settings for one image or one PDF, enforcing type and 5 MB size | Admin | MVP |
| READ | `getAdminContent()` | Everything the dashboard tabs need (profile, about, timeline, projects, skills, links), excluding soft-deleted rows | Admin | MVP |
| ACTION | `saveProfile` | Update identity, details, typing phrases, and availability | Admin | MVP |
| ACTION | `saveResume(publicId)` | Attach, replace, or (with no ID) remove the resume PDF; moved here from Phase 2 because the hero shows the download button from launch | Admin | MVP |
| ACTION | `saveAbout` | Update bio and photo (timeline items are handled separately below) | Admin | MVP |
| ACTION | `upsertTimelineItem` | Create or edit one timeline item | Admin | MVP |
| ACTION | `deleteTimelineItem` | Soft-delete one timeline item | Admin | MVP |
| ACTION | `upsertProject` | Create or edit a project, its stack, and up to three images; rejects duplicate slugs | Admin | MVP |
| ACTION | `deleteProject` | Soft-delete a project | Admin | MVP |
| ACTION | `upsertSkill` | Create or edit a skill; rejects duplicate names | Admin | MVP |
| ACTION | `deleteSkill` | Soft-delete a skill | Admin | MVP |
| ACTION | `upsertLink` | Create or edit a social link; one per platform; the Visible switch sets its status | Admin | MVP |
| ACTION | `deleteLink` | Soft-delete a social link | Admin | MVP |
| ACTION | `restoreItem(entity, id)` | Undo a delete within the 10-second window by clearing the deleted-at value | Admin | MVP |

### 2.2 Phase 2 — Sticky / defensible

| Method | Route | Purpose | Auth (role) | Phase |
|---|---|---|---|---|
| GET | `/resume` | Redirect to the current resume PDF served as `Rahul-Singhadiya-Resume.pdf`; 404 when none exists | Public | Phase 2 |
| GET | `/projects/[slug]/opengraph-image` | Generate the 1200x630 share card; unknown or draft slugs return the generic RS card | Public | Phase 2 |
| READ | `getProjectBySlugAdmin(slug)` | One project including drafts, for the admin preview | Admin | Phase 2 |
| GET | `/api/cron/link-check` | Daily probe of every published project's live URL (one retry for cold starts), saving status and time | System (cron secret, no user) | Phase 2 |
| ACTION | `reorderItems(entity, ids)` | Save a new order for projects, skills, or links | Admin | Phase 2 |
| ACTION | `setPublishState(entity, id, published)` | Switch a project, skill, or link between Draft and Published | Admin | Phase 2 |
| ACTION | `recheckLink(projectId)` | Probe one project's live URL now and return the result | Admin | Phase 2 |

Phase 2 also extends three Phase 1 reads without new routes: `getHomeContent()`, `getProjects()`, and `getProjectBySlug(slug)` add each project's link-proof status, and public reads keep excluding drafts.

### 2.3 Phase 3 — Polish, scale, admin tooling

| Method | Route | Purpose | Auth (role) | Phase |
|---|---|---|---|---|
| GET | `/api/admin/export` | Download all content as one JSON file named with today's date; works with no content | Admin | Phase 3 |
| READ | `getPublishedSlugs()` | Published project slugs and last-updated dates for the sitemap | Public | Phase 3 |
| GET | `/sitemap.xml` | Metadata route listing the four static pages and each published project (page route; backend is `getPublishedSlugs()`) | Public | Phase 3 |
| GET | `/robots.txt` | Metadata route allowing public pages, disallowing `/admin`, linking the sitemap (page route; no backend) | Public | Phase 3 |
| ACTION | `retryRevalidation(scope)` | Re-run the page refresh after a save when the first attempt failed ("Retry update") | Admin | Phase 3 |

Phase 3 also adds login rate limiting inside `/api/auth/[...all]` (no new route) and the maintenance switch, which is an environment flag read by the proxy, not an endpoint.

### 2.4 Changes versus `02-pages.md`

| Item | Change | Reason |
|---|---|---|
| Prompt 2 endpoints dropped or renamed | None; every endpoint appears above under its original name | Routes must match exactly |
| `saveResume(publicId)` | Moved from Phase 2 to Phase 1 | `03-components.md` and `04-design.md` ship ResumeUploader and the hero button at launch |
| `saveAbout` | Narrowed to bio and photo | Timeline items now save one at a time from the side sheet |
| `upsertTimelineItem`, `deleteTimelineItem` | New, added in Prompt 4 design (timeline sheet) | `02-pages.md` folded timeline into `saveAbout` |
| `restoreItem(entity, id)` | New | The 10-second Undo in `04-design.md` needs a restore call |
| `retryRevalidation(scope)` | New | The "Retry update" toast action in `04-design.md` Page 19 |
| `getAdminSession()` | Kept as a server helper, not a public URL | It is a guard, not an endpoint a browser calls |
| Totals | Phase 1: 21 (17 original + 1 moved + 3 new), Phase 2: 7, Phase 3: 5 (including the two metadata routes) | n/a |

## 3. Component build order

Source: the component list in `03-components.md` (Batches 1 to 3), plus every component `04-design.md` flagged "New — not in component library" (marked "new, added in Prompt 4" in Purpose). Elements from `03-components.md` become their own entry only when reused or large enough to need a file (ThemeToggle, MobileDock, TransitionLink, Reveal); the rest are built inside their parent. Order: shadcn/ui primitives, then shared layout, then feature components, then page-section wrappers; within each group, a component comes after anything it uses. Page names are those in `02-pages.md`; "all public" means Home, Projects, Project detail, About, and Contact; "all admin" means Admin dashboard, Admin preview, and Admin settings.

### 3.1 shadcn/ui primitives (restyled to the Foundation: radii by role, no shadows, `focus-ring`)

| # | Component | Purpose | Pages using it | shadcn base | Phase |
|---|---|---|---|---|---|
| 1 | Button | Pill and field-radius buttons in primary, surface, and ghost looks, with the press spring | All pages with actions | Button | Phase 1 |
| 2 | Input | 52px text, email, and password fields with `border-field` outline | Admin login, Admin dashboard | Input | Phase 1 |
| 3 | Textarea | Bio and summary fields | Admin dashboard | Textarea | Phase 1 |
| 4 | Label | Field labels above controls | Admin login, Admin dashboard | Label | Phase 1 |
| 5 | Select | Category and platform pickers | Admin dashboard | Select | Phase 1 |
| 6 | Switch | Availability, Featured, and Visible switches; base for PublishToggle | Admin dashboard | Switch | Phase 1 |
| 7 | Sheet | Side or full-screen edit panel | Admin dashboard | Sheet | Phase 1 |
| 8 | AlertDialog | Delete and discard-changes confirmations | Admin dashboard | AlertDialog | Phase 1 |
| 9 | Accordion | Collapsible Profile form groups | Admin dashboard | Accordion | Phase 1 |
| 10 | Tabs | Accessible base for the admin tab track | All admin | Tabs | Phase 1 |
| 11 | Sonner | Toast engine behind Toaster | Admin login, all admin | Sonner | Phase 1 |
| 12 | Skeleton | Pulsing placeholder blocks | Projects, Project detail, Admin dashboard, Admin settings | Skeleton | Phase 1 |

### 3.2 Shared layout and global components

| # | Component | Purpose | Pages using it | shadcn base | Phase |
|---|---|---|---|---|---|
| 13 | RSMonogram | The "RS" badge in small and medium sizes | Header, footer, Admin login, Access denied, 404, 500, Maintenance | None | Phase 1 |
| 14 | ThemeToggle | Light/dark switch with the expanding-circle flip | All public, all admin | Button | Phase 1 |
| 15 | TransitionLink | Internal link that starts the iris transition (new in the component library) | All public | None | Phase 1 |
| 16 | Reveal | Rise and clip reveal wrapper for text and images (new in the component library) | All public | None | Phase 1 |
| 17 | PageTransition | Iris cover and collapse between routes | All public | None | Phase 1 |
| 18 | ScrollProgress | Thin reading-progress bar, replaces the cursor lens (new in the component library) | All public | None | Phase 1 |
| 19 | SiteHeader | Top navigation bar with active-link pill, skip link, and theme toggle | All public | Button | Phase 1 |
| 20 | MobileDock | Floating four-item bottom navigation on mobile | All public | None | Phase 1 |
| 21 | SocialIconBar | Icon links in on-card and on-ground variants | Home, footer on all public | None | Phase 1 |
| 22 | SiteFooter | Identity tile, social links, copyright | All public | None | Phase 1 |
| 23 | StatusDot | Availability bubble now, live-proof dot later | Home, Projects, Project detail | None | Phase 1 |
| 24 | BackLink | Pill link back to the previous level | Project detail, 404, Admin preview | Button | Phase 1 |
| 25 | EmptyState | Tile that says a list is empty and offers the next step | Projects, Admin dashboard, Admin preview | Button | Phase 1 |
| 26 | ErrorState | Large code, message, and one recovery action | Access denied, 404, 500, Maintenance | Button | Phase 1 |
| 27 | PageIntro | Page heading plus one intro line; new, added in Prompt 4 | Projects, About, Contact | None | Phase 1 |
| 28 | AuthCard | Centered tile for sign-in and access-denied | Admin login, Access denied | None | Phase 1 |
| 29 | Toaster | Inverted toast tile with glyph, action, and timer | Admin login, all admin | Sonner | Phase 1 |
| 30 | AdminShell | Admin header, tab track, session banner, and panel region | All admin | Tabs | Phase 1 |

### 3.3 Feature components, Phase 1

| # | Component | Purpose | Pages using it | shadcn base | Phase |
|---|---|---|---|---|---|
| 31 | ProjectRow | Repository-style project tile with thumbnail, summary, and link buttons | Home, Projects | Button | Phase 1 |
| 32 | ProjectDetailView | Shared project header, images, and stack | Project detail, Admin preview | Button | Phase 1 |
| 33 | TypewriterText | Character-by-character typing and deleting of the phrase list | Home | None | Phase 1 |
| 34 | ProfileCard | GitHub-style identity card with avatar, facts, links, and resume button | Home | Button | Phase 1 |
| 35 | SkillMarquee | Full-bleed two-row skills band with pause toggle | Home | Button | Phase 1 |
| 36 | ContactLinkList | Contact tiles with email copy | Contact | Button | Phase 1 |
| 37 | LoginForm | GitHub and email/password sign-in | Admin login | Button, Input, Label | Phase 1 |
| 38 | ImageUploader | Signed Cloudinary upload for avatar and media images | Admin dashboard | Input, Label, Button | Phase 1 |
| 39 | ResumeUploader | Resume PDF upload, replace, and remove (moved from Phase 2) | Admin dashboard | Input, Button | Phase 1 |
| 40 | EntityEditor | List-and-sheet pattern plus form-only mode with quick-add and phrase list | Admin dashboard | Sheet, AlertDialog, Input, Textarea, Select, Switch, Accordion, Label, Button | Phase 1 |
| 41 | PanelSkeleton | Loading placeholder for any admin tab; new, added in Prompt 4 | Admin dashboard | Skeleton | Phase 1 |
| 42 | PanelError | Inline failure panel with retry; new, added in Prompt 4 | Admin dashboard, Admin preview, Admin settings | Button | Phase 1 |

### 3.4 Page-section wrappers, Phase 1 (all new, added in Prompt 4; one component per file)

| # | Component | Purpose | Pages using it | shadcn base | Phase |
|---|---|---|---|---|---|
| 43 | SectionLink | Surface pill link with ink hover fill (new, added in Prompt 4) | Home | Button | Phase 1 |
| 44 | HeroSection | Places ProfileCard on Home (new, added in Prompt 4) | Home | None | Phase 1 |
| 45 | SelectedProjectsSection | Heading, featured rows, and "All projects" link (new, added in Prompt 4) | Home | None | Phase 1 |
| 46 | SkillsSection | Heading and SkillMarquee (new, added in Prompt 4) | Home | None | Phase 1 |
| 47 | ProjectsIndexSection | Intro and the list of ProjectRows (new, added in Prompt 4) | Projects | None | Phase 1 |
| 48 | AboutPhoto | Portrait with clip reveal (new, added in Prompt 4) | About | None | Phase 1 |
| 49 | AboutBioSection | Tile holding portrait and bio (new, added in Prompt 4) | About | None | Phase 1 |
| 50 | TimelineItem | One timeline tile (new, added in Prompt 4) | About | None | Phase 1 |
| 51 | TimelineList | Stack of timeline tiles (new, added in Prompt 4) | About | None | Phase 1 |
| 52 | AboutTimelineSection | Heading, list, and closing block (new, added in Prompt 4) | About | None | Phase 1 |
| 53 | ContactPrompt | Closing ink block with "Contact me" (new, added in Prompt 4) | About | Button | Phase 1 |
| 54 | ProfileTab | Profile form groups (new, added in Prompt 4) | Admin dashboard | Accordion | Phase 1 |
| 55 | AboutTab | Bio form and timeline list (new, added in Prompt 4) | Admin dashboard | None | Phase 1 |
| 56 | ProjectsTab | Projects list and sheet (new, added in Prompt 4) | Admin dashboard | None | Phase 1 |
| 57 | SkillsTab | Skills quick-add and list (new, added in Prompt 4) | Admin dashboard | None | Phase 1 |
| 58 | LinksTab | Social links list and sheet (new, added in Prompt 4) | Admin dashboard | None | Phase 1 |

### 3.5 Phase 2 — Sticky / defensible

| # | Component | Purpose | Pages using it | shadcn base | Phase |
|---|---|---|---|---|---|
| 59 | DraftBadge | Outlined "Draft" pill and preview banner | Admin dashboard, Admin preview | Button | Phase 2 |
| 60 | PublishToggle | Draft/Published switch with undo | Admin dashboard | Switch | Phase 2 |
| 61 | ReorderableList | Drag and keyboard reorder for list rows | Admin dashboard | None | Phase 2 |
| 62 | LinkProofControl | Live-link status with "Re-check now" | Admin dashboard | Button | Phase 2 |
| 63 | OgImage | 1200x630 share card for each project | Project OG image | None | Phase 2 |

### 3.6 Phase 3 — Polish, scale, admin tooling

| # | Component | Purpose | Pages using it | shadcn base | Phase |
|---|---|---|---|---|---|
| 64 | OfflineBanner | Offline notice with retry and reconnect states | Admin dashboard, Admin settings | Button | Phase 3 |
| 65 | ExportPanel | JSON export tile and session tile | Admin settings | Button | Phase 3 |

## 4. Dev task list

Task IDs are phase-scoped (P1-12 is task 12 of Phase 1) and numbered continuously across that phase's parts; "after P1-3" marks a dependency. Each part holds at most 15 tasks. Every task builds or changes one component or one function. Related shadcn primitives that share one style (for example the text fields) are restyled in one task.

### Phase 1 — MVP, part 1 of 8 (setup, database)

- [ ] **P1-1** Create the Next.js 16 App Router project with TypeScript and Tailwind; add only `README.md` and `.env.example` beyond the generated app.
- [ ] **P1-2** Load Bricolage Grotesque, Geist, and Geist Mono with the built-in font loader and expose them as font variables (after P1-1).
- [ ] **P1-3** Define the light and dark colour tokens, including the card, on-card, on-card-secondary, and focus-ring tokens, in the global styles (after P1-1).
- [ ] **P1-4** Define the spacing scale, radius roles, 760px and 960px containers, and control sizes (44, 52, 60) as tokens (after P1-3).
- [ ] **P1-5** Define the type classes from display down to code, plus the single uppercase typing style (after P1-2, P1-4).
- [ ] **P1-6** Create the motion constants module: durations, easings, the three springs, stagger values, and typewriter timings (after P1-1).
- [ ] **P1-7** Add the blocking theme script that sets the theme before paint and remembers the choice (after P1-3).
- [ ] **P1-8** Connect Neon, set up the Prisma client for serverless use, and list the database variables in `.env.example` (after P1-1).
- [ ] **P1-9** Define the enums UserRole, ProjectCategory, PublishStatus, and SocialPlatform (after P1-8).
- [ ] **P1-10** Define the Better Auth models User, Session, Account, and Verification (after P1-9).
- [ ] **P1-11** Define the Profile and About models, one row each (after P1-9).
- [ ] **P1-12** Define the TimelineItem, Skill, and SocialLink models with sort order, status, and deleted-at fields (after P1-9).
- [ ] **P1-13** Define the Project and ProjectImage models with the slug rule, indexes, and the three-image limit noted for validation (after P1-9).
- [ ] **P1-14** Create the first migration and a seed script that fills the Profile and About rows and the four social link rows (after P1-10 to P1-13).
- [ ] **P1-15** Configure Better Auth with email and password and GitHub sign-in, sign-up turned off (after P1-10).

### Phase 1 — MVP, part 2 of 8 (auth, data reads)

- [ ] **P1-16** Add the owner rule: only the owner's email or GitHub account receives the Admin role (after P1-15).
- [ ] **P1-17** Create the Cloudinary server helper that signs uploads and deletes files (after P1-1).
- [ ] **P1-18** Create the cache-tag helper that names one tag per content type and refreshes pages after a save (after P1-1).
- [ ] **P1-19** Build `getAdminSession()` returning the owner, or a login-needed or not-the-owner result (after P1-16).
- [ ] **P1-20** Mount the Better Auth handler at `/api/auth/[...all]` (after P1-15).
- [ ] **P1-21** Build `POST /api/upload/sign` with image and PDF type limits and the 5 MB cap (after P1-17, P1-19).
- [ ] **P1-22** Build `getHomeContent()` with its cache tags (after P1-14, P1-18).
- [ ] **P1-23** Build `getProjects()` with its cache tag (after P1-14, P1-18).
- [ ] **P1-24** Build `getProjectBySlug(slug)` returning nothing for unknown or unpublished slugs (after P1-14, P1-18).
- [ ] **P1-25** Build `getAbout()` with its cache tag (after P1-14, P1-18).
- [ ] **P1-26** Build `getSocialLinks()` with its cache tag (after P1-14, P1-18).
- [ ] **P1-27** Build `getAdminContent()` returning every entity except soft-deleted rows (after P1-19).
- [ ] **P1-28** Build the `saveProfile` action with validation for lengths and the phrase limits (after P1-19, P1-18).
- [ ] **P1-29** Build the `saveResume(publicId)` action that attaches, replaces, or removes the PDF (after P1-19, P1-17).
- [ ] **P1-30** Build the `saveAbout` action for bio and photo (after P1-19, P1-18).

### Phase 1 — MVP, part 3 of 8 (actions, primitives)

- [ ] **P1-31** Build `upsertTimelineItem` (after P1-19).
- [ ] **P1-32** Build `deleteTimelineItem` as a soft delete (after P1-19).
- [ ] **P1-33** Build `upsertProject` including image rows, the slug-taken check, and the three-image limit (after P1-19, P1-17).
- [ ] **P1-34** Build `deleteProject` as a soft delete (after P1-19).
- [ ] **P1-35** Build `upsertSkill` with the duplicate-name check (after P1-19).
- [ ] **P1-36** Build `deleteSkill` as a soft delete (after P1-19).
- [ ] **P1-37** Build `upsertLink` with the one-per-platform check and the email address rule (after P1-19).
- [ ] **P1-38** Build `deleteLink` as a soft delete (after P1-19).
- [ ] **P1-39** Build `restoreItem(entity, id)` for the 10-second Undo (after P1-31 to P1-38).
- [ ] **P1-40** Build the purge function for rows deleted over a day ago, including their Cloudinary files, called after admin saves (after P1-17, P1-39).
- [ ] **P1-41** Add the shadcn Button and restyle it into pill, surface, and ghost looks with the press spring (after P1-4, P1-6).
- [ ] **P1-42** Add and restyle the text-field primitives Input, Textarea, and Label to the 52px field style (after P1-4).
- [ ] **P1-43** Add and restyle Select and Switch (after P1-4).
- [ ] **P1-44** Add and restyle the overlay primitives Sheet and AlertDialog (after P1-4, P1-6).
- [ ] **P1-45** Add and restyle Accordion, Tabs, and Skeleton (after P1-4, P1-6).

### Phase 1 — MVP, part 4 of 8 (shared layout)

- [ ] **P1-46** Build RSMonogram in its small and medium sizes (after P1-5).
- [ ] **P1-47** Build ThemeToggle with its custom glyph and the circular flip (after P1-7, P1-41).
- [ ] **P1-48** Build TransitionLink (after P1-6).
- [ ] **P1-49** Build Reveal for text rise and image clip reveals (after P1-6).
- [ ] **P1-50** Build PageTransition with the iris cover, slow-route pulse, and crossfade fallback (after P1-46, P1-48).
- [ ] **P1-51** Build ScrollProgress (after P1-6).
- [ ] **P1-52** Build SocialIconBar in its on-card and on-ground variants (after P1-3).
- [ ] **P1-53** Build StatusDot with its bubble and inline forms (after P1-3).
- [ ] **P1-54** Build BackLink (after P1-41, P1-48).
- [ ] **P1-55** Build PageIntro (after P1-5, P1-49).
- [ ] **P1-56** Build SiteHeader with the navigation pill, skip link, and active-route detection (after P1-46, P1-47, P1-48).
- [ ] **P1-57** Build MobileDock with its sliding active pill (after P1-48).
- [ ] **P1-58** Build SiteFooter (after P1-46, P1-52).
- [ ] **P1-59** Build EmptyState with its public and admin copy sets (after P1-41, P1-49).
- [ ] **P1-60** Build ErrorState with its four variants and the compact form (after P1-41, P1-49).

### Phase 1 — MVP, part 5 of 8 (admin shell, feature components)

- [ ] **P1-61** Build AuthCard with its shake and progress line (after P1-46).
- [ ] **P1-62** Build Toaster on top of Sonner with the glyphs, timer bar, and undo action (after P1-6).
- [ ] **P1-63** Build AdminShell with the header, tab track, and session-expired banner (after P1-45, P1-46, P1-47).
- [ ] **P1-64** Build ProjectRow with the hover lift, thumbnail zoom, placeholder, and skeleton (after P1-48, P1-49).
- [ ] **P1-65** Build ProjectDetailView with header, gallery, and stack (after P1-41, P1-49).
- [ ] **P1-66** Build TypewriterText with one span per character, the caret, hidden phrase list, and reduced-motion behaviour (after P1-6).
- [ ] **P1-67** Build ProfileCard with the two-column layout, facts list, resume button, and tilt wrapper (after P1-52, P1-53, P1-66).
- [ ] **P1-68** Build SkillMarquee with two rows, the pause toggle, and the static fallback (after P1-6, P1-41).
- [ ] **P1-69** Build ContactLinkList with the fill-rise hover and the copy state (after P1-41).
- [ ] **P1-70** Build LoginForm (after P1-41, P1-42, P1-61).
- [ ] **P1-71** Build ImageUploader in its avatar and media forms (after P1-21, P1-42).
- [ ] **P1-72** Build ResumeUploader (after P1-21, P1-29).
- [ ] **P1-73** Build EntityEditor list-and-sheet mode with the delete dialog and discard guard (after P1-43, P1-44).
- [ ] **P1-74** Add EntityEditor form-only mode: accordion groups, phrase list field, and skill quick-add (after P1-73, P1-45).
- [ ] **P1-75** Build PanelSkeleton (after P1-45).

### Phase 1 — MVP, part 6 of 8 (sections)

- [ ] **P1-76** Build PanelError (after P1-41).
- [ ] **P1-77** Build SectionLink (after P1-41, P1-48).
- [ ] **P1-78** Build HeroSection around ProfileCard (after P1-67).
- [ ] **P1-79** Build SelectedProjectsSection (after P1-64, P1-77).
- [ ] **P1-80** Build SkillsSection (after P1-68).
- [ ] **P1-81** Build ProjectsIndexSection (after P1-55, P1-64).
- [ ] **P1-82** Build AboutPhoto (after P1-49).
- [ ] **P1-83** Build AboutBioSection (after P1-82).
- [ ] **P1-84** Build TimelineItem (after P1-5).
- [ ] **P1-85** Build TimelineList (after P1-84).
- [ ] **P1-86** Build ContactPrompt (after P1-41).
- [ ] **P1-87** Build AboutTimelineSection (after P1-85, P1-86).
- [ ] **P1-88** Build ProfileTab, wiring saveProfile, saveResume, ImageUploader, and ResumeUploader (after P1-28, P1-29, P1-71, P1-72, P1-74).
- [ ] **P1-89** Build AboutTab, wiring saveAbout and the timeline actions (after P1-30, P1-31, P1-32, P1-73).
- [ ] **P1-90** Build ProjectsTab, wiring the project actions and restore (after P1-33, P1-34, P1-39, P1-73).

### Phase 1 — MVP, part 7 of 8 (tabs, pages, routing)

- [ ] **P1-91** Build SkillsTab (after P1-35, P1-36, P1-74).
- [ ] **P1-92** Build LinksTab (after P1-37, P1-38, P1-73).
- [ ] **P1-93** Build the public layout that combines SiteHeader, MobileDock, ScrollProgress, PageTransition, and SiteFooter (after P1-50, P1-51, P1-56, P1-57, P1-58).
- [ ] **P1-94** Assemble the Home page from HeroSection, SelectedProjectsSection, and SkillsSection with `getHomeContent()` (after P1-22, P1-78, P1-79, P1-80, P1-93).
- [ ] **P1-95** Assemble the Projects page with `getProjects()` (after P1-23, P1-81, P1-93).
- [ ] **P1-96** Assemble the Project detail page with `getProjectBySlug(slug)` (after P1-24, P1-65, P1-93).
- [ ] **P1-97** Assemble the About page with `getAbout()` (after P1-25, P1-83, P1-87, P1-93).
- [ ] **P1-98** Assemble the Contact page with `getSocialLinks()` (after P1-26, P1-55, P1-69, P1-93).
- [ ] **P1-99** Assemble the Admin login page (after P1-70).
- [ ] **P1-100** Assemble the Admin dashboard page with all five tabs and `getAdminContent()` (after P1-27, P1-63, P1-88 to P1-92).
- [ ] **P1-101** Assemble the Access denied page (after P1-60, P1-61).
- [ ] **P1-102** Build the global 404 page (after P1-54, P1-60).
- [ ] **P1-103** Build the global 500 page (after P1-60).
- [ ] **P1-104** Set up the `[slug]` route for project pages: read the slug, and send unknown slugs to the 404 page (after P1-96).
- [ ] **P1-105** Add the proxy that sends signed-out visitors from `/admin` routes to Admin login and non-owners to Access denied (after P1-19).

### Phase 1 — MVP, part 8 of 8 (animation, conventions, SEO, passes)

- [ ] **P1-106** Wire the ProfileCard entrance: card spring, avatar circle reveal, bubble pop, staggered text, and tilt (after P1-67, P1-94).
- [ ] **P1-107** Wire the title morph between a ProjectRow and the project detail heading (after P1-95, P1-96).
- [ ] **P1-108** Wire scroll reveals and stagger on every public page section (after P1-93 to P1-98).
- [ ] **P1-109** Wire the admin motion: sheet, accordion, tab pill, toast, and list row collapse (after P1-100).
- [ ] **P1-110** Add `loading.tsx` for the Projects and Project detail pages using the row and detail skeletons (after P1-95, P1-96).
- [ ] **P1-111** Add `loading.tsx` for the Admin dashboard using PanelSkeleton (after P1-100).
- [ ] **P1-112** Add `error.tsx` for the site and admin segments and `global-error.tsx` (after P1-103).
- [ ] **P1-113** Add `not-found.tsx` at the app root and for the project segment (after P1-102).
- [ ] **P1-114** Build the shared metadata helper and add the title, description, canonical, and share image for Home, Projects, About, Contact, and Project detail from `04-design.md` (after P1-94 to P1-98).
- [ ] **P1-115** Mark the login, access-denied, and admin pages `noindex, nofollow` (after P1-99 to P1-101).
- [ ] **P1-116** Add the default share image shown until Phase 2 generates per-project cards (after P1-114).
- [ ] **P1-117** Run the responsive pass at mobile, tablet, and desktop widths for every Phase 1 page (after P1-94 to P1-103).
- [ ] **P1-118** Run the accessibility pass: focus rings, keyboard order, skip link, labels, and reduced-motion behaviour (after P1-117).
- [ ] **P1-119** Polish: copy against `04-design.md`, spacing rhythm, image sizes, and load speed (after P1-118).

No parallel slots or intercepting routes exist in this product, so the routing step is the `[slug]` route (P1-104), the auth catch-all (P1-20), and the proxy (P1-105).

**Phase 1 — Definition of Done**
- [ ] The owner signs in with GitHub or email and password, and every other account is refused or sent to Access denied.
- [ ] The owner edits profile, typing phrases, availability, resume, about, timeline, projects with images, skills, and social links, and the public pages show the changes.
- [ ] Home shows the identity card with the typing subtitle, the project tiles, and the skills band; Projects, Project detail, About, Contact, 404, and 500 all work.
- [ ] Deleting an item offers a 10-second Undo; empty, loading, error, and not-found states exist as designed.
- [ ] Builds clean, no console errors, mobile layout verified, animations implemented at high intensity per spec.

### Phase 2 — Sticky / defensible, part 1 of 2

- [ ] **P2-1** Add the LinkProofStatus enum and the proof fields on Project, then migrate (after P1-13).
- [ ] **P2-2** Build `getProjectBySlugAdmin(slug)` including drafts (after P1-19).
- [ ] **P2-3** Build the `reorderItems(entity, ids)` action (after P1-19).
- [ ] **P2-4** Build the `setPublishState(entity, id, published)` action (after P1-19).
- [ ] **P2-5** Build the function that checks one link, with one retry for slow starts, and returns a status (after P2-1).
- [ ] **P2-6** Build the `recheckLink(projectId)` action (after P2-5).
- [ ] **P2-7** Build `GET /api/cron/link-check`, protected by a secret, and add the daily schedule (after P2-5).
- [ ] **P2-8** Extend `getProjects()` to return proof status (after P2-1).
- [ ] **P2-9** Extend `getHomeContent()` to return proof status (after P2-1).
- [ ] **P2-10** Extend `getProjectBySlug(slug)` to return proof status (after P2-1).
- [ ] **P2-11** Build `GET /resume` redirecting to the current PDF, with a 404 when none exists (after P1-29).
- [ ] **P2-12** Build DraftBadge with its badge and banner forms (after P1-41).
- [ ] **P2-13** Build PublishToggle with undo (after P1-43, P2-4).
- [ ] **P2-14** Build ReorderableList with pointer and keyboard dragging and spoken position updates (after P1-73, P2-3).
- [ ] **P2-15** Build LinkProofControl (after P1-53, P2-6).

### Phase 2 — Sticky / defensible, part 2 of 2

- [ ] **P2-16** Build OgImage and the project share-card route, with the generic card for unknown slugs (after P1-24).
- [ ] **P2-17** Show the live-proof StatusDot inside ProjectRow (after P2-8).
- [ ] **P2-18** Show the live-proof StatusDot beside the Live demo button in ProjectDetailView (after P2-10).
- [ ] **P2-19** Point the ProfileCard resume button at `/resume` (after P2-11).
- [ ] **P2-20** Update ProjectsTab with reorder, publish toggle, draft badge, proof control, and the Preview link (after P2-12 to P2-15).
- [ ] **P2-21** Update SkillsTab with reorder and the publish toggle (after P2-13, P2-14).
- [ ] **P2-22** Update LinksTab to use reorder and the publish toggle in place of the Visible switch (after P2-13, P2-14).
- [ ] **P2-23** Add the preview header form of AdminShell with BackLink (after P1-63).
- [ ] **P2-24** Assemble the Admin preview page on the `[slug]` route with its not-found state (after P2-2, P2-12, P2-23, P1-65).
- [ ] **P2-25** Wire Phase 2 motion: row lift and parting, toggle thumb, badge pop, and the live-dot ring (after P2-13 to P2-15).
- [ ] **P2-26** Add `loading.tsx` for the Admin preview using the detail skeleton (after P2-24).
- [ ] **P2-27** Mark the preview page `noindex, nofollow` and use the generated share card in project metadata (after P2-16, P2-24).
- [ ] **P2-28** Run the responsive pass for the changed rows, banner, and preview page (after P2-20 to P2-24).
- [ ] **P2-29** Run the accessibility pass: keyboard reordering, switch labels, and status text (after P2-28).
- [ ] **P2-30** Polish: proof wording, toast copy, and the draft experience end to end (after P2-29).

**Phase 2 — Definition of Done**
- [ ] The owner can reorder projects, skills, and links, and switch each between Draft and Published; drafts never appear publicly.
- [ ] The owner can preview a draft project before publishing it.
- [ ] Each project shows live or offline status, checked daily and on demand.
- [ ] The resume download uses the stable `/resume` link, and shared project links show a generated card.
- [ ] Builds clean, no console errors, mobile layout verified, animations implemented at high intensity per spec.

### Phase 3 — Polish, scale, admin tooling, part 1 of 2

- [ ] **P3-1** Add the RateLimit model and migrate (after P1-10).
- [ ] **P3-2** Turn on Better Auth rate limiting with database storage (after P3-1, P1-15).
- [ ] **P3-3** Add the rate-limited state with countdown to LoginForm (after P3-2, P1-70).
- [ ] **P3-4** Build `GET /api/admin/export` (after P1-27).
- [ ] **P3-5** Build `getPublishedSlugs()` (after P1-18).
- [ ] **P3-6** Build the `retryRevalidation(scope)` action (after P1-18, P1-19).
- [ ] **P3-7** Build OfflineBanner (after P1-41).
- [ ] **P3-8** Build ExportPanel (after P3-4, P1-41).
- [ ] **P3-9** Add the Settings link to AdminShell and host OfflineBanner there (after P3-7, P1-63).
- [ ] **P3-10** Add the saved-and-live toast and the retry-update toast to EntityEditor saves (after P3-6, P1-73).
- [ ] **P3-11** Assemble the Admin settings page with `loading.tsx` and a session skeleton (after P3-8, P3-9).
- [ ] **P3-12** Build the Maintenance page with the proxy rule driven by the maintenance flag (after P1-60, P1-105).
- [ ] **P3-13** Build `sitemap.ts` from `getPublishedSlugs()` (after P3-5).
- [ ] **P3-14** Build `robots.ts` (after P3-13).
- [ ] **P3-15** Add the Person structured data to Home (after P1-94).

### Phase 3 — Polish, scale, admin tooling, part 2 of 2

- [ ] **P3-16** Add the ProfilePage structured data to About (after P1-97).
- [ ] **P3-17** Add the CreativeWork structured data to Project detail (after P1-96).
- [ ] **P3-18** Mark the settings page `noindex, nofollow` (after P3-11).
- [ ] **P3-19** Audit reduced-motion behaviour in TypewriterText, SkillMarquee, ProfileCard tilt, and PageTransition (after P1-118).
- [ ] **P3-20** Audit keyboard order and focus rings across every page, including the skills pause toggle (after P3-19).
- [ ] **P3-21** Run the responsive pass for settings, maintenance, and the offline banner (after P3-11, P3-12).
- [ ] **P3-22** Final polish: performance check, copy review, and a full run-through of every page in both themes (after P3-20, P3-21).

**Phase 3 — Definition of Done**
- [ ] Repeated failed sign-ins are throttled with a visible countdown.
- [ ] The owner can export all content, sees an offline notice with edits kept, and can retry a failed refresh.
- [ ] A maintenance page can be switched on without touching the admin; sitemap, robots, and structured data are live.
- [ ] Every animation has a reduced-motion fallback and the site works fully by keyboard.
- [ ] Builds clean, no console errors, mobile layout verified, animations implemented at high intensity per spec.

## 5. Dependencies

Every row traces to a feature in `01-idea.md` or `02-pages.md`. Baseline items are listed once. Built-ins are used instead of packages wherever possible: `next/font` for the three typefaces, `next/image` for Cloudinary images, `next/og` for share cards, the Next.js metadata API for titles, sitemap, robots, and structured data, the browser View Transitions API for the theme flip, the Clipboard API for email copy, and `Intl.RelativeTimeFormat` for "checked 2d ago". The build creates only what the task list names, plus `README.md` and `.env.example`.

### 5.1 Packages and tools

| Package/Tool | Needed for | Phase |
|---|---|---|
| Next.js 16 (App Router), React, TypeScript (with its type packages and ESLint from the scaffold) | The whole site: routing, server rendering, server actions, route handlers, metadata (`01-idea.md` stack) | Phase 1 |
| Tailwind CSS | Styling with the token system in `03-components.md` | Phase 1 |
| shadcn/ui (copied components: Button, Input, Textarea, Label, Select, Switch, Sheet, AlertDialog, Accordion, Tabs, Sonner, Skeleton) with its Radix packages | Admin forms, side sheet, confirmations, tabs, and toasts (`02-pages.md` Admin dashboard) | Phase 1 |
| class-variance-authority, clsx, tailwind-merge | Button and primitive variants that shadcn components rely on | Phase 1 |
| lucide-react | Used only inside the shadcn primitives (chevrons, close mark), restyled; the public site uses custom glyphs | Phase 1 |
| tw-animate-css | Open and close animation utilities that the shadcn Sheet, AlertDialog, Accordion, and Select rely on (drop it if P1-109 hand-writes those animations) | Phase 1 |
| motion | Identity card entrance and tilt, typewriter characters, iris transition, skills band, row lifts, title morph, reveals, toasts (the brief's animation mandate; `01-idea.md`) | Phase 1 |
| better-auth | GitHub sign-in and email/password for the single owner, sessions, rate limiting from Phase 3 (`01-idea.md`; replaces Auth.js) | Phase 1 |
| Prisma (client and CLI) | Typed access to the schema in section 1 (`01-idea.md`) | Phase 1 |
| Neon Postgres, plus the Neon serverless driver and the Prisma adapter for it | Hosted database with pooled serverless connections on Vercel (`01-idea.md`) | Phase 1 |
| tsx | Runs the TypeScript seed script that creates the Profile, About, and social link rows | Phase 1 |
| zod | Input validation in every admin server action and in upload signing | Phase 1 |
| cloudinary (Node SDK) | Signing browser uploads, deleting replaced or purged files (`01-idea.md`) | Phase 1 |
| sonner | Toast engine behind Toaster (restyled; no theme package used) | Phase 1 |
| GitHub OAuth App | GitHub sign-in for the owner | Phase 1 |
| Cloudinary account (free plan) | Hosting avatar, project images, and the resume PDF | Phase 1 |
| Vercel (Hobby) | Hosting, preview deployments, and the cron schedule | Phase 1 |
| @dnd-kit/core, @dnd-kit/sortable, @dnd-kit/utilities | Pointer and keyboard reordering with spoken position updates in ReorderableList (Phase 2 reorder, keyboard-operable per `03-components.md`) | Phase 2 |
| Vercel Cron (a schedule entry in the Vercel config, no package) | Daily call to `/api/cron/link-check` | Phase 2 |
| Two font files (Bricolage Grotesque 800, Geist 500) kept in the project | Text in the generated OgImage share card, which cannot use the web font loader | Phase 2 |

No new packages are needed in Phase 3: rate limiting is built into Better Auth, structured data and sitemap use Next.js built-ins, and export uses a plain route handler.

### 5.2 Environment variables (`.env.example` lists names only, with no values)

| Variable | Needed for | Phase |
|---|---|---|
| DATABASE_URL | Neon connection for Prisma | Phase 1 |
| BETTER_AUTH_SECRET, BETTER_AUTH_URL | Signing sessions and building sign-in callback links | Phase 1 |
| GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET | GitHub sign-in | Phase 1 |
| ADMIN_EMAIL, ADMIN_GITHUB_ID | The owner allowlist (only this account gets the Admin role) | Phase 1 |
| CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET | Upload signing and file deletion | Phase 1 |
| CRON_SECRET | Protecting `/api/cron/link-check` | Phase 2 |
| MAINTENANCE_MODE | Switching the maintenance page on | Phase 3 |

### 5.3 Considered and cut

| Item | Why it is not installed |
|---|---|
| Auth.js | Replaced by Better Auth, which is actively maintained and covers both sign-in methods |
| Resend or any email package | No contact form and no email flows (`01-idea.md`) |
| next-themes | The theme script and toggle are built in P1-7 and P1-47 |
| react-hook-form and the shadcn Form component | Server actions with Zod validation cover every form |
| date-fns or similar | `Intl.RelativeTimeFormat` handles "checked 2d ago" |
| Analytics package | Not in the brief; avoids an unneeded script |
| MDX, blog, or notes tooling | Blog and Notes pages are excluded (`01-idea.md`) |
| next-cloudinary or a Cloudinary browser package | Direct signed upload plus `next/image` is enough |
| Extra icon or animation libraries | Custom glyphs and Motion cover every need |
| Test frameworks and Storybook | No task in section 4 calls for them |

## 6. Rendering & data plan

Rules applied: pages and sections are Server components by default; a Client leaf appears only where a section needs state, effects, event handlers, or browser APIs, and it is the smallest interactive piece. Shared, non-user-specific content is cached; everything tied to the owner's session, or to a route parameter that is not pre-listed, is uncached and read inside a Suspense boundary with a skeleton that matches the loaded dimensions (the skeletons in `04-design.md`).

### 6.1 Cache plan

All cached reads use the `days` cache profile: the content changes only when the owner saves, so each save refreshes the affected tags at once and the profile is only a safety net. Tag names come from the helper built in P1-18.

| Data function | File | cacheLife | cacheTag(s) | Refreshed by | Phase |
|---|---|---|---|---|---|
| getHomeContent | `lib/data/cached/home.ts` | days | profile, projects, skills, links | saveProfile, saveResume, any project, skill, or link action, setPublishState, reorderItems, link checks | MVP |
| getProjects | `lib/data/cached/projects.ts` | days | projects | upsertProject, deleteProject, restoreItem, setPublishState, reorderItems, link checks | MVP |
| getProjectBySlug | `lib/data/cached/project.ts` | days | projects, and one tag per slug | the project actions above for that slug, recheckLink, the daily check | MVP |
| getAbout | `lib/data/cached/about.ts` | days | about | saveAbout, upsertTimelineItem, deleteTimelineItem, restoreItem | MVP |
| getSocialLinks | `lib/data/cached/links.ts` | days | links | upsertLink, deleteLink, restoreItem, setPublishState, reorderItems | MVP |
| getResumeUrl (behind `/resume`) | `lib/data/cached/resume.ts` | days | profile | saveResume | Phase 2 |
| getPublishedSlugs | `lib/data/cached/published-slugs.ts` | days | projects | the project actions above | Phase 3 |
| getAdminSession | `lib/data/uncached/admin-session.ts` | not cached | none | not applicable (reads the signed-in session) | MVP |
| getAdminContent | `lib/data/uncached/admin-content.ts` | not cached | none | not applicable (owner data, always fresh) | MVP |
| getProjectBySlugAdmin | `lib/data/uncached/admin-project.ts` | not cached | none | not applicable (includes drafts) | Phase 2 |
| Export data | `lib/data/uncached/export.ts` | not cached | none | not applicable (built per request) | Phase 3 |

### 6.2 Page and section rendering

| Page / Section | Rendering | Data read | Cached or uncached | Params / searchParams read |
|---|---|---|---|---|
| Home / Hero | Server. Client leaves: the tilt wrapper (pointer), TypewriterText (timers), Reveal (motion) | `lib/data/cached/home.ts` | Cached | None |
| Home / Selected Projects | Server. Client leaf: ProjectRow hover lift and thumbnail zoom (pointer springs) | `lib/data/cached/home.ts` | Cached | None |
| Home / Skills | Server wrapper. Client leaf: SkillMarquee (pause state, pointer and focus) | `lib/data/cached/home.ts` | Cached | None |
| Projects | Server. Client leaf: ProjectRow hover effects | `lib/data/cached/projects.ts` | Cached; `loading.tsx` skeleton covers navigation | None |
| Project detail / Header, Images, Stack | Server. Client leaf: Reveal only | `lib/data/cached/project.ts` | Cached per slug, read inside Suspense with the detail skeleton because the slug comes from route params | slug |
| About / Bio, Timeline | Server. Client leaf: Reveal | `lib/data/cached/about.ts` | Cached | None |
| Contact | Server page. Client leaf: ContactLinkList (clipboard, copied state, hover fill) | `lib/data/cached/links.ts` | Cached | None |
| SiteFooter (all public pages) | Server | `lib/data/cached/links.ts` | Cached | None |
| SiteHeader, MobileDock, ScrollProgress, PageTransition (all public pages) | Server shell. Client leaves: navigation pill and dock (active route from the pathname), ThemeToggle, ScrollProgress (scroll), PageTransition (router and motion) | None | Not applicable | None |
| Admin login | Server page. Client leaf: LoginForm (inputs, submit state) | None | Not applicable | from (searchParams) |
| Access denied | Server. Client leaf: the Sign out button | `lib/data/uncached/admin-session.ts` | Uncached | None |
| Admin dashboard / shell | Server session guard. Client leaves: EntityTabs, ThemeToggle, SessionBanner | `lib/data/uncached/admin-session.ts` | Uncached | None |
| Admin dashboard / Profile, About, Projects, Skills, Social links tabs | Server fetch inside Suspense with PanelSkeleton. Client leaf: EntityEditor and each tab's forms (state, sheets, uploads) | `lib/data/uncached/admin-content.ts` | Uncached | None |
| 404 | Server | None | Not applicable | None |
| 500 | Client (error boundaries must be Client components) | None | Not applicable | None |
| Admin preview (Phase 2) | Server inside Suspense with the detail skeleton. Client leaf: the banner's Publish button | `lib/data/uncached/admin-project.ts` | Uncached | slug |
| Resume (Phase 2) | Route handler | `lib/data/cached/resume.ts` | Cached | None |
| Project OG image (Phase 2) | Route handler | `lib/data/cached/project.ts` | Cached per slug | slug |
| Admin settings (Phase 3) | Server shell. Client leaves: ExportPanel (download, progress, sign out), OfflineBanner (browser online events) | `lib/data/uncached/admin-session.ts` for the signed-in email, inside Suspense with the session skeleton bar | Uncached | None |
| Export download (Phase 3) | Route handler | `lib/data/uncached/export.ts` | Uncached | None |
| Maintenance (Phase 3) | Server, static | None (the flag is read by the proxy, not by the page) | Not applicable | None |
| Sitemap (Phase 3) | Metadata route | `lib/data/cached/published-slugs.ts` | Cached | None |
| Robots (Phase 3) | Metadata route, static | None | Not applicable | None |

### 6.3 Params and searchParams

| Route | Parse file | Fields (defaults and caps) | Client leaf needing a hook | Hook file |
|---|---|---|---|---|
| `/projects/[slug]` | `app/(site)/projects/[slug]/_lib/params.ts` | slug: required text, lowercase letters, digits, and hyphens only, at most 80 characters; anything else is treated as not found | None | None |
| `/projects/[slug]/opengraph-image` | `app/(site)/projects/[slug]/opengraph-image/_lib/params.ts` | slug: same rule; an invalid slug returns the generic RS card | None | None |
| `/admin/preview/[slug]` | `app/(admin)/admin/preview/[slug]/_lib/params.ts` | slug: same rule; an invalid slug shows "Project not found." | None | None |
| `/admin/login` | `app/(auth)/admin/login/_lib/search-params.ts` | from: optional, only the value "admin" is accepted (shows "Please sign in to continue."); any other value is ignored, no default | None (the Server page passes the message to LoginForm as a prop) | None |

No Client leaf reads route or search parameters: the admin tab is held in component state, the public pages have no filters, and the navigation pill uses the pathname. For that reason `lib/hooks/use-route-params.ts` and `lib/hooks/use-search-state.ts` are not created.
