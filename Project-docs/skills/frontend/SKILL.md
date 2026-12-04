---
name: nextjs-frontend
description: Use this skill whenever building, modifying, reviewing, or cleaning up frontend code in a Next.js App Router project — pages, layouts, React components, forms, mutations, client-side state, responsive styling, animation, accessibility, or design fixes. Triggers on requests like "build the page for...", "create a component", "make this responsive", "fix this on mobile", "add a form", "wire this up", "animate this", "fix this layout", "this looks generic/AI-generated/templated", "modernize this UI", "make it look less like AI slop". Do NOT use for backend work (API routes, Prisma, auth config — use nextjs-backend).
---

# Next.js Frontend (Next 16 · App Router · React 19 · Tailwind v4 · shadcn/ui · Motion)

## Purpose

Build frontend features that are fast, accessible, maintainable — and do NOT look AI-generated. The user is a designer-developer: execute their design intent exactly; explain key React decisions in 1-2 lines.

**Quality bar:** every UI should read as 100% unique to this product and as award-winning craft (the caliber recognized by Awwwards, CSS Design Awards, or a top Dribbble/Behance shot) — distinctive art direction, a clear point of view, and meticulous attention to detail (spacing, alignment, micro-interactions) holding up under close inspection on every screen, not just the hero. Uniqueness and award-craft come from specificity to this product's domain and restraint, not from adding more visual elements or more motion — a page that could be reskinned onto a competitor's product with a find-and-replace has failed this bar regardless of how polished it looks. When translating "premium"/"award-winning" into actual decisions, use `premium-design-vocabulary-reference.md` — specific, describable direction (cinematic, editorial, architectural, etc.) that each cash out as a concrete token/layout/motion choice, not adjectives left unimplemented. For how award juries actually weight this (Design 40%, Usability 30%, Creativity 20%, Content 10%) and a scored self-check, see `award-criteria-reference.md`.

## PRD-driven builds

If the project has a `/project-prd/` folder (page list, component library, design system, build plan), treat it as the source of design intent — read it before building instead of asking the user to restate it:

- **Design tokens** — import from `03-components.md`'s Design Tokens table/JSON export into the `@theme` block in `globals.css` (or `tailwind.config.ts` on v3 projects). Every color/spacing/radius/motion value used below must trace to one of these tokens — never invent a value mid-build.
- **Component names & structure** — use the exact names and Atomic Design levels (Design Token → Sub-component/Element → UI Component → Template/Layout → Section/Block → Page/View) from `02-pages.md`/`03-components.md`. Don't rename or restructure ad hoc; flag it in your output if a page's need genuinely isn't covered.
- **Copy** — use the final on-page copy from `04-design.md` verbatim; don't paraphrase or re-draft it.
- **Error shape** — backend errors follow `{ error: { code, message, details? } }` (per `05-build-plan.md`/Prompt 6A). Map `code`/status to UI state; never surface raw `message` text unless it's confirmed user-safe.
- **File structure** — `06-file-structure.md` lists every file the build creates. Place files at those paths and create only listed files; if a needed file isn't listed, add its row with the PRD source and flag it in the output instead of creating it silently.
- **No PRD present** — proceed as a normal standalone frontend task using this skill's defaults; don't block on a document that doesn't apply. With no existing brand tokens either, look up the product type in `data/color-palettes.md` (and `data/typography-pairings.md`) for a concrete starting palette/font pairing instead of defaulting to generic blue/Inter — see `dataset-search-reference.md`.
- **PRD present but incomplete** — if a referenced file (`02-pages.md`, `03-components.md`, etc.) is missing a section this task needs (a component isn't in the registry, a page has no design spec), say so explicitly and either ask or fall back to this skill's own defaults with that fallback stated in the output (e.g., "no Foundation token for this color — using a reasonable default, flag for review"). Never fabricate a PRD detail (a token value, a copy line, a component name) and present it as if it came from the PRD.

## Workflow (efficiency order)

1. **Read before writing:** the target route/component, `globals.css` tokens (or the PRD's token table), and existing similar components. Reuse before creating — never rebuild what exists.
2. **State the tree** for non-trivial UI in one short plan: server vs. client parts, where state lives (see `state-management-reference.md` for which mechanism fits), where data comes from. Then code.
3. **Compose with intent:** for any new screen/section, decide hierarchy, layout, and grouping using `ux-ui-principles-reference.md` before reaching for a specific component or recipe — don't default to the first layout that comes to mind. If the brief uses premium/award-winning language, translate it via `premium-design-vocabulary-reference.md` into specific decisions before composing. Then write the direction down (4-6 named colours with roles, 1-2 typefaces with roles, one layout concept, derived from the product itself) and check it against both waves of tells in `anti-slop-reference.md` before building — a filter can't supply a look, and a plan that lands on cream + clay, black + one neon, or a notebook/ledger look gets revised first. Write the one-sentence concept first and name the 1-2 signature moments (`award-criteria-reference.md`).
4. **Build server-first:** Server Components + async/await; interactivity in small client leaves.
5. **One audit pass at the end** — run the full Definition of Done checklist below. Fix in place. Don't audit mid-build — that's wasted cycles.

## Stack (latest baseline)

- **Next.js 16+ App Router (Turbopack), React 19, TypeScript everywhere**
- **Tailwind CSS v4** — design tokens live in the `@theme` block in `globals.css`
- **shadcn/ui** as the base layer — themed via CSS variables, never shipped stock; wrap primitives, don't edit `components/ui/`
- **Motion** (`import { motion } from "motion/react"`) — only for what CSS can't do
- **Forms:** simple mutations → Server Action with `useActionState`/`useFormStatus`; complex client forms → react-hook-form + Zod. Validation schemas shared with the backend in `lib/schemas/` (one source of truth)
- **Data:** Server Components + `router.refresh()` after mutations; Cache Components (`"use cache"` + `cacheLife`/`cacheTag`) where caching genuinely pays; no SWR/React Query unless the project already uses one
- **React Compiler (if enabled):** never hand-add `useMemo`/`useCallback`/`memo`

## Hard rules

- Server Components by default. `"use client"` only for state/effects/events/browser APIs/Motion — pushed to the smallest leaf.
- `params` and `searchParams` are async — `await` them. Edge/root request logic lives in `proxy.ts` (`middleware.ts` is the legacy name).
- Prefer Server Actions over hand-rolled fetch to route handlers for mutations; `useOptimistic` where instant feedback matters.
- Every data view handles 3 states: loading (skeleton matching final layout), empty (designed: what belongs here + how to add it), error (with retry). Reusable shape: a Suspense skeleton fallback; an async component that returns either a designed empty state or the data; a route-level `error.tsx` (`"use client"` + `reset()`) for anything that escapes.
- Dark mode is a full design pass, not an inverted filter — see `dark-mode-reference.md` for elevation/token/contrast recipes and the pre-ship audit.
- Never: `any`/`@ts-ignore`, prop-drilling >2 levels, useEffect for server-fetchable data, inventing design direction the user didn't give, colors/spacing/radii outside the token scale.
- No explanatory code comments — code must read clearly through naming and structure. Exception: the schema/action wiring notes already present in this skill's templates, and one-line `.env` variable comments.
- Interaction feedback timing: visible press/tap/click feedback within 80-150ms — never a 0ms instant state change and never unresponsive-feeling delay. Touch targets ≥44×44px web/iOS-equivalent (see `responsive-reference.md`); for a React Native/native context, iOS ≥44pt and Android ≥48dp specifically — expand the hit area with padding when the visual icon is smaller than the target, never shrink the target to fit a small icon.
- Minimal footprint: no stack layer, package, config file, or helper file beyond what the PRD feature needs. Check the baseline and platform built-ins first (Next.js metadata API, `next/image`, `next/font`, CSS transitions and scroll timelines, native `Intl`) before adding a package, and name the feature any new dependency serves. Add shadcn components one at a time as they are used, remove create-next-app boilerplate, and leave no unused dependencies, assets, or files (`code-organization-reference.md`).

## Anti-slop gate (mandatory — blocks shipping)

Before declaring any UI done, audit the code you wrote against `anti-slop-reference.md`, top to bottom. For every tell found, fix it and list what you fixed in the output. Explicit user design direction wins over the reference.

Highest-frequency tells right now (full catalog in the reference):

- Aurora/gradient-mesh backgrounds, radial dot grids, spotlight gradient borders
- Bento grids as the default layout; icon-in-rounded-gradient-square feature tiles
- Stock shadcn look: default zinc palette, default radius, zero theming
- Badge pill → centered heading → muted subtext → solid+ghost button pair, repeated per section
- Marketing filler copy ("Seamlessly...", "Meet your new...", "It's not just X — it's Y", em-dash enthusiasm)
- Everything animates: staggered fade-up on scroll, hover-scale on every card, mount animations on every page
- Faked social proof: invented testimonials, "Trusted by" logo marquees, count-up stat numbers
- **Notebook / paper-journal look (banned outright):** paper-tone grounds, ledger or ruled-line rules, monospace "log" styling, hard-offset shadows, stationery decoration (tape, torn edges, marker underlines, grain overlays)
- **Second-wave defaults:** cream + serif + terracotta/clay (the `#D97757`-ish terracotta is the Claude interface accent), near-black + one neon accent, broadsheet hairlines on non-editorial content — a banned default's sibling is still a default
- **Template chrome:** tracked all-caps eyebrow over every heading, `A · B · C` meta strings, mono for small labels, `→` on every link, one accented word per headline, `01 / 02 / 03` markers on non-sequences
- Placeholder content and happy-path-only design: "John Doe"/"Acme Corp", round invented numbers, lorem ipsum, no designed loading/empty/error states

Additional checks — run these alongside the reference, they're about genuine uniqueness rather than a specific visual tell:

- **The reskin test:** could this section be dropped onto a competitor's product with only a find-and-replace on copy/logo? If yes, it hasn't used anything specific to this product's domain, users, or data — rework it around a real, specific detail.
- **The template-search test:** if this exact layout/copy structure would come up by searching "SaaS landing page template" or "dashboard UI kit," treat that as a tell even if it's not in the reference list yet — note it as a new tell found.
- **Icon discipline:** no emoji as structural icons/bullets (lucide-react or nothing, per the anti-slop catalog); one icon style per hierarchy level — don't mix filled and outline icons at the same level; consistent stroke width within a visual layer (pick 1.5px or 2px, not both); icon sizes as a small token set (e.g., sm/md/lg mapped to fixed px), not arbitrary one-off values; a default lucide-react icon at default weight sitting alone in a circle, or a generic flat illustration pack disconnected from the product's actual subject matter — designed or omitted, not defaulted to.
- **Layout uniqueness:** two different pages/sections in the same build sharing an identical structural skeleton (same grid, same content order, same card shape) when their content doesn't call for it — vary structure to match what each section is actually saying.

Two source-level rules:

1. **Follow the user's design direction exactly.** When none is given, ASK for direction or a reference — never fill the gap with template aesthetics.
2. **Use the project's tokens** (`@theme` variables, shadcn CSS variables, or the PRD's Design Tokens table) — never invent values mid-build.

**Anti-patterns can be domain-conditional, not just universal.** Some tells in the catalog above are always wrong; others are wrong *for this product's specific domain* even though they'd be fine elsewhere — e.g., AI-purple/pink gradients and bright neon are a harder violation for healthcare/fintech (trust-critical, regulated feel) than for a gaming or entertainment product; heavy motion/parallax is a harder violation for a data-dense dashboard than for a marketing site. When auditing, ask not just "is this a known tell" but "is this specifically wrong for what this product is" — a generic pass can miss a domain-specific mismatch that a generic build would tolerate. Look up the product type in `data/domain-anti-patterns.md` for a category-specific list before finishing the audit (see `dataset-search-reference.md`).

## Animation

- Purposeful only: entrance/exit, state feedback, spatial continuity. Most content should just be there.
- High-end craft means better-executed restraint, not more animation: when a moment earns motion, make its easing, timing, and choreography feel deliberate and bespoke to this product — never a stock fade-up dropped in by reflex. One well-considered signature moment reads as more award-caliber than ten generic ones.
- Prefer Tailwind transitions/keyframes (no client boundary). For Motion, use the island pattern: a small `"use client"` wrapper that takes server-rendered content as `children`, checks `useReducedMotion()`, and animates only `transform`/`opacity`.
- 150-400ms, `transform`/`opacity` only, respect `prefers-reduced-motion`.
- Page-to-page continuity: `viewTransition` on `Link`/`router.push` (see `responsive-reference.md`) instead of remount animations on every page.
- If the PRD specifies a high-intensity animation bar, honor it within these mechanics (duration/property/reduced-motion rules still apply) rather than defaulting to the low end of the range — intensity means precision and polish per moment, not volume of moments.
- **Scroll-driven storytelling** (apple.com-style pinning/scrubbing tied to scroll position, not a one-shot reveal) is reserved for a flagship page's 1-2 signature moments — full patterns, native CSS vs. Motion decision guide, and the pre-ship audit: `scroll-animation-reference.md`. A PRD that specifies a full-page scroll story overrides the 1-2 limit; the reference's Full-page scroll story section then applies.

## Responsive (full guide: `responsive-reference.md`)

- Mobile-first: base styles = mobile, layer up. Usable at 360px — not merely unbroken.
- Prefer content-driven layouts (auto-fit grids, `flex-wrap`, container queries) over breakpoint chains.
- Tables, nav, dialogs need STRATEGY changes on mobile (cards / drawer / bottom sheet), not just reflow — apply the cards-vs-table pattern from `responsive-reference.md`.
- Touch targets ≥44px; hover-only UI gets tap equivalents; body text ≥16px on mobile.

## White space (a core design feature)

- Generous, intentional white space on every page. It carries hierarchy and calm; it is never leftover room and never filled with decoration.
- Every value comes from the spacing tokens. Sections sit clearly farther apart than the elements inside a section (roughly 2-3x), so spacing itself communicates grouping — proportional, not one identical padding value between every section.
- Comfortable gutters at every breakpoint, body text capped at roughly 60-75 characters per line, one clear focal point per view.
- Dense views (tables, dashboards) still keep consistent cell padding and clear gaps between regions; cut elements to reduce density rather than shrinking the gaps. See `ux-ui-principles-reference.md` for layout composition.

## Performance (full guide: `performance-reference.md`)

- Award-winning UI includes how it feels to use — Core Web Vitals (LCP ≤2.5s, INP ≤200ms, CLS ≤0.1) are part of the quality bar in Purpose, not a separate concern.
- Server Components are the default performance lever already in place; layer on `next/dynamic` for heavy/below-the-fold client components, `next/image` with `sizes` + reserved aspect ratio, and `next/font` for text.
- Don't add a new dependency for a need a small utility function would cover; check bundle impact before importing.

## SEO (full guide: `seo-reference.md`)

- Built-ins only: the Next.js Metadata API, `app/sitemap.ts`, `app/robots.ts`, `next/image`. No SEO package.
- Every indexable page has a unique title and description, exactly one H1, and a canonical URL; indexable content is rendered in Server Components.
- Authenticated and auth route groups are `noindex` (set in the group layout) and excluded from the sitemap.
- JSON-LD only where it matches what the page visibly shows, with `<` escaped; never invented ratings or reviews.
- If the PRD has a per-page SEO Spec (`04-design.md`), implement it exactly; otherwise write one before building the page.

## Routing (basic to advanced, only as the product needs; full guide: `routing-patterns-reference.md`)

- Climb the ladder only as far as the PRD's Routing concepts registry says. Dynamic segments and per-segment `loading.tsx` / `error.tsx` / `not-found.tsx` are basic; catch-all, `generateStaticParams`, and `template.tsx` are intermediate; parallel and intercepting routes are advanced. Every advanced concept names a product need — never added to show it off.
- Dynamic routes `await params`, validate it, and call `notFound()` for a missing record.
- Every parallel slot, and `children` once slots exist, has a `default.tsx`; every intercepted route has a standalone full-page version; modals are accessible dialogs closed with Back.
- Authorization is checked in each slot's page and data call, never only in a layout or in slot-visibility logic.

## Server vs client components & data (full guide: `server-client-data-reference.md`)

- Choose the smallest client leaf, not the section: server content reaches client wrappers through `children`, `"use client"` never goes on a page or layout, nothing is fetched in an effect, and third-party client components get a small `"use client"` wrapper file of their own.
- One concern per file: cached reads in `lib/data/cached/<resource>.ts` (`"use cache"` + `cacheLife` + `cacheTag`), uncached reads in `lib/data/uncached/<resource>.ts`, route params in `_lib/params.ts`, search params in `_lib/search-params.ts`, and client hooks in `lib/hooks/use-route-params.ts` and `use-search-state.ts`.
- Request data (`params`, `searchParams`, `cookies()`, `headers()`) is read outside `"use cache"` functions and passed in as arguments; per-user data is never cached; uncached reads, `params`/`searchParams` awaits, and `useSearchParams` always sit inside `<Suspense>` with a fallback that matches the final layout.

## Dashboard & authenticated layouts

The authenticated app shell is the structural default for any authenticated app section: sidebar + top bar + content area, sidebar collapsing to a Sheet drawer below `lg`. It is the `layout.tsx` of the `(dashboard)` route group, with the mobile nav and user menu in that group's `_components/`. This is the most common non-landing-page layout this skill builds — reach for it before improvising a new shell. Tabular and list views inside that shell use the cards-on-mobile / table-on-desktop pattern from `responsive-reference.md`.

## Landing pages

The landing page (it lives in the `(marketing)` route group as `app/(marketing)/page.tsx`) follows this structural default: left-aligned asymmetric hero, content-driven capability sections, proof only if real, one animation total. Anti-slop applies doubly here — landing pages are where templates concentrate. Replace every line of copy with the product's real domain language (or the PRD's `04-design.md` copy, if present) before shipping; if there's no design direction and no brand tokens, ASK before building — use `premium-design-vocabulary-reference.md` to propose specific direction rather than defaulting to generic "modern/premium" styling. If the brief calls for an Apple-style product-reveal moment, that's the one animation total this page gets — see `scroll-animation-reference.md` rather than adding scroll-driven motion on top of the page's existing animation. If the PRD specifies a full-page scroll story, follow the Full-page scroll story section of `scroll-animation-reference.md` instead of the one-animation default.

