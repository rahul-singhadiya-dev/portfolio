# 04 — Page Design & Assembly: RS (Rahul Singhadiya's Portfolio) — Redesign

This file replaces the earlier page designs and uses the redesigned library in `03-components.md` (tokens, type classes, motion tokens, and breakpoints are referenced by name, not redefined). Page content that lives in the admin (project names, taglines, skills, timeline items, location, pronouns, handles) loads from the database; every fixed label, heading, and state message below is final copy. All public pages use the SiteHeader (top bar, plus the bottom dock on mobile), ScrollProgress, PageTransition, and SiteFooter, and end with `space-11` of bottom padding on mobile so the dock never covers content.

## Batch 1 — Phase 1 — MVP (10 pages)

---

## Page 1 — Home (`/`, group `(site)`)

Signature page. Primary device: mobile (recruiters open the link from LinkedIn or a resume PDF on a phone), scaled up to tablet and desktop.

### Section 1a — Hero (signature section)

**A) UI/UX Description**
- **Layout:** The GitHub-style profile section. The ProfileCard fills the column directly under the header (`space-6` gap). Mobile: avatar and status bubble, then name (`h1`), role, typing subtitle, description, location/email/pronouns list, social icons, and a full-width "Download resume" button, all in one column. Tablet and desktop: two columns inside the card, with the avatar, status bubble, and facts list on the left (200px) and name, role, typing subtitle, description, then one row of social icons and the resume button on the right.
- **Visual treatment:** One ink card (opposite tone to the page) is the only dark mass on the screen; everything else is white tiles on cool ground. The status bubble is the only coloured mark (a green dot).
- **Responsive:** Mobile: card padding `space-5`, avatar 96px, name 36px, typing line reserves two lines. Tablet: two-column card, avatar 160px, name scales toward 48px. Desktop: name up to 60px; description limited to 56ch; the card never exceeds 760px.
- **Animation:** The card rises and scales in on `spring-soft`; the avatar opens with a circular reveal; the bubble pops in; the name and role rise from masked lines; facts slide in from the left; icons pop in; then the subtitle starts typing character by character, cycling "BUILDING WEB PLATFORMS", "REST APIS", "CLOUD SERVICES", "MEDIA APPS" with a blinking caret. On pointer devices the card tilts toward the cursor. The resume button's download glyph bounces on hover.
- **Copy:** `h1` "Rahul Singhadiya". Role "Full-Stack Developer". Typing phrases as above (editable). Description (editable, launch copy): "Fresh BCA graduate who builds full-stack web apps: clean APIs, fast pages, and cloud deployments I can show you." Status "Open to work". Facts (location, email, pronouns) come from the admin; icons are labelled "Location", "Email", "Pronouns" for screen readers. Button "Download resume" (hidden until a resume is uploaded).
- **Transition:** First section; it opens onto the project list across `space-10`, with the first tile's top edge peeking into view as the scroll cue.
- **Device:** mobile first.

**B) New Components Check**
- New — not in component library: `HeroSection`, the section wrapper that places ProfileCard on Home.

### Section 1b — Selected Projects

**A) UI/UX Description**
- **Layout:** `.t-h2` heading "Selected work", then three to five ProjectRows (featured projects, admin order) `space-4` apart, then a "All projects" pill left-aligned after `space-6`.
- **Visual treatment:** White repository-style tiles on the cool ground; no dividers, no numbering.
- **Responsive:** Mobile: each tile stacks thumbnail, text, and icon buttons. Tablet and desktop: thumbnail left (38%), text right, icon buttons at the bottom right.
- **Animation:** Tiles rise 24px with 60ms stagger as they enter the viewport; mobile thumbnails clip-reveal bottom-up; hover lifts a tile, zooms its thumbnail, and draws the title underline. "All projects" fills `primary` on hover.
- **Copy:** Heading "Selected work". Pill "All projects". No featured projects: the section is not rendered.
- **Transition:** Follows the Hero across `space-10`; hands over to Skills across `space-9`.
- **Device:** mobile first.

**B) New Components Check**
- New — not in component library: `SelectedProjectsSection`, wraps heading, rows, and link.
- New — not in component library: `SectionLink`, a `surface` pill link with an ink hover fill (TransitionLink inside).

### Section 1c — Skills

**A) UI/UX Description**
- **Layout:** `.t-h2` heading "Skills" inside the column, then the full-bleed SkillMarquee: two rows of skill names moving in opposite directions, and the pause toggle beneath it.
- **Visual treatment:** Names in `.t-h2` Bricolage; row one in `text-primary`, row two in `text-secondary`; edges fade through a mask. The band is the only element wider than the column.
- **Responsive:** Mobile: 24px names, band runs edge to edge. Tablet: 28px. Desktop: 32px. Under reduced motion it becomes a static wrapped list in the column.
- **Animation:** Rows slide in from opposite sides on entering the viewport, then loop; hover or focus eases the band to a stop; the toggle swaps its glyph.
- **Copy:** Heading "Skills". Toggle "Pause skills" / "Play skills". Skill names from the admin. Empty: the section is not rendered.
- **Transition:** Follows Selected work across `space-9`; ends into the SiteFooter across `space-10`.
- **Device:** mobile first.

**B) New Components Check**
- New — not in component library: `SkillsSection`, wraps heading and SkillMarquee.

**C) SEO Spec**
- Title: "Rahul Singhadiya | Full-Stack Developer"
- Meta description: "Portfolio of Rahul Singhadiya, a full-stack developer building web platforms, REST APIs, and cloud services. See his projects and download his resume."
- H1: "Rahul Singhadiya"
- Canonical: `/`
- Indexable: yes
- Structured data: `Person` (name, jobTitle, image, sameAs from social links)
- OG image: default RS card (ink identity card with the RS badge, same layout as the OgImage fallback)

**D) Routing Notes** — —

**E) Data Sections & Skeletons** — None: all three sections are cached content that refreshes when the admin saves.

---

## Page 2 — Projects (`/projects`, group `(site)`)

Single screen. Primary device: mobile, scaled up.

