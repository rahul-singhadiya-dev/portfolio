# UI/UX Principles Reference

Design judgment for the decisions no lint rule catches: hierarchy, layout composition, typography, color usage, and interaction quality. `anti-slop-reference.md` says what to avoid (the specific tells); this says what to reason about when composing a screen (the underlying principles those tells violate) — read them together, since a tell is usually just a principle applied lazily. `responsive-reference.md` covers breakpoint mechanics; this covers *what to put where* before breakpoints are even a question.

## Visual hierarchy

Every screen has one primary thing the user should see first, one primary action, and everything else supporting. If asked "what's most important here," the layout should answer without needing labels.

- Establish hierarchy through size, weight, color, and position together — not any single lever alone. A heading that's merely bigger but the same weight and color as body text reads flat.
- Use no more than 3 levels of emphasis in a given view (primary, secondary, tertiary). More than that and nothing reads as important because everything competes.
- The primary action on a screen should be visually unambiguous — one filled/solid button, not two competing filled buttons side by side. Secondary actions are visually quieter (outline, ghost, text link), never equal-weight twins of the primary.
- Group by relationship, not by arrival order. Related fields/controls sit closer together (tighter spacing) than unrelated ones (looser spacing) — spacing itself communicates grouping, so don't rely on borders/dividers to do all of that work.
- Z-pattern (marketing/scanning content) vs. F-pattern (dense text/data) — let the content type decide which reading pattern the layout should support, then arrange the most important elements along that path.

## Layout composition

- Let content density decide layout, not a fixed template. A page with three genuinely different content types shouldn't be forced into three identical cards.
- Asymmetry is a legitimate default, not a rare exception — a 60/40 or 70/30 split often reads as more considered than a perfectly centered 50/50, especially for hero sections and dashboards.
- Every layout should have one clear focal point per view. If everything is emphasized, nothing is — resist the urge to make every section "pop."
- Alignment is a design decision, not a default: pick left, center, or a grid-based alignment deliberately per content type. Body text left-aligns (readability); short display lines can center; numeric/tabular data right-aligns or aligns on the decimal.
- Negative space is structural, not leftover. Deliberate whitespace around a focal element increases its perceived importance more reliably than adding a border or shadow around it.
- Consistent grid/container widths across a page (or a defined set of container widths per content type) — don't let each section invent its own max-width ad hoc.
- **White space as a system:** define how much space separates sections versus elements inside a section — sections clearly farther apart (roughly 2-3x) — and take every value from the spacing scale. Proportional beats uniform: related items sit close, unrelated items far, and the rhythm varies with the content instead of repeating one padding value.
- **Density without cramping:** compact UIs (tables, dashboards) still keep consistent cell padding and clear gaps between regions; reduce density by removing elements, not by shrinking the gaps.
- **Never fill white space:** empty room is doing the work of hierarchy. Decoration added to "fix" it (patterns, blobs, extra dividers) is a tell.

## Typography as a system

- A type scale should have a clear ratio (e.g., 1.25 or 1.333 modular scale) rather than arbitrary sizes chosen per heading. Once set, don't introduce one-off sizes outside it.
- Line length: 45-75 characters per line for body text is the readability sweet spot — constrain with `max-w-prose` or similar rather than letting text run edge-to-edge in a wide container.
- Line height inversely tracks font size: larger display text needs tighter leading (near 1.1-1.2); body text needs looser leading (1.5-1.6) for comfortable reading.
- Weight does real work: reserve bold for genuine emphasis or hierarchy, not as a default heading treatment applied uniformly regardless of importance.
- Optical sizing matters at extremes: very large display text often needs slightly tighter letter-spacing (negative tracking); small caption/label text often needs slightly looser tracking to stay legible.

## Color & contrast strategy

- Color has a job: structure (distinguishing regions), state (success/warning/danger/info), or brand accent (drawing the eye to one thing). If a color choice can't name its job, it's decoration.
- One accent color used sparingly reads as more intentional than an accent used everywhere — if everything is highlighted, the highlight loses meaning.
- Never rely on color alone to convey state or meaning — pair with icon, text, or pattern (this is both an accessibility requirement and a hierarchy one: colorblind users and grayscale screenshots both need to work).
- Neutral/gray scale should have enough steps to create real depth (background vs. surface vs. border vs. muted text vs. body text should all be visibly distinct), but each step should be used consistently for the same purpose across the product.
- Dark mode is a separate design pass, not an inverted filter — surface elevation, shadow, and contrast relationships often need rebalancing, not just color-swapping.

## Interaction & usability heuristics

Grounded in Nielsen's heuristics, applied concretely:

- **Visibility of system status** — every action that takes >300ms shows a loading/pending state; every mutation confirms success or failure visibly, not silently.
- **Match the real world** — labels and terminology match how the user's domain talks about the thing, not how the database models it (a user manages "invoices," not "billing_records").
- **User control & freedom** — every destructive or hard-to-reverse action has a confirmation step or an undo window; every multi-step flow has a way back without losing progress.
- **Consistency** — the same action produces the same result and looks the same everywhere it appears; don't let two parts of the product invent different patterns for the same kind of task.
- **Error prevention over error messages** — constrain input where possible (disable an invalid submit, mask a date field) rather than only validating after the fact.
- **Recognition over recall** — show available options/actions rather than requiring the user to remember a command or a prior state.
- **Flexibility & efficiency** — a good default path for new users; shortcuts or bulk actions for repeat/power users, without cluttering the default view for everyone else.
- **Aesthetic & minimalist design** — every element competes for attention; an element that doesn't support the user's current task is a cost, not a neutral addition.
- **Zero-instruction test:** a first-time user should know the primary action, what happens next, and how to undo a mistake without reading help text — familiar patterns over novel ones, short paths to the core task, inline guidance over separate docs.
- **Help users recognize/diagnose/recover from errors** — errors state what happened and what to do next, in plain language, near the point of failure — not a generic toast discononnected from context.

## Information architecture

- Navigation structure should mirror the user's mental model of the domain, not the database schema or the org chart that built the product.
- Primary navigation: 5-7 top-level items is a reasonable ceiling before it needs grouping or a secondary level — beyond that, users can't hold the whole structure in mind.
- Every page should make "where am I" and "how do I get back" obvious — breadcrumbs, active-state nav highlighting, or a clear page title tied to the nav item that led here.
- Progressive disclosure: show what's needed for the current step; defer advanced/edge-case options behind an explicit expansion ("Advanced settings," "Show more") rather than surfacing everything at once.
- Search and filtering are part of IA, not just a feature — if a collection can grow past ~20 items, plan for how users will narrow it down from day one, not as a later addition.

## Applying this alongside the rest of the skill

- Use this file when composing a new screen/section from scratch — before reaching for a specific component or layout recipe.
- Cross-check the finished composition against `anti-slop-reference.md` (does it use these principles in a way that's specific to this product, or in the generic default way every similar screen would?).
- Cross-check responsive behavior against `responsive-reference.md` once the hierarchy and layout are decided — hierarchy should survive the breakpoint, not just the components.
- For how juries weigh these concerns (Design and Usability are 70% of an Awwwards score) and a scored self-check, see `award-criteria-reference.md`.
