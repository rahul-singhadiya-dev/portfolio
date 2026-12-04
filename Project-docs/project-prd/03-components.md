# 03 — Component Library: RS (Rahul Singhadiya's Portfolio) — Redesign

This file replaces the earlier library. New direction: a GitHub-style professional identity card as the focal point, a character-by-character typewriter subtitle, and a repository-style project list. Phase names and order are unchanged from `02-pages.md`.

# STEP 1 — GLOBAL DESIGN FOUNDATION

## 1.1 Direction (checked against the anti-slop rules before anything else)

| Decision | Choice | Role |
|---|---|---|
| Colour: **Ground** | `#F2F3F5` light / `#0B0C0E` dark | Page background (cool neutral, not a paper tone) |
| Colour: **Tile** | `#FFFFFF` light / `#15171B` dark | Rows, forms, contact tiles |
| Colour: **Ink** | `#0B0C0E` light / `#F2F3F5` dark | Text, primary fills, the identity card |
| Colour: **Slate** | `#555A64` light / `#A7ACB6` dark | Secondary text |
| Colour: **Pulse** | `#0E7A45` light / `#3ED68E` dark | Only the availability and live-link dot |
| Colour: **Alert** | `#B3261E` light / `#FF8077` dark | Only admin errors and destructive actions |
| Typefaces | **Bricolage Grotesque** (display, 600-800): name, headings, project titles. **Geist** (400-600): body and UI. **Geist Mono**: admin slugs and URLs only (real identifiers) | |
| Layout concept | One centered 760px column: an ink identity card first, then white work tiles beneath it, with one full-bleed moving band (skills) as the only break in the column | |

Rule check: no cream or paper ground, no serif, no terracotta; the near-black dark ground has no neon brand accent (Pulse is a status dot); no ruled rows, hairline-plus-shadow cards, hard shadows, glows, glass, grain, or blobs; no numbered markers, tracked eyebrow labels, or welded arrows. The one uppercase style in the product (`.t-typed`) exists only for the typewriter subtitle the brief requires. Mono is limited to admin identifiers. Black and white dominate by brief; distinction comes from the ink identity card, the typing subtitle, and Bricolage at scale, not from an accent colour.

## 1.2 Concept and signature moments

**Concept:** RS is a developer ID card: one ink-black identity card that introduces Rahul and types out what he builds, with his work listed beneath it like a repository list you can open.

| Flagship page | Signature moment 1 | Signature moment 2 |
|---|---|---|
| Home | The identity card rises on a spring, the avatar opens with a circular reveal, and the subtitle types itself character by character; the card tilts toward the pointer | The skills band: two rows of names sliding in opposite directions, slowing to a stop when you reach for them |
| Projects | Each repository-style row lifts, zooms its thumbnail inside a mask, and reveals its link buttons on hover | Opening a row morphs its title into the detail page heading |
| Project detail | Title morph from the row | Images open with a bottom-up clip reveal on scroll |

## 1.3 Colour tokens (light AND dark, user toggle)

Toggle: `ThemeToggle` (in SiteHeader and AdminShell) sets `data-theme="light|dark"` on `<html>`. First visit follows `prefers-color-scheme`; afterwards the choice is stored in `localStorage` (`rs-theme`). A blocking inline script applies it before paint. The switch plays as an expanding circle from the toggle (View Transitions API with clip-path; 200ms crossfade fallback).

| Token | Light | Dark | Usage |
|---|---|---|---|
| `background` | `#F2F3F5` | `#0B0C0E` | Page ground |
| `surface` | `#FFFFFF` | `#15171B` | Tiles, rows, forms, dock |
| `border-field` | `#7E838D` | `#7C818C` | Input and dropzone outlines only (3.4:1 / 5.0:1 on background) |
| `text-primary` | `#0B0C0E` | `#F2F3F5` | Headings, body |
| `text-secondary` | `#555A64` | `#A7ACB6` | Taglines, captions, inactive nav |
| `primary` | `#0B0C0E` | `#F2F3F5` | Primary button, active nav pill, toast, progress bar |
| `primary-hover` | `#2A2D33` | `#D5D8DE` | Admin button hover/press only |
| `on-primary` | `#FFFFFF` | `#0B0C0E` | Text/icons on `primary` |
| `card` | `#0B0C0E` | `#F2F3F5` | Identity card fill (always the opposite of the page) |
| `on-card` | `#F4F5F7` | `#0B0C0E` | Text on the identity card |
| `on-card-secondary` | `#A9AEB8` | `#4A4F59` | Description and meta on the identity card |
| `success` | `#0E7A45` | `#3ED68E` | StatusDot live/available only |
| `warning` | `#8A5800` | `#F2B84B` | Admin unsaved-changes notice |
| `danger` | `#B3261E` | `#FF8077` | Field errors, delete, offline dot |
| `focus-ring` | `#0B0C0E` | `#F2F3F5` | 2px ring, 3px offset |

Verified contrast (WCAG): light: text-primary 17.6:1 on background and 19.6:1 on surface, text-secondary 6.2:1 / 6.9:1, success 4.9:1 / 5.4:1, warning 5.4:1, danger 5.9:1, on-primary/primary 19.6:1, on-card/card 17.9:1, on-card-secondary/card 8.8:1. Dark: text-primary 17.6:1 / 16.2:1, text-secondary 8.6:1 / 7.9:1, success 10.5:1, warning 10.9:1, danger 8.0:1, on-primary/primary 17.6:1, on-card/card 17.6:1, on-card-secondary/card 7.4:1. All pass AA independently. Status is never colour alone.

## 1.4 Typography

| Class | Font | Weight | Size (mobile to desktop) | Line height | Tracking | Use |
|---|---|---|---|---|---|---|
| `.t-display` | Bricolage Grotesque | 800 | `clamp(5rem, 24vw, 12rem)` | 0.85 | -0.04em | Error codes only |
| `.t-h1` | Bricolage Grotesque | 800 | `clamp(2.25rem, 6vw, 3.75rem)` | 1.04 | -0.03em | Page titles, profile name |
| `.t-h2` | Bricolage Grotesque | 700 | `clamp(1.5rem, 3.5vw, 2rem)` | 1.12 | -0.02em | Section titles, skills band |
| `.t-h3` | Bricolage Grotesque | 600 | 1.25rem | 1.25 | -0.01em | Project titles, role, contact labels |
| `.t-h4` | Geist | 600 | 1rem | 1.35 | 0 | Admin group titles |
| `.t-body-lg` | Geist | 400 | 1.125rem | 1.6 | 0 | Summaries, bio |
| `.t-body` | Geist | 400 | 1rem | 1.65 | 0 | Body (max 68ch) |
| `.t-body-sm` | Geist | 400 | 0.875rem | 1.55 | 0 | Taglines, helper text |
| `.t-caption` | Geist | 500 | 0.8125rem | 1.4 | +0.01em | Categories, stack, labels (sentence case) |
| `.t-button` | Geist | 600 | 0.9375rem | 1 | 0 | Buttons, tabs, nav |
| `.t-typed` | Geist | 600 | 0.8125rem to 0.875rem | 1.4 | +0.08em, uppercase | Typewriter subtitle only |
| `.t-code` | Geist Mono | 400 | 0.875rem | 1.5 | 0 | Admin slugs and URLs only |

Classes are independent of heading levels: every page has one `h1` and an in-order outline styled with whichever class the layout needs. Rationale: Bricolage Grotesque has optical-size character that makes a name and project titles feel designed rather than defaulted, matching a developer with a distinct voice; Geist is neutral and crisp at small sizes, close to the interface language people know from GitHub. Both load through `next/font` (free, self-hosted, `display: swap`).

## 1.5 Design style

**Monochrome product UI with an identity-card focal point:** hierarchy by scale and tone, soft tile surfaces on a cool ground, one dark card as the anchor, and motion as the personality. No decoration beyond what carries meaning.

## 1.6 Brand voice

Plain, friendly, direct, precise, quietly confident. First person, short sentences.
Anti-example: "Passionate full-stack ninja crafting pixel-perfect digital experiences that delight users!"

## 1.7 Spacing, sizing, radius

Base unit 4px; tokens only.