**A) UI/UX Description**
- **Layout:** `PageIntro` (the `h1` "Projects" in `.t-h1` and one `.t-body-lg` line), then every published project as a ProjectRow, `space-4` apart, then the footer. Intro to list gap `space-6`.
- **Visual treatment:** The same repository-style tiles as Home, the full set; no filters or tabs (the category tag sits inside each row).
- **Responsive:** Mobile: stacked tiles. Tablet and desktop: horizontal tiles, thumbnail left.
- **Animation:** Intro rises from masked lines; tiles stagger in at 60ms; hover lifts a tile and zooms its thumbnail; opening a row morphs its title into the detail page `h1`.
- **Copy:** `h1` "Projects". Line "What I've built so far. Each one has its own page." Empty (EmptyState public): "Nothing shipped here yet." / "New projects land as they're finished. Check back soon, or find Rahul on GitHub." / "Visit GitHub". Error: ErrorState `server-error` inside the site shell ("500", "Something broke on my side.", "Try again").
- **Primary CTA:** Open a project (any row).

**B) New Components Check**
- New — not in component library: `PageIntro`, the h1 plus optional intro line; reused by Projects, About, and Contact.
- New — not in component library: `ProjectsIndexSection`, wraps the intro and the list of ProjectRows.

**C) SEO Spec**
- Title: "Projects | Rahul Singhadiya"
- Meta description: "Web apps, APIs, and frontends built by Rahul Singhadiya, each with a short write-up of what it does and the stack behind it."
- H1: "Projects"
- Canonical: `/projects`
- Indexable: yes
- Structured data: `ItemList` of the published projects
- OG image: default RS card

**D) Routing Notes** — —

**E) Data Sections & Skeletons**
- Project list: skeleton is four RowSkeleton tiles at the same height as loaded rows, shown by `loading.tsx`. Empty: EmptyState public. Error: ErrorState `server-error` inside the shell with Try again.

---

## Page 3 — Project detail (`/projects/[slug]`, group `(site)`)

Primary device: mobile, scaled up. Built from ProjectDetailView.

### Section 3a — Header

**A) UI/UX Description**
- **Layout:** BackLink "All projects" at the top; below, the title as the page's `h1` in `.t-h1` with the category tag above it, the summary in `.t-body-lg`, then the "Live demo" and "GitHub" buttons (each only if the project has the URL).
- **Visual treatment:** Title and summary on the ground; "Live demo" is the single `primary` fill on the page.
- **Responsive:** Mobile: title 36px, buttons stacked full width at 52px. Tablet: buttons inline. Desktop: title up to 60px, summary capped at 56ch.
- **Animation:** The title arrives by morphing from the row you clicked, or rises from a masked line on a direct visit; summary and buttons follow with 60ms stagger; buttons invert on hover.
- **Copy:** "All projects", "Live demo", "GitHub". Everything else from the admin.
- **Transition:** Opens the page; hands over to Images across `space-9`.
- **Device:** mobile first.

**B) New Components Check** — None: ProjectDetailView covers it.

### Section 3b — Images

**A) UI/UX Description**
- **Layout:** One to three images stacked `space-6` apart at full column width; images two and three sit side by side from tablet up.
- **Visual treatment:** Screenshots with `radius-media` on the ground; no frames.
- **Responsive:** Mobile: single column. Tablet and desktop: lead image full width, two-up below.
- **Animation:** Each image clip-reveals bottom-up with a scale of 1.08 to 1 as it enters the viewport.
- **Copy:** Alt text from the admin ("Screenshot of ..."). Missing image: ink placeholder with the project's initials.
- **Transition:** Follows Header across `space-8`; leads into Stack across `space-8`.
- **Device:** mobile first.

**B) New Components Check** — None.

### Section 3c — Stack

**A) UI/UX Description**
- **Layout:** `.t-h3` "Built with", then StackTag pills wrapping with `space-2` gaps, then the footer after `space-10`.
- **Visual treatment:** White pills, non-interactive; the quietest section.
- **Responsive:** Tags wrap within the column at every breakpoint.
- **Animation:** Tags pop in with 30ms stagger on entering the viewport.
- **Copy:** "Built with" plus technology names from the admin.
- **Transition:** Last content section; ends into the footer.
- **Device:** mobile first.

**B) New Components Check** — None.

**C) SEO Spec**
- Title: "{Project title} | Project by Rahul Singhadiya"
- Meta description: first 150 characters of the project summary, written in the admin
- H1: "{Project title}"
- Canonical: `/projects/{slug}`
- Indexable: yes (published projects only)
- Structured data: `CreativeWork` (name, description, author Person, url)
- OG image: the project's first image until the generated card ships in Phase 2

**D) Routing Notes** — Dynamic segment `[slug]`: reads `slug`; an unknown or unpublished slug calls `notFound()` and shows the 404 page.

**E) Data Sections & Skeletons**
- Header, Images, Stack (read from route params): `loading.tsx` shows a skeleton with a two-line title bar at `.t-h1` height, a tag bar, three summary bars, two 52px button blocks, one 16:10 image block, and a row of 36px tag blocks, matching loaded dimensions. Empty: no images shows the placeholder. Error: ErrorState `server-error` inside the shell.

---

## Page 4 — About (`/about`, group `(site)`)

Primary device: mobile, scaled up.

### Section 4a — Bio

**A) UI/UX Description**
- **Layout:** `PageIntro` with the `h1` "About Rahul Singhadiya". Below, one white tile (`radius-card`, padding `space-5`) holding the portrait and two bio paragraphs in `.t-body-lg` (max 56ch), like a profile README.
- **Visual treatment:** Portrait with `radius-media`, 4:5; text on the tile; no caption.
- **Responsive:** Mobile: portrait on top at full width, bio below. Tablet and desktop: portrait 220px on the left, bio on the right, top-aligned.
- **Animation:** Tile rises; portrait clip-reveals bottom-up; paragraphs rise from masked lines with 60ms stagger.
- **Copy:** `h1` "About Rahul Singhadiya". Bio (editable, launch copy): "I'm Rahul Singhadiya, a full-stack developer. I recently finished my Bachelor of Computer Applications (BCA), and I build web apps from the database to the interface." / "I like clear code, small features that work, and shipping projects people can open and use." No photo: text fills the tile.
- **Transition:** Opens the page; hands over to Timeline across `space-9`.
- **Device:** mobile first.

**B) New Components Check**
- New — not in component library: `AboutBioSection` (the tile), `AboutPhoto` (portrait with reveal).

