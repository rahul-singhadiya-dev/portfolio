# Anti-Slop Reference

Models trained on the same templates produce the same tells. Audit against this list before shipping and fix everything you hit. For each tell, the fix is in italics. This is a filter, not a design direction — see "Direction before filter" below. See `ux-ui-principles-reference.md` for the underlying design reasoning — most tells here are a design principle (hierarchy, restraint, specificity) applied lazily rather than a rule violation in isolation.

## Color & gradients

- Purple/indigo-to-blue gradient as the default palette (`from-purple-600 to-blue-500`) — *use the project's design tokens; no gradients unless the design explicitly calls for one*
- Gradient text on headings (`bg-clip-text text-transparent`) — *solid text in a token color; save gradient text for a single, deliberate brand moment if at all*
- gray-50 cards on a white page with gray-200 borders, repeated everywhere — *vary surface treatment intentionally: some sections flush, some contained; borders OR background shift, rarely both*
- Near-black page + single neon accent as the default dark theme — *dark themes get the same restrained token palette as light ones*

## Backgrounds & page chrome (the current biggest tells)

- Aurora / gradient-mesh blobs behind the hero — *flat background from tokens; a background needs no decoration*
- Radial dot-grid or grid-line overlays used as filler — *delete them; whitespace is not a problem to fill*
- Spotlight / gradient borders on cards (border-image or padded-gradient tricks) — *plain `border` in a token color, or none*
- Floating decorative blurred blobs — *delete them*
- Glassmorphism (`bg-white/30 backdrop-blur`) as a default card style — *only when layered over imagery/color where the effect has a purpose*

## Layout templates

- Centered hero + three feature cards in a row — *layout follows the content and the user's direction, not the template*
- Bento grids as the default layout for feature sections — *only when content density genuinely varies; one deliberate layout beats a grid of boxes*
- Icon-in-rounded-gradient-square feature tiles — *plain icons in token color if they aid scanning, otherwise none*
- Every section: badge pill → big heading → subtext → CTA pair, repeated down the page — *vary section rhythm; not every section needs the full stack*
- Perfectly symmetric 2-col/3-col grids for everything — *let content density drive layout; asymmetry is allowed*

## Components & widgets

- Fake social proof: invented testimonials, logo walls of made-up companies, "Trusted by 10,000+ teams" — *never fabricate proof; omit the section or mark it clearly as a placeholder for real content*
- Marquee of logos or testimonials scrolling across the page — *a static row of real logos only if they're real; otherwise omit*
- Animated count-up stat numbers — *static numbers; if a metric matters, show it once*
- Pricing table with the middle tier pre-highlighted "Most popular" — *only if the user asked for it and the tiers are real*
- Cookie-cutter FAQ accordion as page filler — *only real questions*

## Typography

- Every heading `text-4xl font-bold tracking-tight` — *use the project's type scale; weight and size should step down through the hierarchy*
- Uniform `text-gray-500` for all secondary text — *establish 2-3 deliberate text emphasis levels from the tokens*
- Center-aligned body text in wide containers — *left-align body copy; center only short display lines*

## Decoration

- `rounded-xl shadow-lg` applied uniformly to every card, button, and image — *one elevation system, chosen deliberately; most elements need no shadow*
- Decoration stacking: gradient + shadow + ring + border + backdrop-blur on one element — *one deliberate visual idea per element*

## Copywriting

- Marketing filler: "Unlock the power of...", "Seamlessly manage...", "Take your X to the next level", "Supercharge your workflow", "Delve into" — *placeholder copy in the product's actual domain language, e.g. for real estate: "3 units pending review in Sunrise Towers"*
- Formulaic heroes: "Meet your new X", "Say hello to X", "It's not just X — it's Y" — *state what the product does, plainly*
- Em-dash enthusiasm and exclamation-point UI copy — *calm, specific microcopy*
- Vague empty states: "Nothing here yet!" — *designed empty states that say what belongs here and how to add it*

## Iconography

- Emoji as icons or bullet decoration — *lucide-react icons, or nothing*
- An icon before every list item / feature / nav label by reflex — *icons only where they aid scanning or recognition*
- Random icon choice loosely related to the label (sparkles for anything "AI") — *pick the icon that matches the action, or omit*

## Motion slop

- Staggered fade-up-on-scroll applied to every section — *animate at most the moments that deserve emphasis; most content should just be there*
- Everything animates on mount (page feels like a slideshow) — *entrance animation for the primary element only, if any*
- Hover scale on every card (`hover:scale-105`) — *hover feedback proportional to interactivity: links/buttons yes, static cards no*
- Logo/testimonial marquees, magnetic buttons, 3D tilt cards, parallax on everything — *one signature motion moment per page at most; product UI doesn't need gimmicks*
- Long durations (>500ms) on UI feedback — *150-400ms; snappy beats cinematic in product UI*

## Stock shadcn look

Shipping shadcn unthemed is itself a tell:

- Default zinc palette, default radius, default Button untouched — *theme via CSS variables: brand color into `--primary`, a deliberate radius, type and surface tone that match the product*
- Every page opening with the same default gray card on `bg-background` — *deliberate surface hierarchy from tokens*

## Spacing & rhythm

- Identical `py-24` between all sections — *spacing communicates grouping; related sections sit closer than unrelated ones*
- Arbitrary one-off values (`mt-[13px]`, `gap-[22px]`) — *stay on the spacing scale*
- Uniform `space-y-4` inside every card regardless of content relationships — *tighter spacing within groups, looser between groups*

## Notebook / paper-journal look (standing ban for this project)