| Token | px | Token | px |
|---|---|---|---|
| `space-1` | 4 | `space-7` | 48 |
| `space-2` | 8 | `space-8` | 64 |
| `space-3` | 12 | `space-9` | 96 |
| `space-4` | 16 | `space-10` | 128 |
| `space-5` | 24 | `space-11` | 192 |
| `space-6` | 32 | | |

- **Section vs element:** elements inside a group sit `space-3` to `space-4` apart; groups inside a section `space-5` to `space-6`; sections `space-8` (mobile), `space-9` (tablet), `space-10` (desktop), at least 3x the gap inside a group and deliberately varied (hero to work `space-10`, work to skills `space-9`, skills to footer `space-10`).
- **Container:** 760px (47.5rem) centered. Admin 960px. Gutters: mobile `space-5`, tablet `space-6`, desktop auto margins (about 340px each side at 1440). The skills band is the only full-bleed element.
- **Reading width:** body max 68ch; descriptions max 56ch.
- **Density:** one focal point per view; empty space is never filled with decoration. Mobile pages end with `space-11` bottom padding so the dock never covers content.
- **Control sizing tiers:** sm 44px, md 52px, lg 60px height; icon buttons 44x44.
- **Radius by role:** `radius-card` 32px (identity card, auth card, contact tiles, dialogs), `radius-tile` 20px (project rows, admin rows, toasts, empty state), `radius-media` 14px (images), `radius-field` 12px (inputs, RS badge), `radius-pill` 999px (buttons, tags, nav pills).
- **Elevation:** none. No shadows. Layers separate by tone: white tiles on cool ground, the ink card on both.

## 1.8 Responsive requirement

Breakpoints (fixed, mobile-first): **mobile < 640px**, **tablet 640-1023px**, **desktop >= 1024px** (Tailwind `sm` 640, `lg` 1024; no `md`).

| Concern | Mobile | Tablet | Desktop |
|---|---|---|---|
| Navigation | Slim top bar (RS badge, theme toggle) plus a floating bottom dock with four labelled items | Top bar with inline links | Top bar with inline links |
| Type | Clamp minimums | Mid clamp | Clamp maximums |
| Gutters / sections | 24px / `space-8` | 32px / `space-9` | auto / `space-10` |
| Columns | One | Two where noted per component | Two where noted per component |
| Pointer effects | None; tap targets 44px+ | Tilt and hover if `(hover: hover)` | Tilt and hover |

No horizontal scroll at any breakpoint except two intentional components: the skills band and the admin tab strip on mobile.

## 1.9 Accessibility floor

WCAG AA contrast in both modes (verified above); visible 2px `focus-ring` with 3px offset on every interactive element; full keyboard operation with a "Skip to content" link first in tab order; targets at least 44px; `prefers-reduced-motion` replaces transitions with a 120ms fade, stops the typewriter on its first phrase, stops the skills band (static list), and turns off tilt and the iris; anything that moves for more than 5 seconds has a pause control (skills band); decorative layers are `aria-hidden`; one `h1` per page.

## 1.10 Ease of use

Every screen has one obvious primary action (per `02-pages.md`). Familiar patterns only: GitHub-style profile layout, repository-style rows, top nav and bottom dock, tabs, side sheets, inline form errors. Forgiving admin: delete asks for clear confirmation and then offers a 10-second Undo; closing an edited form asks "Discard changes?"; guidance sits inline ("Slug is the web address: userscope becomes /projects/userscope"). Resume download is one tap from the first screen.

## 1.11 What beats the competitive norm

Versus **Peerlist**: its profiles share one template inside a feed. RS opens with a GitHub-familiar identity card that types out what Rahul builds and offers his resume in one tap, on a site he owns and edits in seconds.

## 1.12 Design quality bar

Award-caliber craft on every screen, judged like Awwwards (Design 40%, Usability 30%, Creativity 20%, Content 10%): fundamentals outrank effects. Priority order: polish and alignment, speed (animate `transform`, `opacity`, `clip-path`; LCP under 2s), mobile parity, accessibility, then extra motion. Admin, error, and empty screens meet the same bar; every choice traces to the concept and signature moments above.

## 1.13 Premium design vocabulary (each choice maps to a token or rule)

| Dimension | Choice | Traces to |
|---|---|---|
| Visual direction | High-contrast monochrome product UI, one ink identity card | `card`/`on-card` tokens, no-shadow elevation rule |
| Layout | Single column, asymmetric card interior (avatar and facts left, text right), generous negative space, one full-bleed band | `space-9/10` section rule, ProfileCard grid, SkillMarquee |
| Typography | Expressive Bricolage 800 headings against restrained Geist body; one uppercase typing line | `.t-h1`, `.t-body`, `.t-typed` |
| Motion | Spring-based interactions, per-character typing, marquee, scroll-triggered reveals | Motion tokens below |
| Atmosphere | Confident and tactile: cards tilt, buttons press, tiles lift | `spring-ui`, tilt and press rules |

## 1.14 Animation requirement (global mandate)

The whole product is animated at high intensity: every component and page has load-in, interaction, and transition motion, and motion is the brand differentiator. Library: Motion (`motion/react`) via `LazyMotion` + `domMax` (shared-element morphs need it).

| Motion token | Value |
|---|---|
| Durations | `instant` 120ms, `fast` 200ms, `base` 360ms, `slow` 640ms, `hero` 1100ms |
| Easings | `out-expo` cubic-bezier(0.16, 1, 0.3, 1); `in-out` cubic-bezier(0.76, 0, 0.24, 1) |
| Springs | `spring-ui` stiffness 320 / damping 30; `spring-soft` 180 / 24; `spring-pop` 420 / 22 |
| Stagger | 60ms between siblings (30ms for small items) |
| Reveal | Text rises from a masked line (translateY 110% to 0); images clip-reveal bottom-up with scale 1.08 to 1 |
| Press | scale 0.97 with `spring-ui` on every button and link |
| Typewriter | 55ms per character typed, 28ms deleted, 1600ms hold, 350ms pause |

Mobile durations are 20% shorter. Reduced-motion fallbacks are in 1.9.

---

# STEP 2 — COMPONENTS

**Registry changes versus `02-pages.md`:** InversionMask (cursor lens) no longer exists in this design; it is replaced by **ScrollProgress** (new — not in Prompt 2 registry). ProjectRow, RSMonogram, and every other registry name are kept and redesigned. New components added: ProfileCard, TypewriterText, SkillMarquee, plus single-page components ContactLinkList, ImageUploader, EntityEditor, LoginForm, ResumeUploader. **ResumeUploader moves from Phase 2 to Phase 1** because the hero shows "Download resume" from launch (the stable `/resume` URL still ships in Phase 2). All of these are flagged "new — not in Prompt 2 registry".

## Batch 1 — Phase 1 — MVP, part 1 (15 shared components)

### 1. SiteHeader

**A) Identity**
- **Name:** SiteHeader
- **Purpose:** Navigation, logo, and theme toggle; bottom dock on mobile.
- **Used on:** Home, Projects, Project detail, About, Contact
- **Variants/states:** default, link hover, link active, theme flipping, dock item pressed
- **Render type:** Server shell with Client leaves (`NavPill`, `ThemeToggle`, `MobileDock`): active-route detection, theme, and layout animation need client state.

**B) UI/UX Description**
**Tablet and desktop:** a 72px bar on `background`, no border or shadow. RSMonogram (sm badge) at the left; four links (Home, Projects, About, Contact) at the right in `.t-button`, each a 44px-tall `radius-pill` hit area. The active link sits on a `primary` pill with `on-primary` text; the pill glides between links with a shared-layout `spring-ui`. Hover on an inactive link fades in a `surface` pill (`fast`). ThemeToggle follows the links: a custom 20px glyph (circle split by a diagonal, filled on one side, 1.75px stroke) that rotates 180 degrees while the page flips through an expanding circle from the button. Its label is "Switch to dark theme" or "Switch to light theme".

**Mobile:** a slim 56px top bar holds the RS badge (left) and ThemeToggle (right). A floating dock sits 16px above the bottom edge and 16px from each side (max width 360px, centered, safe-area aware): a `surface` bar with `radius-card`, 64px tall, four items, each a custom 22px icon above a `.t-caption` label (Home, Projects, About, Contact). The active item is a `primary` pill behind icon and label that slides between items with `spring-ui`. Labels are always visible. A "Skip to content" link is the first focusable element. Load-in: top bar fades down (`base`); the dock rises from below with `spring-soft`; links or items stagger 60ms.