### Section 4b — Timeline

**A) UI/UX Description**
- **Layout:** `.t-h2` "Timeline", then TimelineItems as white tiles (`radius-tile`) `space-3` apart: a period tag, title in `.t-h3`, detail in `.t-body-sm`. Then a closing ink block (the ContactPrompt).
- **Visual treatment:** The closing ink block echoes the home identity card, so the page ends on the same anchor.
- **Responsive:** Mobile: period tag above title in one column. Tablet and desktop: period tag in a 160px left column inside the tile, title and detail to its right. The ink block stacks text over its button on mobile and sits in one row from tablet.
- **Animation:** Tiles rise 24px with 60ms stagger; the ink block rises and its button inverts on hover.
- **Copy:** Heading "Timeline". Closing block: "Have a role or project in mind?" with the button "Contact me". Empty: Timeline heading and list are not rendered; the closing block still shows.
- **Transition:** Follows Bio across `space-9`; ends into the footer across `space-10`.
- **Device:** mobile first.

**B) New Components Check**
- New — not in component library: `AboutTimelineSection`, `TimelineList`, `TimelineItem`.
- New — not in component library: `ContactPrompt`, an ink block with a line and a pill linking to Contact.

**C) SEO Spec**
- Title: "About Rahul Singhadiya | Full-Stack Developer"
- Meta description: "Rahul Singhadiya is a full-stack developer and recent BCA graduate. Read his background, education, and what he likes to build."
- H1: "About Rahul Singhadiya"
- Canonical: `/about`
- Indexable: yes
- Structured data: `ProfilePage` with a `Person` main entity
- OG image: default RS card

**D) Routing Notes** — —

**E) Data Sections & Skeletons** — None: Bio and Timeline are cached content that refreshes when the admin saves.

---

## Page 5 — Contact (`/contact`, group `(site)`)

Single screen. Primary device: mobile, scaled up.

**A) UI/UX Description**
- **Layout:** `PageIntro` with the `h1` "Contact" and one line, then ContactLinkList (Email, GitHub, LinkedIn, X) as large white tiles, then the footer.
- **Visual treatment:** The tiles are the whole page; on hover each fills ink from the bottom.
- **Responsive:** Mobile: 72px tiles, handle truncating, Copy pill keeps a 44px target. Tablet and desktop: 80px tiles.
- **Animation:** Intro rises; tiles stagger in at 60ms; hover fill rises; Copy changes to "Copied" with a check for 2 seconds.
- **Copy:** `h1` "Contact". Line "Email is the quickest way to reach me. You can also find me on GitHub, LinkedIn, and X." Labels "Email", "GitHub", "LinkedIn", "X". Button "Copy" / "Copied". Empty (all other links hidden): only the Email tile shows. Error: ErrorState `server-error` inside the shell.
- **Primary CTA:** Copy email.

**B) New Components Check** — None beyond `PageIntro` (defined on Page 2).

**C) SEO Spec**
- Title: "Contact Rahul Singhadiya | Email, GitHub, LinkedIn"
- Meta description: "Email Rahul Singhadiya or find him on GitHub, LinkedIn, and X to talk about a project or a role."
- H1: "Contact"
- Canonical: `/contact`
- Indexable: yes
- Structured data: `ContactPage`
- OG image: default RS card

**D) Routing Notes** — —

**E) Data Sections & Skeletons** — None: links are cached content that refreshes when the admin saves.

---

## Page 6 — Admin login (`/admin/login`, group `(auth)`)

Single screen. Primary device: desktop (the owner signs in to edit), fully usable on mobile.

**A) UI/UX Description**
- **Layout:** Plain ground, no header or footer; AuthCard centered vertically with the RS badge, then LoginForm: title, note, "Continue with GitHub", "or", Email and Password fields, "Sign in", guidance line.
- **Visual treatment:** One white tile on the cool ground; the single `primary` fill is the GitHub button.
- **Responsive:** Mobile: the tile fills the width inside 24px gutters. Tablet and desktop: 440px, vertically centered.
- **Animation:** Tile rises 32px on `spring-soft`; fields stagger in at 60ms; wrong credentials shake the tile; submitting runs the progress line.
- **Copy:** `h1` "Admin sign in". Note "This area is for the site owner." When redirected from the admin: "Please sign in to continue." Buttons "Continue with GitHub", "Sign in". Separator "or". Labels "Email", "Password" (toggle "Show"/"Hide"). Guidance "Forgot your password? Sign in with GitHub instead." Error "Email or password is incorrect." States: "Signing in...", "Redirecting to GitHub...". A signed-in owner goes straight to `/admin`; a signed-in non-owner goes to Access denied.
- **Primary CTA:** Sign in.

**B) New Components Check** — None.

**C) SEO Spec**
- Title: "Admin sign in | RS"
- Meta description: "Sign in to edit the RS portfolio site."
- H1: "Admin sign in"
- Canonical: `/admin/login`
- Indexable: no (`noindex, nofollow`)
- Structured data: none
- OG image: none

**D) Routing Notes** — —

**E) Data Sections & Skeletons** — None.

---

## Page 7 — Admin dashboard (`/admin`, group `(admin)`)

Primary device: desktop (editing sessions), adapted for mobile. AdminShell wraps the page. Progressive disclosure: only the active tab is on screen; forms open in a sheet; the long Profile form is split into collapsible groups. The `h1` "Edit your site" (`.t-h2`) sits above the tabs. Signature section: Profile (it controls the hero).

### Section 7a — Profile tab (signature section)

**A) UI/UX Description**
- **Layout:** A 560px column of `FieldAccordion` groups, one open at a time: Identity (opens first), Details, Typing phrases, Availability, Resume. Save row at the bottom.
- **Visual treatment:** White group tiles on the ground; 52px controls with `border-field` outlines; one `primary` "Save changes" button.
- **Responsive:** Mobile: full-width groups; "Save changes" pinned to the bottom of the viewport (above the safe area). Tablet and desktop: single column, Save inline after the last group.
- **Animation:** Groups open with a height spring; fields rise with 60ms stagger; saving turns the button into "Saving..." then a check; the unsaved note fades in over `fast`.
- **Copy:** Identity: "Photo" (helper "Shown on your home page card and in search results."), "Alt text", "Name", "Role", "Description" (helper "One or two sentences. Shown on your home page card."). Details: "Location", "Pronouns" (helper "For example: he/him"). Typing phrases: helper "Shown one after another under your name. Up to 6 phrases, 30 characters each.", "Add phrase", counter "3 of 6". Availability: switch "Show availability", field "Availability text". Resume: "This file powers the Download resume button on your home page." Validation: "Enter a name.", "Enter a role.", "Keep the description under 200 characters.", "Keep each phrase under 30 characters." Unsaved note "You have unsaved changes." Toasts "Saved." / "Couldn't save. Check your connection and try again."
- **Transition:** Default tab; switching tabs crossfades with a 12px rise.
- **Device:** desktop first.

