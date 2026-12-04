# 01 — Idea: RS (Rahul Singhadiya's Portfolio)

## 1. Product name
**RS** — `rahulsinghadiya.dev` (domain not checked). Monogram "RS" is the logo and the visual anchor.

## 2. Problem statement
Fresher developers (new BCA grads) all ship the same template portfolio: card grids, dot backgrounds, a "Hello, I'm…" hero. Recruiters scan for under a minute and cannot tell one from another or tell whether the demo links still work. Content lives in code, so every edit means a redeploy, and portfolios go stale. Profile platforms fix the editing but strip identity and bury the owner in a feed. Rahul needs one owned, fast, distinctive page that proves his work and that he can edit from a browser.

## 3. Target users & market
Primary: recruiters, hiring managers, and freelance clients who open a fresher's link from a resume or LinkedIn and decide in seconds. Segment: India's large annual BCA/BTech graduate pool competing for junior full-stack roles, where a proof-of-work link is a standard application item.

## 4. Differentiation
Versus **Peerlist**: Rahul owns the domain, the design, and the data, with no feed or network noise. Every word, image, and link is DB-driven and editable from a private admin, and each project carries live-link proof instead of a bare description.

## 5. Similar & reference sites

**Direct competitor**
- **Peerlist** — https://peerlist.io — Borrow: the project entry anatomy (name, short story, links, tech) and the "proof of work over resume claims" framing. Skip: feed, followers, launchpad.

**Design/UX inspiration**
- **Pacôme Pertant Portfolio (Awwwards SOTD, Jun 2026; Portfolio Honors May 2026)** — https://www.awwwards.com/sites/pacome-pertant-portfolio — Borrow principles only: a list-view index as the main navigation, page-transition pacing, and one signature interaction. Never its visuals.
- **Brittany Chiang** — https://brittanychiang.com — Borrow: restraint. Text-led, one narrow column, almost no imagery, and the project list does the selling.
- **Awwwards Portfolio Websites collection** — https://www.awwwards.com/websites/portfolio/ — Borrow: scan for motion pacing (short, purposeful, under 400 ms) before building any animation.

## 6. Features & pages

**Concept (not a notebook, not a template):** pure black/white, one typeface pair, giant "RS" monogram. The signature interaction is the cursor-driven *colour inversion*: a circular mask follows the cursor and flips black/white (tap-to-flip on mobile). Projects are a typographic index (rows, not cards); hovering a row reveals its preview image. Container is `max-w-[760px]`, centered, large side margins; two-column blocks collapse to one on mobile. One accent colour max, used only for the status dot.

### Phase 1 — MVP
Goal: a live, fully editable public site with a locked admin.
- **Home `/`** — hero with monogram, name, one-line role, availability dot, social links, then 3 to 5 selected projects and skills.
  - UX: whole page readable in one scroll, under ~60 words of copy.
  - Edge: empty sections (no projects or skills yet) render nothing instead of blank headings.
- **Projects `/projects` + `/projects/[slug]`** — index rows with hover preview; detail page has summary, stack, live/GitHub links, 1 to 3 images.
  - UX: tap row opens detail; on touch devices the preview shows inline, since there is no hover.
  - Edge: unknown slug returns a styled 404; missing image falls back to a typographic placeholder.
- **About `/about`** — short bio, photo, and a plain education/timeline list.
  - UX: two-column (photo + text) collapsing to one on mobile.
  - Edge: no photo uploaded means the layout reflows without a gap.
- **Contact `/contact`** — one-line prompt plus a vertical list of social links (email, GitHub, LinkedIn, X), each a full-width row with arrow; email row has a one-tap copy. No form, no Resend.
  - UX: rows invert on hover like the rest of the site; "RS" monogram stays as the page anchor; links are the whole page, so it fits one screen.
  - Edge: a link left blank or disabled in admin disappears from the list; if all are hidden, show the email only; external links open in a new tab with `rel="noopener noreferrer"`.