**C) Sub-components / Elements**

| Element | Role | Design tokens used |
|---|---|---|
| SkipLink | Jump to main content | `primary`, `on-primary`, `radius-pill`, `.t-button` |
| HeaderBar | Top bar container | `background`, `space-4` |
| NavLink | One route link | `.t-button`, `text-secondary`, `text-primary` |
| NavPill | Sliding active pill | `primary`, `on-primary`, `spring-ui` |
| ThemeToggle | Light/dark switch (also used by AdminShell) | `text-primary`, 44px target, `slow` |
| MobileDock | Floating bottom navigation | `surface`, `radius-card`, 64px |
| DockItem | Icon plus label | `.t-caption`, `text-secondary`, `on-primary` when active |

### 2. SiteFooter

**A) Identity**
- **Name:** SiteFooter
- **Purpose:** Close each page with identity and social links.
- **Used on:** Home, Projects, Project detail, About, Contact
- **Variants/states:** default, link hover (from SocialIconBar), in-view reveal
- **Render type:** Server: static; reveal via the `Reveal` wrapper.

**B) UI/UX Description**
A `surface` tile (`radius-card`) the width of the column, padding `space-6`, sitting after the page's final section with the section gap above. Row: RSMonogram (md badge) and "Rahul Singhadiya" in `.t-h3` at the left; SocialIconBar (on-ground variant) at the right; below, `.t-caption` `text-secondary`: "© 2026 Rahul Singhadiya" (year computed). Mobile: everything stacks and left aligns with `space-4` between rows, and the page keeps `space-11` of bottom padding under it for the dock. Tablet and desktop: one row, space-between, copyright beneath. Animation: tile rises 24px and fades in on entering the viewport (`slow`, `out-expo`), contents stagger 60ms.

**C) Sub-components / Elements**

| Element | Role | Design tokens used |
|---|---|---|
| FooterIdentity | Badge and name | `.t-h3`, `text-primary` |
| FooterCopyright | Rights line | `.t-caption`, `text-secondary` |

### 3. ScrollProgress (new — not in Prompt 2 registry; replaces InversionMask)

**A) Identity**
- **Name:** ScrollProgress
- **Purpose:** A thin reading-progress bar that moves with the scroll.
- **Used on:** Home, Projects, Project detail, About, Contact
- **Variants/states:** hidden (page not scrollable), tracking, reduced-motion (no smoothing)
- **Render type:** Client: scroll position hook.

**B) UI/UX Description**
A fixed 3px bar at the very top of the viewport above the header, `primary` fill, `transform-origin: left`, scaled from 0 to 1 with the page scroll through a `spring-ui` smoothing. It is `aria-hidden` and not focusable. It stays within the viewport width on every breakpoint; on mobile it sits above the slim top bar. Under reduced motion the bar follows scroll without smoothing. No copy.

**C) Sub-components / Elements**

| Element | Role | Design tokens used |
|---|---|---|
| ProgressBar | The scaled bar | `primary`, `spring-ui` |

### 4. PageTransition

**A) Identity**
- **Name:** PageTransition
- **Purpose:** Iris wipe between routes plus staggered content reveal.
- **Used on:** Home, Projects, Project detail, About, Contact
- **Variants/states:** idle, covering, revealing, slow-route, reduced-motion (120ms fade)
- **Render type:** Client: router navigation and Motion.

**B) UI/UX Description**
On an internal navigation, `TransitionLink` starts a `primary`-coloured circle at the click or tap point that grows (`clip-path: circle()`) to cover the viewport (`base`, `in-out`). The route changes while covered, then the circle shrinks toward the RS badge in the header and vanishes into it (`slow`, `out-expo`) while elements wrapped in `Reveal` rise 24px and fade in with 60ms stagger. First load starts covered with the RS badge centered, then the cover collapses into the header badge. If a route takes over 1.5s, the centered badge pulses (scale 1 to 0.94, 800ms loop). Skipped for same-page, hash, modified, and external links. Reduced motion: 120ms crossfade. Mobile durations are 20% shorter. No copy.

**C) Sub-components / Elements**

| Element | Role | Design tokens used |
|---|---|---|
| IrisOverlay | Expanding/collapsing circle | `primary`, `in-out`, `out-expo` |
| TransitionLink (new — not in Prompt 2 registry) | Internal link that triggers the iris; used by SiteHeader, ProjectRow, BackLink | `spring-ui` press |
| Reveal (new — not in Prompt 2 registry) | Wrapper for rise/clip reveals on mount or in view | `base`, `out-expo`, 60ms stagger |

### 5. RSMonogram

**A) Identity**
- **Name:** RSMonogram
- **Purpose:** The "RS" badge logo.
- **Used on:** Home, Contact (via SiteHeader), Login, 404, 500, Maintenance; also SiteFooter, AuthCard, PageTransition
- **Variants/states:** `sm` 40px, `md` 56px; default, hover, pressed, load-in
- **Render type:** Server: inline SVG, CSS motion only.

**B) UI/UX Description**
A square `primary` badge (`radius-field`) holding "RS" in Bricolage Grotesque 800, `on-primary`, -0.04em tracking (17px in `sm`, 24px in `md`), drawn as outlined SVG text so there is no font flash. `role="img"` with the label "RS, Rahul Singhadiya's logo". Load-in: scales from 0.6 and rotates from -12 degrees to 0 with `spring-pop`. Hover rotates -6 degrees (`spring-ui`); press scales 0.94. The badge links home in the header. Same at every breakpoint.

**C) Sub-components / Elements**

| Element | Role | Design tokens used |
|---|---|---|
| BadgeShape | Square body | `primary`, `radius-field` |
| BadgeLetters | "RS" lettering | `on-primary`, Bricolage 800 |

### 6. SocialIconBar

**A) Identity**
- **Name:** SocialIconBar
- **Purpose:** Icon links to GitHub, LinkedIn, X, and email.
- **Used on:** Home (inside ProfileCard) and SiteFooter on Home, Projects, Project detail, About, Contact
- **Variants/states:** `on-card` (inside the identity card), `on-ground` (footer); default, hover, focus, pressed; hidden links are not rendered
- **Render type:** Server: plain links, CSS hover.

**B) UI/UX Description**
Each link is a 44x44px `radius-field` square holding a 20px custom-drawn glyph (24px grid, 1.75px stroke, round joins; marks for GitHub, LinkedIn, X, and an envelope). Rest state: `on-card` at 12% fill with `on-card` glyph (card) or `background` fill with `text-primary` glyph (ground). Hover or focus: the square fills solid with the inverse (glyph flips colour), lifts 2px, with `spring-ui`; press scales 0.94. Labels: "Rahul on GitHub", "Rahul on LinkedIn", "Rahul on X", "Email Rahul". External links open in a new tab with `rel="noopener noreferrer"`. Gap `space-2` on mobile, `space-3` from tablet; four icons fit a 320px screen. Load-in: icons pop in with `spring-pop`, 60ms stagger.

**C) Sub-components / Elements**

| Element | Role | Design tokens used |
|---|---|---|
| SocialIcon | One link | `radius-field`, 44px target |
| IconGlyph | Custom SVG mark | stroke 1.75px |
| HoverFill | Inverse fill on hover/focus | `on-card`, `primary`, `fast` |

### 7. StatusDot

**A) Identity**
- **Name:** StatusDot
- **Purpose:** Availability bubble now; live-link proof later.
- **Used on:** Home (avatar bubble), Projects, Project detail (proof states when link checks ship)
- **Variants/states:** `bubble` (on the avatar), `inline`; available, live, checking, offline
- **Render type:** Server: CSS animation; relative time computed on the server.

**B) UI/UX Description**
**Bubble:** a 32px-tall `surface` pill with `radius-pill`, overlapping the avatar's lower-right edge by 12px, holding an 8px dot and the label in `.t-caption` `text-primary`. **Inline:** the dot and label without a pill, `.t-caption`. The dot has an expanding 2px ring (scale 1 to 2.4, opacity 0.5 to 0, 1800ms loop) in `success`; `offline` is a static `danger` dot; `checking` pulses slowly in `text-secondary`. Copy: "Open to work" (default, editable), "Live · checked 2d ago", "Offline", "Checking...". The bubble pops in with `spring-pop` after the avatar reveal. Same size at all breakpoints; on a 320px screen the label may be shortened by the owner. Reduced motion: no ring.