**B) New Components Check**
- New — not in component library: `ProfileTab`, the section wrapper holding EntityEditor's form-only mode.
- New — not in component library: `PanelSkeleton` (placeholder fields or rows while a tab loads) and `PanelError` (inline failure panel with a retry button), reused by all five tabs.

### Section 7b — About tab

**A) UI/UX Description**
- **Layout:** Bio field, Photo (ImageUploader `media`, with alt text), save row; below, a "Timeline" group with an "Add timeline item" button and the items as rows; editing opens the sheet.
- **Visual treatment:** As Profile; timeline rows are white `radius-tile` rows.
- **Responsive:** Mobile: full width, full-screen sheet, Save pinned. Tablet and desktop: 560px column, 480px side sheet.
- **Animation:** As Profile; sheet on `spring-soft`; a deleted row collapses in `fast`.
- **Copy:** "Bio" (helper "Two short paragraphs work best. Separate them with a blank line."), "Photo", "Alt text", "Timeline", "Add timeline item"; sheet fields "Period" (helper "For example: 2023 to 2026"), "Title", "Detail". Empty (EmptyState admin): "No timeline items yet." / "Add your education and milestones to show them on the About page." / "Add timeline item". Toast "Timeline item deleted." with "Undo".
- **Transition:** Reached through the tab track.
- **Device:** desktop first.

**B) New Components Check**
- New — not in component library: `AboutTab`.

### Section 7c — Projects tab

**A) UI/UX Description**
- **Layout:** `.t-h3` "Projects" with "Add project"; rows (title, tagline, "Edit"); the sheet carries the full form.
- **Visual treatment:** White rows; the sheet on the ground; delete is the only `danger` element and sits at the sheet's bottom.
- **Responsive:** Mobile and tablet: full-screen sheet sliding up, stacked footer buttons. Desktop: 480px side sheet with the list visible behind.
- **Animation:** Rows stagger in; sheet slides on `spring-soft`; "Save changes" shows "Saving..." then a check; a removed row collapses while the Undo toast counts down 10 seconds.
- **Copy:** "Projects", "Add project". Slug helper "Slug is the web address: userscope becomes /projects/userscope". Errors "That slug is taken. Try {slug}-2." and "Enter a full link starting with https://". Delete dialog: "Delete {Title}?" / "This removes its page and images. You'll have 10 seconds to undo." / "Delete project" / "Keep it". Unsaved: "Discard changes?" / "Discard" / "Keep editing". Empty: "No projects yet." / "Add your first project to show it on the site." / "Add project". Toasts "Saved.", "Project deleted." with "Undo".
- **Transition:** Reached through the tab track.
- **Device:** desktop first.

**B) New Components Check**
- New — not in component library: `ProjectsTab`.

### Section 7d — Skills tab

**A) UI/UX Description**
- **Layout:** An inline quick-add row (field and "Add skill" button) above rows (name, "Edit", "Delete"); no sheet.
- **Visual treatment:** Compact 64px white rows.
- **Responsive:** Mobile: field above button, full width. Tablet and desktop: one row, field 360px.
- **Animation:** A new skill drops in at the top of the list; deleting collapses the row; Enter submits.
- **Copy:** Field "Skill name", button "Add skill". Errors "Enter a skill name.", "That skill is already on the list." Toast "Skill deleted." with "Undo" (Undo is the safeguard; no dialog). Empty: "No skills yet." / "Add the tools you want visitors to see." / "Add skill".
- **Transition:** Reached through the tab track.
- **Device:** desktop first.

**B) New Components Check**
- New — not in component library: `SkillsTab`.

### Section 7e — Social links tab

**A) UI/UX Description**
- **Layout:** `.t-h3` "Social links" with "Add link"; rows show platform, display handle, and "Hidden" in `.t-caption` when not visible; the sheet has Platform (Email, GitHub, LinkedIn, X), URL, Display handle, Visible.
- **Visual treatment:** As Projects.
- **Responsive / Animation:** As Projects.
- **Copy:** "Social links", "Add link"; labels "Platform", "URL", "Display handle", "Visible". Email helper "Use your address; the site adds mailto: for you." Errors "Enter a full link starting with https://" and, for email, "Enter a valid email address." Delete dialog: "Delete this link?" / "It will disappear from the Contact page, the footer, and the home page." / "Delete link" / "Keep it". Empty: "No links yet." / "Add GitHub, LinkedIn, X, or email so visitors can reach you." / "Add link". Toast "Saved."
- **Transition:** Last tab.
- **Device:** desktop first.

**B) New Components Check**
- New — not in component library: `LinksTab`.

**C) SEO Spec**
- Title: "Admin | RS"
- Meta description: "Edit the profile, about page, projects, skills, and social links of the RS portfolio."
- H1: "Edit your site"
- Canonical: `/admin`
- Indexable: no (`noindex, nofollow`)
- Structured data: none
- OG image: none

**D) Routing Notes** — —

**E) Data Sections & Skeletons**
- Each tab (per-user data read at request time) uses `PanelSkeleton`: Profile shows five collapsed group tiles at 64px; About shows a bio block and a photo block, then four 64px rows; Projects, Social links, and the timeline show four 64px rows; Skills shows the quick-add row plus four rows. All pulse (opacity 1 to 0.5, 1200ms). Empty: the EmptyState admin copy above. Error: `PanelError` "Couldn't load this tab." / "Check your connection and try again." / "Try again". Permission-denied: no session redirects to Admin login with "Please sign in to continue."; a signed-in non-owner goes to Access denied. The session-expired banner appears if the session ends while editing.