The "notebook" aesthetic is a second-wave default: it is what a model reaches for when told to avoid the glossy SaaS look. It is banned here outright — if the page reads as a notebook, ledger, or lab journal, it has failed this check.

- Paper-tone page grounds: cream, parchment, bone, or any warm off-white that reads as a paper stock — *derive the ground from the product's own tokens; if you can name the paper stock, it's a tell*
- Ledger / ruled-line structure: a hairline rule between every row or section, notebook ruling, margin lines, graph-paper or dotted-grid texture — *group with spacing and surface shifts; use a rule only where genuinely tabular data needs one*
- Monospace "log" styling: mono for small labels, timestamps, `[01]` markers, `// comment` captions, fake terminal prompts (`$`), blinking-cursor blocks — *mono is for real code, data, and identifiers only; set labels in the product's text face*
- Hard-offset shadows and chunky outlines: `shadow-[4px_4px_0_#000]`, 2px black borders on every card, sticker-style cards — *one elevation system from tokens; soft or none*
- Stationery decoration: tape strips, torn edges, sticky notes, paper clips, marker/highlighter underlines, handwritten accent fonts, grain or noise overlays — *delete; the product's real content is the texture*

## Second-wave defaults (what "less AI" collapses into)

Banning the purple gradient doesn't produce an original page — the model moves to the next most probable look. Anthropic's own frontend-design guidance now names these clusters as defaults rather than choices. A banned default's sibling is still a default.

- Warm editorial: cream ground + high-contrast serif display + terracotta/clay accent — *the terracotta near `#D97757` is the Claude interface accent; on a user's product it reads as the tool, not the brand. Derive the accent from the product*
- Dark signal: near-black ground with one acid-green or vermilion accent as the stock answer to "make it technical" — *give dark themes the same restrained, domain-derived token palette as light ones*
- Broadsheet cosplay: hairline rules, zero radius, dense newspaper columns on content that isn't editorial — *editorial styling is a choice for editorial content only*
- SaaS card kit: identical rounded cards, one radius everywhere, the same soft shadow, decorative gradient washes — *vary radius and elevation by hierarchy; use rows or tables where content is tabular*
- Template chrome: see the next section

All of these are legitimate when a brief genuinely calls for them (a publication can be broadsheet). The tell is a default nobody chose — so the test is "can I name the product-specific reason for this?", not "is this on a list?"

## Template chrome & typographic tells

Decoration that appears whatever the subject is:

- Tracked all-caps eyebrow label above every heading — *only where a label carries information the heading doesn't*
- `A · B · C` meta strings and `→` welded to every link — *plain links; meta only where it is real data*
- Accenting a single word in a headline with italic, bold, or colour — *set the whole headline in one voice*
- Numbered markers (`01 / 02 / 03`) on content that isn't a sequence — *numbers only for real order (steps, rankings)*
- Unnecessary labels above content that already explains itself — *remove the label*
- Inter / Roboto / system stack for every word with no display face; semibold on all body text — *one or two families chosen for this product, with a real type scale and a regular-weight body*

## Surfaces, glow & shadow signatures

- Hairline border paired with a wide, diffuse shadow as the default card — *border OR shadow, rarely both*
- Coloured box-shadow glows or a saturated radial glow on a dark page — *delete; depth comes from surface lightness (see `dark-mode-reference.md`)*
- Repeating-gradient stripes as surface decoration — *flat fill from a token*
- Cyan-on-dark and violet gradients as the stock "technical" accent — *domain-derived accent, contrast-checked*

## Content, placeholders & states (non-visual tells)

- Placeholder personas and companies ("John Doe", "Acme Corp", "Jane Smith") — *the product's real domain nouns*
- Round invented numbers and ratings ("10,000+", "99.9% uptime", "4.9 stars", stat cards) — *only figures the product actually states; otherwise omit*
- Lorem ipsum anywhere in shipped UI — *real copy*
- Happy-path-only design: nothing designed for loading, empty, error, offline, or permission-denied — *design the unhappy paths deliberately (see the 3-states rule in `conventions.md`)*
- Everything-at-once layouts: the data table, the entry panel, and the export panel all visible simultaneously — *progressive disclosure; show what the current task needs*

## Direction before filter

This file is a filter: it removes defaults but cannot supply a look. A page built only against a filter comes out sterile; a page built only from a direction still carries defaults the filter would have caught. Do both, in this order:

1. **Write the direction first** — 4-6 named colours with roles, 1-2 typefaces with roles, one layout concept, and one sentence on what the page leads with. Derive it from what the product is made of (its data, materials, artifacts, vernacular), not from a mood word.
2. **Check the direction against both waves** — the first-wave tells above and the second-wave defaults. If the plan is cream + clay, or black + one neon, or a notebook/ledger look, revise it before writing code.
3. **Write it down once** (tokens / `DESIGN.md` / the PRD's Foundation) so every later page is built from the same decisions instead of drifting back to defaults.

## How to run the audit

1. After the UI is built, scan it against every category above — including the notebook, second-wave, template-chrome, surface, and content sections.
2. Fix in order of who would notice: first what anyone sees (gradient headlines, stock hero/page order, paper-tone or notebook look, invented numbers/testimonials), then what a designer or developer sees (card kit, template chrome, default typeface, glow/shadow signatures), then craft polish (spacing rhythm, icon consistency).
3. For each hit, apply the italicized fix.
4. If a fix conflicts with explicit user direction, the user's direction wins — these are defaults, not laws. (The notebook ban is this project's standing direction; only an explicit, product-specific brief may override it, and the output must say so.)
5. Report the tells you found and fixed in your output — an empty report on obviously tell-y UI means the audit didn't happen.
6. If you notice a new tell not in this list, mention it to the user so it can be added here.