**C) Sub-components / Elements**

| Element | Role | Design tokens used |
|---|---|---|
| Dot | 8px status circle | `success`, `danger`, `text-secondary` |
| Ring | Pulsing halo | `success`, 1800ms |
| StatusLabel | Status text | `.t-caption`, `text-primary` |
| BubbleShell | Pill around dot and label | `surface`, `radius-pill`, 32px |

### 8. ProjectRow

**A) Identity**
- **Name:** ProjectRow
- **Purpose:** A project as a repository-style row with thumbnail, summary, and link buttons.
- **Used on:** Home (Selected Projects), Projects
- **Variants/states:** default, hover/focus, pressed, loading skeleton, image-missing
- **Render type:** Server row; Client leaf for the hover lift and thumbnail zoom (spring).

**B) UI/UX Description**
A `surface` tile (`radius-tile`, padding `space-3`). **Tablet and desktop:** thumbnail on the left (16:10, 38% width, `radius-media`), text on the right: top line has the title (`.t-h3`) and the category as a `background`-filled `radius-pill` tag (`.t-caption`); below, a two-line tagline in `.t-body-sm` `text-secondary`; below that, up to four stack names in `.t-caption` `text-secondary` plus "+N" for the rest; at the bottom right, two 44px icon buttons (GitHub, Live site) as separate targets above the row's stretched link. **Mobile:** thumbnail on top at full width, text beneath, icon buttons in a row at the bottom. No dividers between rows; rows sit `space-4` apart.

Hover or focus lifts the tile 3px (`spring-ui`), zooms the thumbnail to 1.06 inside its mask (`slow`), and underlines the title with a line drawing in from the left (`fast`); icon buttons fill inverse. Press scales 0.99 and starts the title morph into the detail page heading. Missing image: an ink block (16:10) with the project's initials in `.t-h2` `on-primary`. Loading: a tile with a thumbnail block and three bars in `background`, pulsing opacity 1 to 0.5 over 1200ms (no gradient shimmer). Accessible name: "{Title}, {Category}. Open project." Rows rise 24px with 60ms stagger on entering the viewport; mobile thumbnails clip-reveal bottom-up.

**C) Sub-components / Elements**

| Element | Role | Design tokens used |
|---|---|---|
| RowThumb | Cropped screenshot | `radius-media`, `slow` zoom |
| RowTitle | Project name | `.t-h3`, `text-primary` |
| RowCategory | Category tag | `.t-caption`, `background`, `radius-pill` |
| RowTagline | Two-line summary | `.t-body-sm`, `text-secondary` |
| RowStack | Technology names | `.t-caption`, `text-secondary` |
| RowActions | GitHub and Live buttons | `radius-field`, 44px, `primary` fill on hover |
| RowPlaceholder | Initials fallback | `primary`, `on-primary`, `.t-h2` |
| RowSkeleton | Loading tile | `surface`, `background`, 1200ms pulse |

### 9. ProjectDetailView

**A) Identity**
- **Name:** ProjectDetailView
- **Purpose:** Shared project detail body: header, images, stack.
- **Used on:** Project detail, Admin preview (when it ships)
- **Variants/states:** default, image-missing, single or multiple images, draft banner slot (admin preview)
- **Render type:** Server: static content; `Reveal` leaves for motion.

**B) UI/UX Description**
**Header:** the title as the page's one `h1` in `.t-h1` with the category tag beside or above it; summary in `.t-body-lg` (max 56ch); two buttons: "Live demo" (`primary` fill pill, 52px, external-link glyph because it opens a new tab) and "GitHub" (`surface` fill pill, 52px). **Images:** one to three, stacked `space-6` apart at full column width with `radius-media`; images two and three sit side by side from tablet up. **Stack:** `.t-h3` "Built with" and `surface` pills (36px, `.t-body-sm`, non-interactive) wrapping with `space-2` gaps. Missing image: ink block with initials. Hover on buttons inverts fill (`base`, `out-expo`). Mobile: buttons stacked full width; tablet: inline; desktop: summary column limited to 56ch, buttons beneath it. Images clip-reveal bottom-up with scale 1.08 to 1 as they enter (`slow`). External links use `rel="noopener noreferrer"`; every image needs admin-supplied alt text.

**C) Sub-components / Elements**

| Element | Role | Design tokens used |
|---|---|---|
| ProjectHeader | Title, category, summary | `.t-h1`, `.t-body-lg` |
| ExternalButton | Live demo / GitHub pill | `primary`, `surface`, `radius-pill`, 52px |
| ProjectGallery | Image stack | `space-6`, `radius-media` |
| ProjectImage | One revealed image | `slow`, `out-expo` |
| StackList | Tag wrap row | `space-2` |
| StackTag | One technology | `surface`, `radius-pill`, `.t-body-sm` |

### 10. BackLink

**A) Identity**
- **Name:** BackLink
- **Purpose:** Return to the previous level.
- **Used on:** Project detail ("All projects"), 404 ("All projects"), Admin preview ("Back to editor")
- **Variants/states:** default, hover, focus, pressed
- **Render type:** Server link (wraps `TransitionLink` on public routes).

**B) UI/UX Description**
A 44px `radius-pill` button on `surface` holding a custom back mark (two 1.75px strokes forming a chevron, 14px) and the label in `.t-button`. Hover fills it `primary` with `on-primary` text and slides the mark 4px left (`fast`); press scales 0.97. Copy: "All projects", "Back to editor". Left aligned to the gutter at every breakpoint. Load-in: fades and rises 8px (`base`).

**C) Sub-components / Elements**

| Element | Role | Design tokens used |
|---|---|---|
| BackMark | Chevron glyph | stroke 1.75px |
| BackLabel | Link text | `.t-button` |

### 11. EmptyState

**A) Identity**
- **Name:** EmptyState
- **Purpose:** Say a list is empty and offer the next step.
- **Used on:** Projects (public), Admin dashboard (tabs)
- **Variants/states:** public, admin (with action)
- **Render type:** Server: static.

**B) UI/UX Description**
A `surface` tile (`radius-tile`, padding `space-6`), left aligned: `.t-h3` line, `.t-body-sm` `text-secondary` line (max 56ch), and an optional primary pill. No illustration. Lines rise from masked lines (`base`), the tile fades in. Copy, public: "Nothing shipped here yet." / "New projects land as they're finished. Check back soon, or find Rahul on GitHub." / "Visit GitHub". Admin: Projects "No projects yet." / "Add your first project to show it on the site." / "Add project"; Skills "No skills yet." / "Add the tools you want visitors to see." / "Add skill"; Social links "No links yet." / "Add GitHub, LinkedIn, X, or email so visitors can reach you." / "Add link"; Timeline "No timeline items yet." / "Add your education and milestones to show them on the About page." / "Add timeline item". The action is full width on mobile and auto width from tablet.

**C) Sub-components / Elements**

| Element | Role | Design tokens used |
|---|---|---|
| EmptyTitle | Headline | `.t-h3` |
| EmptyBody | Explanation | `.t-body-sm`, `text-secondary` |
| EmptyAction | Next-step button | `primary`, `on-primary`, `radius-pill` |

### 12. ErrorState

**A) Identity**
- **Name:** ErrorState
- **Purpose:** A typographic message with one recovery action for system pages.
- **Used on:** Access denied, 404, 500, Maintenance
- **Variants/states:** not-found, server-error, access-denied, maintenance; `compact` (code at `.t-h1`, for use inside AuthCard)
- **Render type:** Server; Client leaf for the retry button (`reset()`).

**B) UI/UX Description**
Left-aligned in the column: a three-digit code in `.t-display` (`text-primary`) above a `.t-h2` line, a `.t-body` line, and a primary pill. The digits drop in one by one (80ms stagger, `spring-pop`) and settle; on `server-error` they jitter once (x ±4px, 160ms). Copy: not-found "404" / "This page doesn't exist." / "The link may be old, or the project is still a draft." / "Back home"; server-error "500" / "Something broke on my side." / "Try again. If it keeps happening, email me." / "Try again"; access-denied "403" / "This area is private." / "You're signed in, but this account isn't the site owner's." / "Sign out"; maintenance "503" / "Updating the site." / "A quick update is under way. It should be back in a few minutes." / "Refresh". Mobile: action full width at 52px; tablet and desktop: auto width.