---

## Page 8 — Access denied (`/admin/access-denied`, group `(auth)`)

Single screen. Primary device: desktop, usable on mobile.

**A) UI/UX Description**
- **Layout:** AuthCard centered on a plain ground, holding the RS badge and ErrorState `access-denied` in its `compact` form: the "403" code at `.t-h1` size, the message, one guidance line, and "Sign out".
- **Visual treatment:** Same quiet tile as Login; no danger colour, since this is not an error the visitor caused.
- **Responsive:** Mobile: tile inside 24px gutters, action full width. Tablet and desktop: 440px tile, action auto width.
- **Animation:** Tile rises on `spring-soft`; the digits drop in with 80ms stagger and a small bounce; no shake.
- **Copy:** Code "403". `h1` "This area is private." Body "You're signed in, but this account isn't the site owner's." Action "Sign out" (ends the session, returns to Login, toast "Signed out.").
- **Primary CTA:** Sign out.

**B) New Components Check** — None.

**C) SEO Spec**
- Title: "Access denied | RS"
- Meta description: "This area of the RS portfolio is private."
- H1: "This area is private."
- Canonical: `/admin/access-denied`
- Indexable: no (`noindex, nofollow`)
- Structured data: none
- OG image: none

**D) Routing Notes** — —

**E) Data Sections & Skeletons** — None.

---

## Page 9 — Not found, 404 (any unmatched URL, group `(root)`)

Single screen. Primary device: mobile, scaled up. Uses the root layout only (no site header or footer) so it works for any failing URL.

**A) UI/UX Description**
- **Layout:** RSMonogram (sm badge, links home) at the top left; BackLink "All projects" beneath it; ErrorState `not-found` below, vertically centered in the remaining height, left-aligned in the 760px column.
- **Visual treatment:** One code, one line, one body line, one button; no illustration or search box.
- **Responsive:** Mobile: "404" at 80px, action full width at 52px. Tablet: code scales up. Desktop: code up to 192px; action auto width.
- **Animation:** Digits drop in one by one with a small bounce; text rises from masked lines; BackLink fills on hover.
- **Copy:** Code "404". `h1` "This page doesn't exist." Body "The link may be old, or the project is still a draft." Action "Back home". BackLink "All projects".
- **Primary CTA:** Back home.

**B) New Components Check** — None.

**C) SEO Spec**
- Title: "Page not found | Rahul Singhadiya"
- Meta description: "This page doesn't exist on Rahul Singhadiya's portfolio."
- H1: "This page doesn't exist."
- Canonical: none (HTTP 404)
- Indexable: no (`noindex`)
- Structured data: none
- OG image: none

**D) Routing Notes** — — (served by the global `not-found` and by `notFound()` from `/projects/[slug]`)

**E) Data Sections & Skeletons** — None.

---

## Page 10 — Server error, 500 (any route on unhandled error, group `(root)`)

Single screen. Primary device: mobile, scaled up. Rendered by `error.tsx` and `global-error.tsx`.

**A) UI/UX Description**
- **Layout:** RSMonogram (sm badge) at the top left; ErrorState `server-error` vertically centered, left-aligned, with a Client "Try again" action that calls `reset()`.
- **Visual treatment:** Same as the 404 page; only the copy and the one-time jitter differ.
- **Responsive:** As the 404 page.
- **Animation:** Digits drop in, then jitter once; text rises from masked lines; pressing "Try again" scales 0.97 and re-renders the route.
- **Copy:** Code "500". `h1` "Something broke on my side." Body "Try again. If it keeps happening, email me." Action "Try again". The word "email" links to the Email link from the admin.
- **Primary CTA:** Try again.

**B) New Components Check** — None.

**C) SEO Spec**
- Title: "Something went wrong | Rahul Singhadiya"
- Meta description: "Something went wrong loading this page on Rahul Singhadiya's portfolio."
- H1: "Something broke on my side."
- Canonical: none (HTTP 500)
- Indexable: no (`noindex`)
- Structured data: none
- OG image: none

**D) Routing Notes** — —

**E) Data Sections & Skeletons** — None.

---

## Batch 2 — Phase 2 — Sticky / defensible (7 pages)

Components used are those in `03-components.md` Batch 2 (DraftBadge, PublishToggle, ReorderableList, LinkProofControl, OgImage) plus the Phase 1 library. Reused pages list only what changes; everything not mentioned stays as designed in Batch 1. Resume upload already shipped in Phase 1, so this phase only adds the stable `/resume` link.

---

## Page 11 — Admin dashboard (↺ Page 7) (`/admin`, group `(admin)`)

Primary device: desktop, adapted for mobile. Reused from Phase 1; changes apply to the Projects, Skills, and Social links tabs only.

**A) UI/UX Description**
- **Layout:** Each of the three lists swaps ItemList for ReorderableList: every row gains a drag handle at the left, a PublishToggle, and a DraftBadge when unpublished. Project rows also carry LinkProofControl (status dot plus "Re-check now") and a "Preview" text link that opens the project's admin preview in a new tab. The project sheet shows the same LinkProofControl under the Live URL field. In the Social links sheet, the "Visible" switch is replaced by the row's PublishToggle (Published means visible).
- **Visual treatment:** Rows stay white `radius-tile`; the only new marks are the grip glyph, the switch, the outlined "Draft" pill, and the status dot. Unpublished rows drop to 70% text opacity so published work stands out.
- **Responsive:** Mobile: handle at the row's left, toggle and proof control move under the title, "Preview" sits beside "Edit"; the sheet stays full screen. Tablet and desktop: single-line rows; handle, title block, proof control, toggle, "Preview", "Edit" from left to right.
- **Animation:** Dragging lifts a row (scale 1.02) while the others part on `spring-soft`; dropping settles on `spring-ui`. The switch thumb moves on `spring-pop`; the DraftBadge pops in or fades out. Re-check pulses the dot and crossfades the result.
- **Copy:** Reorder helper under each list title: "Drag the handle to reorder, or focus it, press Space, and use the arrow keys." Row labels "Published" / "Draft", "Preview", "Re-check now", "Not checked yet". Toasts: "Moved to drafts." with "Undo", "Published.", "Couldn't update. Try again.", "Couldn't save the new order. Try again.", "Link is live.", "Link is offline. It stays on your site; check the host." Screen-reader announcement: "Moved {Title} to position 2 of 5."
- **Primary CTA:** Publish (the toggle on a draft row).
- **Transition:** Same tab track; new behaviours appear inside the existing tabs.