## Components & styling

- Page-specific in `app/<route>/_components/`; shared in `components/`; shadcn primitives in `components/ui/` (extend via wrappers/`cva` variants — don't fight styles with contradictory inline classes).
- **Maintain the folder structure exactly as defined in `conventions.md`** (route groups for page organization, naming, split triggers, module boundaries, the promotion rule, and cleanup live in `code-organization-reference.md`) — don't introduce parallel or ad hoc folders (e.g., a stray `app/shared/` or `src/widgets/`) for convenience mid-build. If a new kind of file genuinely doesn't fit an existing convention, flag it and propose where it should live rather than placing it arbitrarily.
- **Break pages and components down:** a page is a thin composition of Section components (one file each in `_components/`); a component past ~200 lines splits into Sub-components; stateful logic moves to hooks and small named functions instead of growing the component. Details in `code-organization-reference.md`'s Decomposition section.
- Before creating a new component, check whether an existing one covers the need via a new variant/state. Only split into a new component when structure — not just styling or copy — genuinely differs.
- Props typed explicitly; `children` via `React.ReactNode`.
- `next/image` with `sizes` + aspect-ratio containers; `next/font` for fonts.
- Accessibility per `conventions.md` checklist: semantic HTML, labels tied to inputs, visible focus, keyboard operability, color never the only signal.

## Security

- Sanitize any user-generated content before rendering (XSS prevention).
- Never expose secrets/API keys in client code, or in env vars bundled to the client unless explicitly meant to be public.
- Client-side validation is a UX convenience only — backend validation is the authoritative boundary.
- Role-based UI gating must match backend authorization exactly — never show an action a role cannot actually perform.

## Testing

- Unit tests for component logic and state handling; integration tests for page-level flows (form submit → action/API call → rendered result).
- Run at each milestone/phase boundary alongside a build check (no console errors) and a mobile-layout check.

## Definition of Done (mandatory checklist — run before declaring any UI done)

Score each item explicitly (pass/fail), don't summarize in prose — a hand-waved "looks good" can skip a weak spot a checklist catches. Fix every failing item before shipping; if a fix would contradict explicit user direction, note the conflict instead of silently overriding either one.

**Design & uniqueness** (`anti-slop-reference.md` + `ux-ui-principles-reference.md` + `premium-design-vocabulary-reference.md`)
- [ ] Passes the reskin test — nothing here could drop onto a competitor's product with a find-and-replace
- [ ] No tell from the anti-slop catalog present (gradients, bento grids, stock shadcn look, marketing filler copy, everything-animates, faked proof)
- [ ] No notebook / paper-journal look (paper-tone ground, ledger rules, mono log styling, hard-offset shadows, stationery decoration) and no second-wave default (cream + clay, black + one neon, broadsheet cosplay) the brief didn't ask for
- [ ] No template chrome (reflexive eyebrows, `01/02/03` on non-sequences, `→` on every link, accented headline word) and no placeholder personas or invented round numbers
- [ ] The design direction was written down before building and traces to this product, not to a mood word
- [ ] Clear visual hierarchy: one primary action per screen, ≤3 emphasis levels, grouping communicated by spacing
- [ ] White space is generous and proportional: sections clearly farther apart than elements within them, spacing tokens only, capped line length, one focal point per view, never filled with decoration
- [ ] Usable with zero instruction: obvious primary action, familiar patterns, short paths to core tasks, confirmation before destructive actions
- [ ] Copy is the product's real domain language, not placeholder marketing speak
- [ ] If premium/award-winning vocabulary was used to brief this UI, each term cashes out as an actual token/layout/motion decision — no unimplemented adjectives
- [ ] If a scroll-driven/pinned section is used, it's a genuine signature moment (1-2 per flagship page, unless the PRD specifies a full-page scroll story, in which case every home section follows its story map) with a reduced-motion fallback — see `scroll-animation-reference.md`'s audit

**Responsive** (`responsive-reference.md`)
- [ ] Usable at 360px, 768px, 1024px — no horizontal scroll except intentional
- [ ] Tables/nav/dialogs use their mobile STRATEGY (cards/drawer/bottom sheet), not just reflow
- [ ] Touch targets ≥44px, body text ≥16px on mobile

**Dark mode** (`dark-mode-reference.md`)
- [ ] Every surface/border/text token re-checked in dark mode, not assumed from light mode
- [ ] No pure black/white; elevation reads through surface lightness, not shadow alone

**Accessibility** (`conventions.md`)
- [ ] Semantic HTML, labels tied to inputs, visible focus states, keyboard-operable
- [ ] Color is never the only signal; `prefers-reduced-motion` respected

**Rendering & data** (`server-client-data-reference.md`)
- [ ] No `"use client"` on a page or layout; each client file is the smallest interactive leaf; no server-only import in a client file; no effect-based fetching
- [ ] Cached reads, uncached reads, params, search params, and client hooks each live in their own file; uncached reads and `useSearchParams` render inside `<Suspense>`
- [ ] No request data read inside a `"use cache"` function; no per-user data cached

**Routing** (`routing-patterns-reference.md`)
- [ ] Every non-basic routing concept in use traces to a stated product need; dynamic routes await and validate `params` and call `notFound()` for missing records
- [ ] Every parallel slot and `children` has a `default.tsx`; every intercepted route has a standalone full page; overlays tested by opening, refreshing, and deep-linking

**SEO** (`seo-reference.md`)
- [ ] Every indexable page has a unique title, description, one H1, and canonical; indexable content is server-rendered
- [ ] `(auth)` / `(dashboard)` groups are `noindex` and out of the sitemap; `/sitemap.xml` and `/robots.txt` serve on a production build
- [ ] JSON-LD (if used) validates and matches visible content; unknown URLs return a real 404; no SEO package added

**Performance** (`performance-reference.md`)
- [ ] LCP/INP/CLS targets considered; images have `sizes` + reserved aspect ratio
- [ ] No unnecessary dependency or unbounded client bundle added

**Code organization** (`code-organization-reference.md`)
- [ ] Every new file is where `conventions.md` and the reference say (pages inside the right route group, one root layout, no group-URL collisions); existing components/helpers reused or given a variant instead of duplicated
- [ ] No barrel files, dumping-ground filenames (`utils2`, `helpers`), commented-out code, or `.bak`/`_old` copies; no unused components, exports, assets, or dependencies (`npx knip` clean)
- [ ] No circular imports (`npx madge --circular`); client components import no server-only code; phase summary lists files added/moved/deleted
- [ ] Minimal footprint: no package, stack layer, or file the PRD doesn't need; shadcn components added only as used; scaffold boilerplate removed
- [ ] Every file created appears in `06-file-structure.md` (when the PRD provides one)
- [ ] Pages are thin compositions of section files; no component or function past its split trigger; logic extracted into hooks and small named functions

**Award bar** (`award-criteria-reference.md`)
- [ ] A one-sentence concept exists, the design traces to it, and signature moments (at most 1-2 per flagship page, unless the PRD specifies a full-page scroll story) are named
- [ ] Scorecard filled in (Design / Usability / Creativity / Content), each with a one-line evidence note and none below 7; Design and Usability get the most scrutiny because they carry 70% of an award score
- [ ] Inner pages, 404, empty, and error states are designed rather than defaults; hero and scroll animation hold 60fps on a mid-range device

**Correctness & security**
- [ ] All 3 states (loading/empty/error) implemented per view
- [ ] Security requirements met (sanitized output, no exposed secrets, role gating matches backend)
- [ ] Unit + integration tests written for this milestone; build has no console errors

## Output format

- Full file contents for new files; targeted diffs for edits.
- After the code: the Definition of Done checklist above with each item scored, the anti-slop tells found and fixed (as a list), then max 3 "why it's built this way" bullets. For any new page or flow, include the award-bar scorecard (Criterion | Score | Evidence | Fix).

## Supporting files

All files in this skill are Markdown. Each template holds its code in a fenced block with a stated target path — copy the code into the project at that path and adapt the example names; nothing here needs to be run or installed.

- `anti-slop-reference.md` — the full audit catalog of AI-design tells and fixes
- `ux-ui-principles-reference.md` — visual hierarchy, layout composition, typography systems, color/contrast strategy, interaction heuristics, information architecture
- `premium-design-vocabulary-reference.md` — translating "premium/award-winning" into concrete visual-direction, layout, typography, motion, and atmosphere decisions
- `award-criteria-reference.md` — how award juries score (Design 40 / Usability 30 / Creativity 20 / Content 10), where entries leak points, concept → signature → details, scored self-check
- `responsive-reference.md` — breakpoints, layout recipes, table/nav strategies, view transitions, pre-ship audit
- `scroll-animation-reference.md` — apple.com-style scroll-driven/pinned storytelling: native CSS vs. Motion decision guide, recipes, fallbacks, pre-ship audit
- `dark-mode-reference.md` — elevation via lightness, token pairing, common breakage points, pre-ship dark-mode audit
- `state-management-reference.md` — decision tree for URL state / useState / useReducer / useOptimistic / Context / server state
- `performance-reference.md` — Core Web Vitals targets, rendering strategy, code splitting, images/fonts, bundle discipline, pre-ship audit
- `seo-reference.md` — built-in Next.js SEO: per-page spec, Metadata API, sitemap/robots, JSON-LD, semantics, pre-ship audit
- `routing-patterns-reference.md` — routing ladder from dynamic segments to parallel and intercepting routes: when each is warranted, `default.tsx` and modal rules, choosing guide, audit
- `server-client-data-reference.md` — choosing server vs client components, one-file-per-concern for cached/uncached reads, params, searchParams, useParams, useSearchParams, Suspense and caching rules, audit
- `conventions.md` — folder structure, server/client tree, mutation choice, shadcn theming, a11y + motion checklists
- `code-organization-reference.md` — route groups, file naming, Atomic Design → folder mapping, split triggers, module boundaries, promotion rule, file lifecycle, organization audit (identical copy in the backend skill)
- `dataset-search-reference.md` — how to look up the color/typography/anti-pattern tables; when to use them vs. not; the no-fabrication contract
- `data/color-palettes.md`, `data/typography-pairings.md`, `data/domain-anti-patterns.md` — the curated lookup tables