**C) Sub-components / Elements**

| Element | Role | Design tokens used |
|---|---|---|
| ErrorCode | Large digits | `.t-display`, `spring-pop` |
| ErrorTitle | One-line message | `.t-h2` |
| ErrorBody | Short guidance | `.t-body`, `text-secondary` |
| ErrorAction | Recovery button | `primary`, `on-primary`, `radius-pill` |

### 13. AuthCard

**A) Identity**
- **Name:** AuthCard
- **Purpose:** Centered container for sign-in and access-denied.
- **Used on:** Login, Access denied
- **Variants/states:** default, loading, error (shake)
- **Render type:** Server container; Client leaf for shake and progress line.

**B) UI/UX Description**
A 440px `surface` tile (`radius-card`, no border or shadow) centered vertically on a plain `background` page with no header or footer. Padding `space-7` (tablet and desktop), `space-5` (mobile); RSMonogram (md) at the top, `space-5` above the title slot. Mounts rising 32px with `spring-soft`. Loading: a 3px `primary` line loops across the card's top edge (1200ms). Error: shake (x: -8, 8, -4, 4, 0 over 360ms). Mobile: full width inside 24px gutters.

**C) Sub-components / Elements**

| Element | Role | Design tokens used |
|---|---|---|
| CardHeader | Badge and title slot | `space-5`, `.t-h2` |
| CardBody | Content slot | `space-4` |
| ProgressLine | Loading line | `primary`, 1200ms loop |

### 14. AdminShell

**A) Identity**
- **Name:** AdminShell
- **Purpose:** Frame for every admin screen: header, tabs, session handling.
- **Used on:** Admin dashboard, Admin preview and Admin settings (when they ship)
- **Variants/states:** default, session-expired, tab active/hover
- **Render type:** Server (session guard, layout); Client leaves `EntityTabs` and `ThemeToggle`.

**B) UI/UX Description**
960px container. Header: RSMonogram (sm) and "Admin" in `.t-h4` at the left; at the right "View site" (text link, new tab, tablet and up), ThemeToggle, and a "Sign out" `surface` pill (44px). Below it, EntityTabs: a `surface` track (`radius-pill`, 52px high) holding Profile, About, Projects, Skills, Social links in `.t-button`; a `primary` pill slides under the active tab (`spring-ui`). Panels switch with a 200ms crossfade and 12px rise. Session-expired: a sticky `surface` banner, "Your session expired. Sign in again to keep editing." with a "Sign in" button; edits are kept in `sessionStorage`. Mobile: header holds badge, ThemeToggle, "Sign out"; "View site" moves to a text link under the tabs; the tab track scrolls horizontally with snap (intentional). Load-in: header fades down, tabs stagger 60ms.

**C) Sub-components / Elements**

| Element | Role | Design tokens used |
|---|---|---|
| AdminHeader | Badge, view site, theme, sign out | `.t-h4`, `space-4` |
| EntityTabs | Section switcher track | `surface`, `radius-pill`, 52px |
| TabPill | Sliding active pill | `primary`, `on-primary`, `spring-ui` |
| SessionBanner | Expired-session notice | `surface`, `warning`, `.t-body-sm` |
| AdminPanel | Content region | `space-8` |

### 15. Toaster

**A) Identity**
- **Name:** Toaster
- **Purpose:** Short feedback: saved, failed, undo.
- **Used on:** Login, Admin dashboard, Admin settings (when it ships)
- **Variants/states:** success, error, info, undo (with action)
- **Render type:** Client: queue, timers, swipe (sonner, restyled).

**B) UI/UX Description**
A `primary` tile (`radius-tile`, `on-primary` text) with a 16px glyph at the left (check, cross, or dash, stroke-drawn; never colour alone) and the message in `.t-body-sm`. Bottom-centre on mobile (above the 16px safe margin, full width inside gutters), bottom-right on desktop (360px). Enters with a slide-up 24px and scale 0.96 to 1 (`spring-pop`), leaves sliding down and fading (`fast`). A 3px timer bar (`on-primary` at 40%) shrinks over 4s (10s for undo) and pauses on hover or focus. Up to three stack with a 6px offset. Errors use `role="alert"`, others `role="status"`; swipe dismisses on touch. Copy: "Saved.", "Couldn't save. Check your connection and try again.", "That file is over 5 MB. Try a smaller one.", "Project deleted." + "Undo", "Signed out."

**C) Sub-components / Elements**

| Element | Role | Design tokens used |
|---|---|---|
| ToastGlyph | Check/cross/dash | `on-primary`, stroke 1.75px |
| ToastMessage | Text | `.t-body-sm` |
| ToastAction | Undo/dismiss button | `.t-button`, `on-primary` |
| ToastTimer | Auto-dismiss bar | `on-primary` 40%, 4s/10s |

## Batch 1 — Phase 1 — MVP, part 2 (8 page-specific components; all new — not in Prompt 2 registry)

### 16. ProfileCard

**A) Identity**
- **Name:** ProfileCard
- **Purpose:** The GitHub-style professional identity card: photo, name, role, typing subtitle, description, facts, social links, resume.
- **Used on:** Home (Hero)
- **Variants/states:** default, no-photo (initials avatar), no-resume (button hidden), no-phrases (typing line hidden), partial facts (missing items hidden), tilt (pointer devices)
- **Render type:** Server composing Client leaves (`CardTilt`, `TypewriterText`, avatar reveal): pointer, springs, and timers.

**B) UI/UX Description**
An ink `card` block (`radius-card`) that is always the opposite tone of the page, padding `space-5` (mobile) / `space-7` (tablet and up). Text is `on-card`; secondary text is `on-card-secondary`.

**Mobile (one column):** avatar (96px circle) at the top left with the StatusDot bubble overlapping its lower right; then the name as the page's `h1` in `.t-h1`; the role "Full-Stack Developer" in `.t-h3`; TypewriterText; the description in `.t-body` (max 56ch); ProfileMeta as a vertical list; then SocialIconBar (on-card) and below it the ResumeButton at full width (52px).

**Tablet and desktop (two columns, GitHub-profile layout):** a 200px left column and a flexible right column with `space-7` between. Left: avatar (160px circle), StatusDot bubble, then ProfileMeta under it (`space-5`). Right: name, role, TypewriterText, description, then one row with SocialIconBar and ResumeButton (auto width, `on-card`-inverse fill: white button on the dark card, dark on the light card).

ProfileMeta lists up to three facts, each an icon (custom 18px glyph) plus text in `.t-body-sm`: Location (pin), Email (envelope, a `mailto:` link), Pronouns (person). Icons are named for screen readers ("Location", "Email", "Pronouns"). ResumeButton: pill, 52px, custom 18px download glyph, label "Download resume"; hover inverts fill and bounces the glyph down 3px (`spring-pop`); press scales 0.97. Phase 1 links to the uploaded PDF as a download; Phase 2 points it at `/resume`.

Animation: the card rises 32px and scales 0.96 to 1 (`spring-soft`, `slow`); the avatar opens with a circular clip reveal (`slow`); the bubble pops in with `spring-pop`; name and role rise from masked lines, 60ms stagger; meta items slide in 12px from the left with 30ms stagger; icons pop in; TypewriterText starts 400ms after the avatar lands. On pointer devices the card tilts up to 3.5 degrees on X and Y toward the pointer (`spring-soft`, perspective 1200px) and settles on leave; no tilt on touch or under reduced motion. In dark mode the card turns near-white with dark text through the `card` tokens.

**C) Sub-components / Elements**

| Element | Role | Design tokens used |
|---|---|---|
| CardTilt | Pointer-driven tilt wrapper | `spring-soft`, 3.5 degrees |
| AvatarImage | Circular photo with reveal | `radius-pill`, `slow` |
| AvatarInitials | Fallback with initials | `primary`, `on-primary`, `.t-h1` |
| ProfileName | The `h1` | `.t-h1`, `on-card` |
| ProfileRole | Role line | `.t-h3`, `on-card` |
| ProfileDescription | Short bio | `.t-body`, `on-card-secondary` |
| ProfileMeta | Location, email, pronouns list | `.t-body-sm`, `on-card-secondary`, `space-3` |
| ProfileMetaItem | One icon plus text row | 18px glyph, `space-2` |
| ResumeButton | Download pill | `on-card` fill, `card` text, 52px, `radius-pill` |