**B) New Components Check** — None: ReorderableList, PublishToggle, DraftBadge, and LinkProofControl are in the library.

**C) SEO Spec** — Unchanged from Page 7 (`noindex, nofollow`).

**D) Routing Notes** — —

**E) Data Sections & Skeletons**
- `PanelSkeleton` rows in these three tabs add a 44px handle block and a short status bar so nothing shifts when the loaded row appears. Empty and error states are unchanged. New unhappy paths: reorder failure restores the previous order with the toast above; a publish failure springs the switch back.

---

## Page 12 — Admin preview (`/admin/preview/[slug]`, group `(admin)`)

Single screen. Primary device: desktop (the owner checks a project before publishing), usable on mobile.

**A) UI/UX Description**
- **Layout:** Inside AdminShell, the header shows BackLink "Back to editor" in place of the tab track. Below it, if the project is a draft, a DraftBanner ("Draft: only you can see this page." with a "Publish" button); then ProjectDetailView centered in a 760px column exactly as visitors will see it (header, images, stack).
- **Visual treatment:** The page uses the public look inside the admin frame. The banner is the only admin-only element. A published project shows no banner.
- **Responsive:** Mobile: banner stacks text above a full-width Publish button; detail view is one column. Tablet: banner on one row; detail view in a 760px column. Desktop: same, centered inside the 960px admin container.
- **Animation:** Banner slides down 16px and fades in; the detail view reveals as on the public page (title rise, image clip reveals). Publishing flips the banner away (slides up, `fast`) and the toast appears.
- **Copy:** BackLink "Back to editor". Banner "Draft: only you can see this page." / "Publish". Toast "Published." Not found (EmptyState admin): "Project not found." / "It may have been deleted. Go back to the editor to pick another one." / "Back to editor". Error: PanelError "Couldn't load this project." / "Check your connection and try again." / "Try again".
- **Primary CTA:** Publish.

**B) New Components Check** — None.

**C) SEO Spec**
- Title: "Preview: {Project title} | RS"
- Meta description: "Preview of a project on the RS portfolio."
- H1: "{Project title}"
- Canonical: none
- Indexable: no (`noindex, nofollow`)
- Structured data: none
- OG image: none

**D) Routing Notes** — Dynamic segment `[slug]`: reads `slug` and loads the project including drafts. A missing slug shows the "Project not found." state above inside the admin shell (not the public 404). No session redirects to Admin login; a signed-in non-owner goes to Access denied.

**E) Data Sections & Skeletons**
- Project content (read from route params): the same skeleton as Page 3's `loading.tsx` inside the admin shell, matching the loaded dimensions. Empty: not applicable (missing record shows the not-found state). Error: PanelError.

---

## Page 13 — Projects (↺ Page 2) (`/projects`, group `(site)`)

Primary device: mobile, scaled up. Reused from Phase 1.

**A) UI/UX Description**
- **Layout:** Each ProjectRow with a live URL gains an inline StatusDot line after the tagline and before the stack names. Rows without a live URL show no dot. Drafts never appear.
- **Visual treatment:** The dot is the only coloured mark on a tile; the label is `.t-caption`.
- **Responsive:** Mobile and desktop: the status line sits under the tagline on its own row; no layout change otherwise.
- **Animation:** The ring pulses on live rows; a changed status crossfades in `fast`.
- **Copy:** "Live · checked 2d ago", "Offline". Row accessible names add the status: "{Title}, {Category}, live. Open project."
- **Primary CTA:** Open a project (unchanged).

**B) New Components Check** — None.

**C) SEO Spec** — Unchanged from Page 2.

**D) Routing Notes** — —

**E) Data Sections & Skeletons**
- RowSkeleton gains a short status bar under the tagline bar, same total height as a loaded row. Empty and error states are unchanged.

---

## Page 14 — Project detail (↺ Page 3) (`/projects/[slug]`, group `(site)`)

Primary device: mobile, scaled up. Reused from Phase 1.

**A) UI/UX Description**
- **Layout:** Header: a StatusDot (inline) joins the "Live demo" button: under the buttons on mobile, to the right of them from tablet. A project without a live URL shows no dot. A draft slug still returns the 404 page.
- **Visual treatment / Responsive:** The dot sits in `.t-caption` beside the primary button; nothing else moves.
- **Animation:** The dot's ring pulses when live; the label crossfades on change.
- **Copy:** "Live · checked 2d ago" or "Offline"; the "Live demo" button stays enabled when offline so visitors can still try it.
- **Primary CTA:** Open Live Demo (unchanged).

**B) New Components Check** — None.

**C) SEO Spec** — Unchanged from Page 3, except the OG image: now the generated card from Page 17.

**D) Routing Notes** — Dynamic segment `[slug]`: unchanged (unknown or unpublished slug shows the 404 page).

**E) Data Sections & Skeletons**
- The Page 3 skeleton gains a short status bar beside the button block. Empty and error states are unchanged.

---

## Page 15 — Home (↺ Page 1) (`/`, group `(site)`)

Primary device: mobile, scaled up. Reused from Phase 1.

**A) UI/UX Description**
- **Layout:** Hero: the "Download resume" button now points to the stable `/resume` link, so the file can be replaced without breaking links shared elsewhere. Selected Projects: each featured row shows the live-proof StatusDot as on the Projects page.
- **Visual treatment / Responsive / Animation:** Unchanged; the download glyph still bounces on hover, and the dot pulses on live rows.
- **Copy:** "Download resume" (hidden when no resume exists), "Live · checked 2d ago", "Offline".
- **Primary CTA:** Download resume (unchanged).

**B) New Components Check** — None.

**C) SEO Spec** — Unchanged from Page 1.

**D) Routing Notes** — —

**E) Data Sections & Skeletons** — None: cached content that refreshes when the admin saves.

---

## Page 16 — Resume (`/resume`, group `(site)`)

No visible screen: a route handler. Primary device: mobile and desktop alike (it triggers a download).