- **Admin login `/admin/login`** — GitHub OAuth plus email/password.
  - UX: one screen, two options, no sign-up link.
  - Edge: sign-up is disabled; only the allowlisted admin email or GitHub ID gets a session, so a stranger signing in with GitHub is rejected.
- **Admin dashboard `/admin`** — CRUD for Profile, About, Projects, Skills, Social links (these also feed `/contact`); Cloudinary image upload.
  - UX: one tab per entity, inline save with a toast, nothing leaves the page.
  - Edge: duplicate slugs are rejected with a message; uploads over the size limit or wrong type are blocked before sending.

### Phase 2 — Sticky / defensible
Goal: make it stay fresh and credible without effort.
- **Drag-to-reorder + draft/publish** for projects, skills, links.
  - UX: reorder by drag handle, order saved on drop.
  - Edge: a drafted project's direct URL returns 404 publicly.
- **Live-link proof** — daily check of each demo URL, shown as "Live · checked 2d ago" or "Offline".
  - UX: a small dot beside the link, no extra text.
  - Edge: a slow or sleeping host (free tier cold start) gets one retry before it is marked offline; never auto-hide a project.
- **Resume upload** — replace the PDF in admin; the public `/resume` URL never changes.
  - UX: one "Resume" link in the hero.
  - Edge: no resume uploaded hides the link rather than 404ing.
- **Per-project OG image** generated from title + monogram.
  - UX: links shared on LinkedIn or WhatsApp look intentional.
  - Edge: very long titles are truncated to fit.

### Phase 3 — Polish, scale, admin tooling
Goal: production-grade quality bar.
- **Fast content updates** — saving in admin revalidates the affected pages immediately.
  - UX: "Saved, live in seconds".
  - Edge: a failed revalidation shows an error instead of a false success.
- **Accessibility & motion** — keyboard-navigable inversion toggle, `prefers-reduced-motion` disables the mask and transitions.
  - UX: site works fully without animation.
  - Edge: the inversion never drops text contrast below AA.
- **SEO** — metadata, sitemap, robots, and Person JSON-LD via Next.js built-ins.
  - UX: n/a (invisible).
  - Edge: draft projects are excluded from the sitemap.
- **Content export (JSON) + login rate limit.**
  - UX: one "Export" button in admin settings.
  - Edge: repeated failed logins are throttled; export works with zero rows.

## 7. Tech stack
- Next.js 16 (App Router) + TypeScript — routing, server actions, SEO built-ins in one framework.
- Tailwind + shadcn/ui (admin forms, tables, dialogs only) — public site uses custom minimal styling.
- lucide-react — ships with shadcn; used for social icons.
- **Motion** — needed for the cursor inversion, list-hover reveal, and page transitions (CSS alone cannot do the mask + exit animations cleanly).
- **Better Auth instead of Auth.js v5** — GitHub OAuth plus email/password with Neon is built in. Auth.js v5 is still beta and in security-patch-only maintenance under the Better Auth team.
- **Neon (serverless Postgres) + Prisma** — free tier fits a single-owner site; Prisma's schema is beginner-friendly.
- **Cloudinary** — free-tier image and PDF hosting with automatic resizing.
- **Zod** — validate admin inputs in server actions.
- Hosting: Vercel Hobby. Cron: Vercel Cron for the daily link check.
- **Dropped:** Resend and any contact form (social links instead), MDX/blog tooling, theme library (a CSS class toggle is enough), analytics package, state library.

## 8. Monetization
No direct revenue; this is a career asset, and the return is interviews and freelance leads. Running cost is about $0/month on free tiers plus roughly $10–15/year for the domain. An optional "Available for freelance" status in admin can later point to a rate on request.

## 9. Riskiest assumption
Recruiters and clients will actually open and judge a fresher's portfolio, and Rahul will have at least 3 finished, live-linked projects to fill it.