### 17. TypewriterText

**A) Identity**
- **Name:** TypewriterText
- **Purpose:** Types and deletes a list of phrases one character at a time.
- **Used on:** Home (inside ProfileCard)
- **Variants/states:** typing, holding, deleting, single-phrase (types once and stays), reduced-motion (first phrase static), tab hidden (paused)
- **Render type:** Client: timers, visibility events, and per-character animation.

**B) UI/UX Description**
Phrases come from the admin (default list: "BUILDING WEB PLATFORMS", "REST APIS", "CLOUD SERVICES", "MEDIA APPS"; up to six, 30 characters each), set uppercase in `.t-typed` with `on-card-secondary`. **Character-by-character wrapping:** the active phrase is split into one `<span>` per character (spaces as non-breaking spans), each marked `aria-hidden`. Each span mounts with opacity 0 to 1 and a 0.4em upward settle over `fast` with `out-expo`, so every letter visibly lands; deleting removes spans from the end. Timings: 55ms per character typed, 28ms per character deleted, 1600ms hold, 350ms pause before the next phrase. A 2px by 1.1em caret in `on-card` follows the last span: solid while typing or deleting, blinking (1s steps) while holding.

Accessibility: a visually hidden element states all phrases once ("Building web platforms, REST APIs, cloud services, media apps.") while the animated layer stays `aria-hidden`. Under reduced motion it shows the first phrase fully with no cycling. The line reserves its height (two lines on mobile, one from tablet) so nothing shifts when a phrase wraps. Typing pauses when the tab is hidden. Font size 13px on mobile, 14px from tablet.

**C) Sub-components / Elements**

| Element | Role | Design tokens used |
|---|---|---|
| CharSpan | One character in its own span | `fast`, `out-expo` |
| Caret | Blinking cursor bar | `on-card`, 2px |
| PhraseCycler | Timing and phrase order | 55/28/1600/350ms |
| SrPhraseList | Hidden full phrase list | n/a (visually hidden) |

### 18. SkillMarquee

**A) Identity**
- **Name:** SkillMarquee
- **Purpose:** Two looping rows of skill names in opposite directions.
- **Used on:** Home (Skills)
- **Variants/states:** running, paused (hover, focus, or toggle), reduced-motion (static wrapped list), few skills (repeated to fill), empty (not rendered)
- **Render type:** Client: pause state and pointer/focus listeners.

**B) UI/UX Description**
A full-bleed band (the only element wider than the 760px column, clipped to the viewport so the page never scrolls sideways). Two rows: row one moves left at 40px per second in `text-primary`; row two moves right at 32px per second in `text-secondary`. Names are set in `.t-h2` with `space-6` between them and no separators or icons. The band edges fade through a 48px mask. Hover or keyboard focus on the band decelerates it to a stop over 400ms and resumes on leave. A 44px toggle button below the band ("Pause skills" / "Play skills", custom pause/play glyph, `aria-pressed`) satisfies the pause requirement. Screen readers get a real list of the skills; the moving copies are `aria-hidden`. Reduced motion: no movement, the names wrap in the column in `.t-h3`. Mobile uses `.t-h2` at its 24px minimum; desktop up to 32px. Load-in: rows slide in from opposite sides over `slow`.

**C) Sub-components / Elements**

| Element | Role | Design tokens used |
|---|---|---|
| MarqueeRow | One moving row | `.t-h2`, `space-6` |
| MarqueeToggle | Pause/play control | 44px, `.t-button`, `surface` |
| SrSkillList | Hidden real list | n/a (visually hidden) |

### 19. ContactLinkList

**A) Identity**
- **Name:** ContactLinkList
- **Purpose:** The Contact page's social links as large tiles, with email copy.
- **Used on:** Contact
- **Variants/states:** default, hover/focus, pressed, email copied, empty (email only)
- **Render type:** Client: clipboard, copied state, hover fill.

**B) UI/UX Description**
A vertical stack of `surface` tiles (`radius-card`, min 80px tall, `space-3` apart). Left: a 48px `background` rounded-square holding a custom 24px glyph (envelope, GitHub, LinkedIn, X); beside it the label in `.t-h3` and the admin-entered display handle in `.t-body-sm` `text-secondary` (truncating). Right: an external-link glyph (opens a new tab), or for Email a separate "Copy" pill (44px, `background` fill). Hover or focus: the tile fills `primary` rising from the bottom (`clip-path`, `base`, `in-out`), text flips to `on-primary`, and the glyph square inverts. Clicking Copy copies the address; the label becomes "Copied" with a check for 2 seconds (inline, no toast). The Email tile itself opens `mailto:`. Mobile: tiles 72px; handle truncates; Copy keeps its 44px target. Tablet and desktop: 80px tiles. Load-in: tiles rise 24px with 60ms stagger. If every other link is hidden in admin, only Email shows.

**C) Sub-components / Elements**

| Element | Role | Design tokens used |
|---|---|---|
| ContactTile | One link block | `surface`, `radius-card`, 80px |
| ContactGlyph | Platform glyph in a square | `background`, `radius-field`, 48px |
| ContactLabel | Platform name | `.t-h3` |
| ContactValue | Display handle | `.t-body-sm`, `text-secondary` |
| CopyButton | Copies the email | `background`, `radius-pill`, 44px |
| FillRise | Hover fill from bottom | `primary`, `on-primary`, `base` |

### 20. ImageUploader

**A) Identity**
- **Name:** ImageUploader
- **Purpose:** Upload, replace, and describe one image via Cloudinary.
- **Used on:** Admin dashboard (Profile photo, About photo, Projects)
- **Variants/states:** `avatar` (circular preview), `media` (16:10 preview); empty, drag-over, uploading, uploaded, error (type or size), disabled
- **Render type:** Client: file input, drag events, direct signed upload.

**B) UI/UX Description**
A drop area (`radius-tile`, 1.5px solid `border-field`; `avatar` is a 160px circle, `media` is 16:10 up to 480px). Empty copy: "Drop an image or browse" and "JPG, PNG or WebP, up to 5 MB". Enter or Space opens the picker; paste works. Drag-over scales to 1.02 and sets the outline to 2px `text-primary`. Uploading shows the local preview under a 3px `primary` bar and "Uploading... 62%". Uploaded shows the image (clip reveal, `base`) with "Replace" and "Remove" text buttons; Remove triggers an Undo toast. A required "Alt text" field below: "Describe the image for screen readers". Errors in `danger` with a cross glyph: "Use a JPG, PNG or WebP file." and "That file is over 5 MB. Try a smaller one." Mobile: full width; tap opens the picker.

**C) Sub-components / Elements**

| Element | Role | Design tokens used |
|---|---|---|
| DropZone | Drag/click target | `border-field`, `radius-tile` |
| PreviewFrame | Chosen image | `radius-media`, `radius-pill` (avatar) |
| UploadProgress | Bar and percent | `primary`, `.t-caption` |
| AltTextField | Required description | md control 52px, `border-field` |
| ImageActions | Replace / Remove | `.t-button` |

### 21. EntityEditor

**A) Identity**
- **Name:** EntityEditor
- **Purpose:** One list-and-form pattern for Projects, Skills, Social links, and Timeline; form-only mode for Profile and About.
- **Used on:** Admin dashboard (all tabs)
- **Variants/states:** list, empty, sheet open, saving, validation-error, delete confirm, deleted (undo), unsaved-changes guard
- **Render type:** Client: forms, sheet, dialogs, optimistic updates (shadcn Sheet, Dialog, Input, Select, Switch, Accordion, restyled: radii by role, no shadows, `focus-ring`).