**A) UI/UX Description**
- **Layout:** No page. The handler answers with a 307 redirect to the current resume PDF on Cloudinary, served as an attachment named `Rahul-Singhadiya-Resume.pdf`. The visitor's browser downloads (or opens) the PDF straight from the Home button or a pasted link, and the URL never changes when the file is replaced.
- **Visual treatment / Responsive / Animation:** None here. The feedback lives on Home: the button's download glyph bounces on press.
- **Copy:** None. If no resume is uploaded, the handler calls `notFound()` and the global 404 page appears; the Home button is hidden in that case, so visitors rarely arrive here.
- **Primary CTA:** Download resume.

**B) New Components Check** — None.

**C) SEO Spec**
- Title: none (redirect response)
- Meta description: none
- H1: none
- Canonical: none
- Indexable: no (`X-Robots-Tag: noindex`)
- Structured data: none
- OG image: none

**D) Routing Notes** — —

**E) Data Sections & Skeletons** — None: the handler reads the stored resume link at request time and redirects; there is nothing to render.

---

## Page 17 — Project OG image (`/projects/[slug]/opengraph-image`, group `(site)`)

Single image asset. Primary device: link previews on phones (WhatsApp, LinkedIn, messaging apps).

**A) UI/UX Description**
- **Layout:** The OgImage component: a 1200x630 ground with a centered ink card echoing the home identity card. Category pill top left, project title (up to three lines) centered, RS badge bottom left, "rahulsinghadiya.dev" bottom right. All key content stays inside the central 1000x500 area so cropped previews still read.
- **Visual treatment:** Mode-independent (ink card on cool ground), no gradients, no decoration.
- **Responsive:** Fixed size; the safe area keeps the title legible when platforms crop to square or shrink it to thumbnail size.
- **Animation:** None; a static asset, so the animation mandate does not apply.
- **Copy:** Category, project title, and "rahulsinghadiya.dev". Fallback card (unknown slug, draft, or any error): the RS badge alone at 200px on the card, never a draft's title.
- **Primary CTA:** None (link preview).

**B) New Components Check** — None: OgImage is in the library.

**C) SEO Spec**
- Title: none (image)
- Meta description: none
- H1: none
- Canonical: none
- Indexable: no (image asset, referenced by the project page's `og:image`)
- Structured data: none
- OG image: this is the image

**D) Routing Notes** — Dynamic segment `[slug]`: reads `slug`. An unknown or unpublished slug returns the generic RS fallback card with a normal image response (so shared links never show a broken preview or leak a draft title).

**E) Data Sections & Skeletons** — None: generated on request (cached per project); an error produces the fallback card.

---

## Batch 3 — Phase 3 — Polish, scale, admin tooling (7 pages)

Components used are from `03-components.md` Batch 3 (OfflineBanner, ExportPanel) plus the existing library. Reused pages list only what changes.

---

## Page 18 — Admin settings (`/admin/settings`, group `(admin)`)

Single screen. Primary device: desktop, usable on mobile.

**A) UI/UX Description**
- **Layout:** Inside AdminShell. The AdminHeader gains a "Settings" link beside "View site" (tablet and up; on mobile it joins "View site" in the text-link row under the tabs). The tab track is replaced by BackLink "Back to editor". Below it, the `h1` "Settings" in `.t-h2`, then ExportPanel: an Export tile and a Session tile, `space-6` apart, in a 560px column. OfflineBanner sits under the header whenever the browser is offline.
- **Visual treatment:** Two white `radius-card` tiles on the ground; the only `primary` fill is "Export JSON". Nothing else competes.
- **Responsive:** Mobile: tiles fill the width inside 24px gutters, buttons full width at 52px. Tablet and desktop: 560px column, auto-width buttons left aligned.
- **Animation:** Tiles rise 24px with 60ms stagger; while exporting, a 3px line loops across the Export tile's top edge; success shows a check on the button for 2 seconds.
- **Copy:** `h1` "Settings". Export: "Export your content" / "Download everything on the site as one JSON file: profile, about, projects, skills, and links. Images stay on Cloudinary and are listed by link." / "Export JSON". States: "Preparing...", "Export ready.", "Last export: just now", empty content "Export ready. There was no content yet, so the file is empty.", error "Couldn't create the export. Try again.", offline "Offline". Session: "Session" / "Signed in as {email}." / "Sign out" (toast "Signed out."). Offline banner: "You're offline. Your changes are kept here and will save when you reconnect." / "Retry now".
- **Primary CTA:** Export JSON.

**B) New Components Check** — None: ExportPanel, OfflineBanner, BackLink, and Toaster are in the library.

**C) SEO Spec**
- Title: "Settings | RS"
- Meta description: "Export your content and manage your session on the RS portfolio."
- H1: "Settings"
- Canonical: `/admin/settings`
- Indexable: no (`noindex, nofollow`)
- Structured data: none
- OG image: none

**D) Routing Notes** — —

**E) Data Sections & Skeletons**
- Session tile (per-user data): a 240px bar at `.t-body-sm` height holds the place of "Signed in as {email}." and pulses (opacity 1 to 0.5, 1200ms). Empty: not applicable (the export still works with no content). Error: the export error line above; if the session cannot load, PanelError "Couldn't load your session." / "Check your connection and try again." / "Try again". Permission-denied: no session redirects to Admin login; a signed-in non-owner goes to Access denied.

---

## Page 19 — Admin dashboard (↺ Page 7) (`/admin`, group `(admin)`)

Primary device: desktop, adapted for mobile. Reused; changes are save feedback and offline handling across all tabs.

**A) UI/UX Description**
- **Layout:** OfflineBanner appears under the AdminShell header while offline. Save, Add, and Publish actions switch to a disabled "Offline" label and edits persist in the session. After a successful save, the toast confirms that the live site updated; if the site refresh fails, the toast offers a retry.
- **Visual treatment:** The banner is a white `radius-tile` strip; no new colour. Disabled buttons keep their shape with `text-secondary` labels.
- **Responsive:** Mobile: banner text above "Retry now"; pinned Save bars on the Profile and About tabs show "Offline" while disconnected. Tablet and desktop: single-line banner.
- **Animation:** The banner slides down 16px on disconnect and up on reconnect; the "Back online." toast appears with `spring-pop`.
- **Copy:** Toasts "Saved, live in seconds.", "Saved, but the live site hasn't updated yet." with "Retry update", "Back online." Banner "You're offline. Your changes are kept here and will save when you reconnect." / "Retry now"; on reconnect "Back online. Saving your changes..."
- **Primary CTA:** Save changes (unchanged).