**B) UI/UX Description**
**List mode:** a header row with the tab title in `.t-h3` and an "Add project" (or skill, link, timeline item) primary pill; items below as `surface` rows (`radius-tile`, min 64px) with title, subtitle in `.t-body-sm` `text-secondary`, and an "Edit" button. "Edit" opens a 480px side sheet on desktop and a full-screen sheet on mobile and tablet. Project form: Title, Slug (`.t-code`, auto-filled, helper "Slug is the web address: userscope becomes /projects/userscope"), Tagline, Summary, Category (Full-Stack, Frontend, Backend, Cloud), Live URL, GitHub URL, Stack tags, up to three ImageUploaders, Featured switch. Link form: Platform, URL, Display handle, Visible switch. Timeline form: Period (helper "For example: 2023 to 2026"), Title, Detail. Controls are 52px with 1.5px `border-field`; errors sit under the field in `danger` with a cross glyph ("That slug is taken. Try userscope-2.", "Enter a full link starting with https://").

**Form-only mode (Profile, About):** fields grouped in a `FieldAccordion` (one group open at a time) so the long Profile form is never shown at once. Profile groups: Identity (photo, name, role, description), Details (location, pronouns), Typing phrases (`PhraseListField`: up to six rows, helper "Shown one after another under your name. Up to 6 phrases, 30 characters each.", "Add phrase", counter "3 of 6"), Availability (switch plus text), Resume (ResumeUploader). Skills use an inline quick-add field ("Skill name" plus "Add skill") instead of a sheet.

Sheet footer: "Save changes" (primary; "Saving..." then a check), "Cancel", and a `danger` text button "Delete project". Delete dialog: "Delete UserScope?" / "This removes its page and images. You'll have 10 seconds to undo." / "Delete project" / "Keep it". Closing with edits asks "Discard changes?" / "Discard" / "Keep editing". Animation: sheet enters with `spring-soft`, rows stagger 60ms, a deleted row collapses in `fast`, accordion groups open with a height spring. Mobile: stacked full-width buttons.

**C) Sub-components / Elements**

| Element | Role | Design tokens used |
|---|---|---|
| ItemList | Rows for one entity | `space-3` |
| ItemRow | One editable item | `surface`, `radius-tile`, 64px |
| AddButton | Starts a new item | `primary`, `on-primary`, `radius-pill` |
| EditSheet | Side or full-screen form panel | `background`, `spring-soft` |
| FieldGroup | Label, control, error | `.t-h4`, `.t-body-sm`, `danger` |
| FieldAccordion | Collapsible form groups | `surface`, `radius-tile`, `.t-h4` |
| PhraseListField | Edit the typing phrases | md control 52px, `.t-typed` preview |
| QuickAddField | Inline add for skills | md control 52px |
| DeleteDialog | Destructive confirmation | `surface`, `radius-card`, `danger` |
| UnsavedGuard | Discard-changes prompt | `warning`, `.t-body-sm` |

### 22. LoginForm

**A) Identity**
- **Name:** LoginForm
- **Purpose:** Sign in the owner with GitHub or email and password.
- **Used on:** Login
- **Variants/states:** default, loading, error (invalid credentials), GitHub redirecting
- **Render type:** Client: controlled inputs, submit state, redirect.

**B) UI/UX Description**
Inside AuthCard: title "Admin sign in" (`.t-h2`) and "This area is for the site owner." (`.t-body-sm`). First action: "Continue with GitHub" (primary pill, 52px, GitHub glyph). Then the word "or" as plain text with `space-4` around it. Fields "Email" and "Password" (labels above, 52px controls, `border-field`), with a "Show"/"Hide" toggle; `autocomplete` is `email` and `current-password`. Submit "Sign in" (`background` fill pill, 52px). Guidance: "Forgot your password? Sign in with GitHub instead." No sign-up link. Error: "Email or password is incorrect." in `danger` with a cross glyph, and the card shakes. Loading: "Signing in..." plus the card's progress line; GitHub: "Redirecting to GitHub...". A GitHub account that is not the owner goes to Access denied. Enter submits; focus lands on the first field. Fields rise with 60ms stagger on load.

**C) Sub-components / Elements**

| Element | Role | Design tokens used |
|---|---|---|
| GitHubButton | OAuth start | `primary`, `on-primary`, `radius-pill`, 52px |
| EmailField | Email input | `border-field`, `radius-field`, 52px |
| PasswordField | Password with Show/Hide | `border-field`, `radius-field`, `.t-button` |
| SubmitButton | Sign in | `background`, `radius-pill`, 52px |
| FormError | Inline error | `danger`, `.t-body-sm` |

### 23. ResumeUploader (moved from Phase 2 to Phase 1)

**A) Identity**
- **Name:** ResumeUploader
- **Purpose:** Upload or replace the resume PDF behind the hero's "Download resume" button.
- **Used on:** Admin dashboard (Profile tab, Resume group)
- **Variants/states:** empty, drag-over, uploading, uploaded, error (type or size)
- **Render type:** Client: file input, signed Cloudinary upload, progress.

**B) UI/UX Description**
A compact 120px `radius-tile` drop row with a 1.5px `border-field` outline. Empty copy: "Upload your resume" and "PDF, up to 5 MB." Uploaded: file name and size in `.t-body-sm`, plus "Preview", "Replace", and "Remove" text buttons; inline guidance: "This file powers the Download resume button on your home page." Remove shows an Undo toast, and with no resume the hero button disappears. Errors with a cross glyph: "Use a PDF file." and "That file is over 5 MB. Try a smaller one." Drag-over scales to 1.02. Mobile: stacked buttons; tablet and desktop: inline.

**C) Sub-components / Elements**

| Element | Role | Design tokens used |
|---|---|---|
| ResumeDrop | Drag/click target | `border-field`, `radius-tile` |
| FileSummary | Name and size | `.t-body-sm`, `text-secondary` |
| ResumeActions | Preview / Replace / Remove | `.t-button` |
| ResumeProgress | Upload bar | `primary`, `.t-caption` |

---

## Batch 2 — Phase 2 — Sticky / defensible (5 components)

DraftBadge is the registry component first introduced in this phase; the other four are single-page (new — not in Prompt 2 registry).

### Variant additions to earlier components

| Component | Addition in this phase |
|---|---|
| StatusDot | Proof states on `inline`: "Live · checked 2d ago" (pulsing), "Offline" (static), "Checking..." |
| ProjectRow | StatusDot (inline) after the tagline; hidden when the project has no live URL; drafts never appear publicly |
| ProjectDetailView | StatusDot beside "Live demo"; draft banner slot filled by DraftBadge in the admin preview |
| ResumeButton | `href` switches to the stable `/resume` URL (the file can be replaced without changing links) |
| AdminShell | Preview header uses BackLink "Back to editor" instead of the tab track |

### 24. DraftBadge

**A) Identity**
- **Name:** DraftBadge
- **Purpose:** Marks content visitors cannot see yet.
- **Used on:** Admin dashboard, Admin preview
- **Variants/states:** badge (in rows), banner (top of admin preview)
- **Render type:** Server: static; the banner's Publish button is a Client leaf.

**B) UI/UX Description**
**Badge:** a 28px `radius-pill` with a 1.5px `border-field` outline, a hollow 6px circle and "Draft" in `.t-caption` `text-primary`. Pops in with `spring-pop`; fades out in `fast` when published. **Banner:** a full-width `surface` tile (`radius-tile`) above ProjectDetailView reading "Draft: only you can see this page." with a primary "Publish" pill (44px). Slides down 16px and fades in (`base`, `out-expo`). Mobile: text above a full-width button; tablet and desktop: one row.

**C) Sub-components / Elements**

| Element | Role | Design tokens used |
|---|---|---|
| DraftMark | Hollow circle | `border-field`, 6px |
| DraftLabel | The word "Draft" | `.t-caption` |
| DraftBanner | Preview strip with action | `surface`, `radius-tile`, `space-4` |

### 25. PublishToggle

**A) Identity**
- **Name:** PublishToggle
- **Purpose:** Switch an item between Draft and Published.
- **Used on:** Admin dashboard (Projects, Skills, Social links rows)
- **Variants/states:** published, draft, saving, error, disabled
- **Render type:** Client: optimistic state plus server action.

**B) UI/UX Description**
A switch (`role="switch"`, 44px tall target) with a 52x30px track in `radius-pill`: on is `primary` with an `on-primary` thumb; off is `background` with a `border-field` outline and a `text-primary` thumb. The thumb moves with `spring-pop`. Label "Published" or "Draft" in `.t-body-sm`. Updates instantly, then confirms with "Saved."; on failure springs back with "Couldn't update. Try again." Moving to Draft shows "Moved to drafts." with "Undo" (10s). Space or Enter toggles. On mobile the label sits under the switch in narrow rows.

**C) Sub-components / Elements**

| Element | Role | Design tokens used |
|---|---|---|
| ToggleTrack | Switch body | `primary`, `background`, `border-field` |
| ToggleThumb | Moving knob | `on-primary`, `text-primary`, `spring-pop` |
| ToggleLabel | State word | `.t-body-sm` |

### 26. ReorderableList

**A) Identity**
- **Name:** ReorderableList
- **Purpose:** Drag-to-reorder version of ItemList.
- **Used on:** Admin dashboard (Projects, Skills, Social links)
- **Variants/states:** idle, dragging, keyboard-lifted, saving, save-error
- **Render type:** Client: pointer and keyboard drag, optimistic order.

**B) UI/UX Description**
Each ItemRow gains a 44x44px drag handle at the left (a six-dot grip glyph in `text-secondary`, `text-primary` on hover or focus). Pointer: pressing the handle lifts the row (scale 1.02, `spring-ui`) while the others part with `spring-soft`; dropping saves. Keyboard: Space lifts, Up/Down move, Space drops, Esc cancels; a live region says "Moved UserScope to position 2 of 5." Touch uses the handle only (`touch-action: none` on it) so scrolling still works. Failure restores the old order with "Couldn't save the new order. Try again." Rows also show PublishToggle and DraftBadge. Mobile: toggle moves under the title.

**C) Sub-components / Elements**

| Element | Role | Design tokens used |
|---|---|---|
| DragHandle | Grip button | `text-secondary`, 44px target |
| ReorderableRow | ItemRow plus drag | `surface`, `radius-tile`, `spring-ui` |
| OrderAnnouncer | Live region | n/a (visually hidden) |

### 27. LinkProofControl

**A) Identity**
- **Name:** LinkProofControl
- **Purpose:** Show a project's live-link status and re-check on demand.
- **Used on:** Admin dashboard (Projects rows and sheet)
- **Variants/states:** live, offline, checking, never-checked, error
- **Render type:** Client: re-check action and transitions.

**B) UI/UX Description**
A StatusDot (inline) with its label ("Live · checked 2d ago", "Offline", "Checking...", "Not checked yet") and a "Re-check now" text button (44px). While checking, the dot pulses in `text-secondary` and the button reads "Checking..." (disabled). The result crossfades in `fast` and a toast confirms: "Link is live." or "Link is offline. It stays on your site; check the host." A cold-starting host gets one automatic retry before it counts as offline. Mobile: label above button; tablet and desktop: one line.

**C) Sub-components / Elements**

| Element | Role | Design tokens used |
|---|---|---|
| ProofStatus | StatusDot with relative time | `success`, `danger`, `.t-caption` |
| RecheckButton | Triggers a new probe | `.t-button`, 44px |

### 28. OgImage

**A) Identity**
- **Name:** OgImage
- **Purpose:** The 1200x630 social card shown when a project link is shared.
- **Used on:** Project OG image (`/projects/[slug]/opengraph-image`)
- **Variants/states:** project card, fallback (generic RS card), long title
- **Render type:** Server: generated by `ImageResponse`; static output, so the animation mandate does not apply to this asset.

**B) UI/UX Description**
Mode-independent: `#F2F3F5` ground with a centered ink card (`#0B0C0E`, 48px radius, 1040x470) echoing the identity card. Inside, 56px padding: the category as a `#F4F5F7`-on-`#2A2D33` pill in Geist 600 26px at the top left; the project title in Bricolage Grotesque 800 at 84px, `#F4F5F7`, up to three lines with an ellipsis, vertically centered; the RS badge (white square, ink letters, 64px) at the bottom left and "rahulsinghadiya.dev" in Geist 500 26px `#A9AEB8` at the bottom right. Fallback (error or unknown slug): the RS badge at 200px centered on the card. Fonts load as binary data.

**C) Sub-components / Elements**

| Element | Role | Design tokens used |
|---|---|---|
| OgCard | Ink card on ground | `card`, `radius` 48px |
| OgCategory | Category pill | Geist 600 26px |
| OgTitle | Project name | Bricolage 800 84px, `on-card` |
| OgBadge | RS badge | `on-card`, `card` |
| OgDomain | Site address | Geist 500 26px, `on-card-secondary` |

---

## Batch 3 — Phase 3 — Polish, scale, admin tooling (2 components)

No registry component is first introduced in this phase. The two below are new — not in Prompt 2 registry.

### Variant additions to earlier components

| Component | Addition in this phase |
|---|---|
| TypewriterText | Reduced-motion and hidden-tab behaviour audited: static first phrase, no cycling, hidden full list for screen readers |
| SkillMarquee | Reduced-motion static list audited; pause toggle verified with keyboard and screen readers |
| ProfileCard | Tilt and avatar reveal disabled under reduced motion; Person JSON-LD fed from the same fields |
| LoginForm | `rate-limited` state: fields and Sign in disabled, "Too many attempts. Try again in 5:00." with a live countdown; GitHub stays available |
| EntityEditor | Save feedback: "Saved, live in seconds."; if revalidation fails, "Saved, but the live site hasn't updated yet." with "Retry update" |
| AdminShell | Hosts OfflineBanner under the header |
| ErrorState | `maintenance` variant in use |
| Toaster | New messages: "Export ready.", "Back online.", "Signed out." |

### 29. OfflineBanner

**A) Identity**
- **Name:** OfflineBanner
- **Purpose:** Tell the owner they are offline and that edits are safe.
- **Used on:** Admin dashboard, Admin settings
- **Variants/states:** offline, reconnected, retrying
- **Render type:** Client: `online`/`offline` events.

**B) UI/UX Description**
A sticky `surface` tile (`radius-tile`, `space-4` padding) under the AdminShell header. Left: a custom 16px mark (a circle crossed by one stroke); then "You're offline. Your changes are kept here and will save when you reconnect." in `.t-body-sm`. Right: a "Retry now" text button (44px). While offline, Save and Export buttons show a disabled "Offline" label and edits persist in `sessionStorage`. On reconnect: "Back online. Saving your changes..." for 3 seconds, then the tile slides up and away, with a "Back online." toast. Enters sliding down 16px (`base`, `out-expo`), exits up (`fast`). Mobile: message above button. Status is carried by words and the mark.

**C) Sub-components / Elements**

| Element | Role | Design tokens used |
|---|---|---|
| OfflineMark | Crossed-circle glyph | `text-primary`, 1.75px |
| OfflineMessage | State text | `.t-body-sm` |
| RetryButton | Manual check | `.t-button`, 44px |

### 30. ExportPanel

**A) Identity**
- **Name:** ExportPanel
- **Purpose:** Export all site content as JSON and manage the session.
- **Used on:** Admin settings
- **Variants/states:** default, preparing, success, empty-content, error, offline (disabled)
- **Render type:** Client: download trigger, progress, sign-out.

**B) UI/UX Description**
Two stacked `surface` tiles (`radius-card`, `space-6` padding, `space-6` apart). **Export:** "Export your content" in `.t-h3`; "Download everything on the site as one JSON file: profile, about, projects, skills, and links. Images stay on Cloudinary and are listed by link." in `.t-body-sm`; primary pill "Export JSON" (52px). Preparing: "Preparing..." with a looping 3px line on the tile's top edge; success downloads `rs-content-YYYY-MM-DD.json`, shows a check for 2s and the toast "Export ready.", with "Last export: just now" in `.t-caption`. Empty content: "Export ready. There was no content yet, so the file is empty." Error: "Couldn't create the export. Try again." Offline: disabled "Offline". **Session:** "Session" in `.t-h3`, "Signed in as {email}.", and a `background` pill "Sign out" (toast "Signed out." before the redirect). Max width 560px; mobile buttons full width. Tiles rise 24px with 60ms stagger on load.

**C) Sub-components / Elements**

| Element | Role | Design tokens used |
|---|---|---|
| ExportBlock | Copy, button, status | `surface`, `radius-card`, `.t-h3` |
| ExportButton | Starts download | `primary`, `on-primary`, `radius-pill`, 52px |
| ExportStatus | Last export / error | `.t-caption`, `text-secondary`, `danger` |
| SessionBlock | Email and sign out | `surface`, `radius-card`, `.t-body-sm` |