**B) New Components Check** — None.

**C) SEO Spec** — Unchanged from Page 7 (`noindex, nofollow`).

**D) Routing Notes** — —

**E) Data Sections & Skeletons**
- Skeletons are unchanged. New unhappy paths: offline (banner and disabled actions) and refresh-failed (retry toast). Both keep the owner's edits intact.

---

## Page 20 — Admin login (↺ Page 6) (`/admin/login`, group `(auth)`)

Primary device: desktop, fully usable on mobile. Reused; adds the throttled state.

**A) UI/UX Description**
- **Layout:** After repeated failed attempts, the email, password, and "Sign in" controls disable and a message with a live countdown appears above them. "Continue with GitHub" stays available.
- **Visual treatment / Responsive:** Same tile and layout as Phase 1; the message uses `.t-body-sm` with a `warning`-coloured cross glyph and sits where the error line normally shows.
- **Animation:** The tile shakes once when throttling starts; the countdown text updates quietly (screen readers hear a minute-by-minute update, not every second).
- **Copy:** "Too many attempts. Try again in 5:00." counting down to "Try again in 0:00", then the form re-enables.
- **Primary CTA:** Sign in (or "Continue with GitHub" while throttled).

**B) New Components Check** — None.

**C) SEO Spec** — Unchanged from Page 6 (`noindex, nofollow`).

**D) Routing Notes** — —

**E) Data Sections & Skeletons** — None.

---

## Page 21 — Home (↺ Page 1) (`/`, group `(site)`)

Primary device: mobile, scaled up. Reused; this entry covers the accessibility, motion-fallback, and structured-data polish for every `(site)` page.

**A) UI/UX Description**
- **Layout:** No visual change. Reduced motion: the identity card appears without the tilt or avatar reveal, the subtitle shows its first phrase fully with no cycling, the skills band becomes a static wrapped list in the column, and page changes use a 120ms crossfade instead of the iris. Keyboard: tab order is skip link, navigation, "Download resume", social icons, project rows and their icon buttons, the skills pause toggle, then the footer; focus rings stay visible on the identity card (the `on-card` ring on the dark tile).
- **Visual treatment:** Unchanged; text contrast stays at the verified AA pairs in both themes.
- **Responsive:** Unchanged across breakpoints; motion fallbacks apply at all sizes.
- **Animation:** Reduced-motion variants as above; everything else plays as in Phase 1.
- **Copy:** Unchanged. Screen readers hear the full list of typing phrases once ("Building web platforms, REST APIs, cloud services, media apps.") and the real skills list.
- **Primary CTA:** Download resume (unchanged).

**B) New Components Check** — None.

**C) SEO Spec** — Home, About, and project pages keep their Phase 1 specs; this phase turns their structured data on: `Person` on Home, `ProfilePage` on About, `CreativeWork` on project pages, all built from the same fields shown on the page. Metadata, sitemap, and robots come from Next.js built-ins.

**D) Routing Notes** — —

**E) Data Sections & Skeletons** — None: cached content that refreshes when the admin saves.

---

## Page 22 — Maintenance (`/maintenance`, group `(root)`)

Single screen. Primary device: mobile, scaled up. Shown for public routes while the maintenance switch is on; `/admin` stays reachable.

**A) UI/UX Description**
- **Layout:** RSMonogram (sm badge) at the top left; ErrorState `maintenance` centered vertically in the column, left aligned, with a Refresh action. No header, footer, or dock.
- **Visual treatment:** Same quiet layout as the 404 and 500 pages.
- **Responsive:** Mobile: "503" at 80px, action full width at 52px. Tablet and desktop: code scales up to 192px, action auto width.
- **Animation:** Digits drop in one by one with a small bounce; text rises from masked lines; Refresh scales 0.97 on press and reloads the route.
- **Copy:** Code "503". `h1` "Updating the site." Body "A quick update is under way. It should be back in a few minutes." Action "Refresh".
- **Primary CTA:** Refresh.

**B) New Components Check** — None.

**C) SEO Spec**
- Title: "Back soon | Rahul Singhadiya"
- Meta description: "Rahul Singhadiya's portfolio is being updated and will be back in a few minutes."
- H1: "Updating the site."
- Canonical: none (HTTP 503 with a 5-minute retry hint)
- Indexable: no (`noindex`)
- Structured data: none
- OG image: none

**D) Routing Notes** — — (public routes are rewritten to this page by the proxy while the flag is on)

**E) Data Sections & Skeletons** — None.

---

## Page 23 — Sitemap (`/sitemap.xml`, group `(root)`)

No visible screen: a metadata route.

**A) UI/UX Description**
- **Layout:** An XML list of `/`, `/projects`, `/about`, `/contact`, and one entry per published project (`/projects/{slug}`), each with its last-updated date. Drafts, `/admin`, and `/admin/login` are never listed.
- **Visual treatment / Responsive / Animation:** None.
- **Copy:** None.
- **Primary CTA:** None (crawler asset).

**B) New Components Check** — None.

**C) SEO Spec**
- Title: none
- Meta description: none
- H1: none
- Canonical: none
- Indexable: no (crawler asset, referenced from `robots.txt`)
- Structured data: none
- OG image: none

**D) Routing Notes** — —

**E) Data Sections & Skeletons** — None: the list is read at request time and cached; if the lookup fails it falls back to the four static URLs so the file is never empty.

---

## Page 24 — Robots (`/robots.txt`, group `(root)`)

No visible screen: a metadata route.

**A) UI/UX Description**
- **Layout:** Plain text: allow all public pages, disallow `/admin`, and point to the sitemap.
- **Visual treatment / Responsive / Animation:** None.
- **Copy:** None.
- **Primary CTA:** None (crawler asset).

**B) New Components Check** — None.

**C) SEO Spec**
- Title: none
- Meta description: none
- H1: none
- Canonical: none
- Indexable: no (crawler asset)
- Structured data: none
- OG image: none

**D) Routing Notes** — —

**E) Data Sections & Skeletons** — None: static.
