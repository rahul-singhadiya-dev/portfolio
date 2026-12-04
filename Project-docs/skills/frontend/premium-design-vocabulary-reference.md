# Premium Design Vocabulary Reference

Translating "make it look premium/award-winning" into concrete, buildable decisions. Adjectives alone ("modern," "premium," "stunning") produce nothing actionable — this file is the vocabulary for describing *what specifically* makes something read as premium, paired with the discipline to turn each word into an actual token, layout rule, or motion spec rather than leaving it as flavor text.

Companion to `ux-ui-principles-reference.md` (the underlying reasoning: hierarchy, composition, typography systems) and `anti-slop-reference.md` (what to avoid). This file is the vocabulary layer in between — words that, once chosen, should drive a specific decision in one of those other files' terms.

## The core rule: every word must cash out as a decision

A vocabulary word with no corresponding Design Token, layout rule, or motion spec is a placeholder, not a decision. Before using any term below in a design brief or component description, be able to answer: *what specific token, measurement, or mechanic does this actually change?*

- "Cinematic" is not a decision. "High-contrast lighting direction in imagery, generous negative space around the subject, a muted/desaturated accent palette" is.
- "Sophisticated motion" is not a decision. "150-300ms spring transitions (no linear easing), hover states that shift opacity + a 2px translate, never a scale bounce" is.
- If a word can't be translated this way for the product at hand, don't use it — find the word that can, or state the concrete decision directly without reaching for vocabulary at all.

## Pick one coherent direction, not a grab-bag

Choose a single point of view per product and stay inside it. A fintech dashboard and a fashion-house landing page should not reach for the same words — "architectural, high-contrast, restrained" fits the former; "editorial, luxurious, immersive" fits the latter. Mixing categories freely (cinematic + minimalist + avant-garde + luxurious, all at once) produces an incoherent result even if each word is well-executed in isolation. Pick the 2-4 words across categories below that genuinely describe one direction, then let them inform every other decision in the build.

## Visual direction

The overall point of view a design commits to. Pick one, not several:

| Term | What it actually implies |
|---|---|
| Cinematic | Dramatic lighting/contrast in imagery, letterbox-like framing, moody color grading |
| Art-directed | Every image/illustration feels curated for this product specifically, not stock |
| Editorial | Magazine-like pacing: pull quotes, generous margins, considered image placement |
| Refined | Restrained palette, precise spacing, nothing extraneous |
| Minimalist | Maximum negative space, minimum elements per view, high restraint on decoration |
| Architectural | Strong geometric structure, grid-visible layout, structural rather than organic shapes |
| High-contrast | Deliberate light/dark or scale contrast used to direct attention, not decoration |
| Gallery-quality | Imagery/content presented with museum-like framing — generous margins around focal content |

Avoid using more than 2-3 of these for one product; each pulls toward a different set of concrete decisions and they compound into incoherence rather than richness.

**Guard against the notebook look.** "Editorial," "refined," "gallery-quality," and "minimalist" are the words most often implemented as paper-and-ink: a cream ground, ledger rules, monospace log labels, hard-offset shadows. That is a banned second-wave default (see `anti-slop-reference.md`'s Notebook and Second-wave sections). Deliver these words through composition, scale, typographic hierarchy, and imagery instead — "editorial" means magazine-like pacing, not a paper stock.

## Layout

Composition choices that back a visual direction:

| Term | Concrete implementation |
|---|---|
| Asymmetric composition | A 60/40 or 70/30 split rather than centered/symmetric grids (see `ux-ui-principles-reference.md`'s Layout composition section) |
| Generous negative space | Deliberately oversized margins/padding around focal elements — not just "more whitespace," but whitespace sized to increase the perceived importance of what it surrounds |
| Oversized typography | Display headings sized well beyond a "safe" heading scale — often 25-50% larger than a typical SaaS default |
| Immersive hero section | Full-viewport-height or near-full-height hero, content and imagery both scaled to fill it deliberately |
| Full-bleed imagery | Images that run edge-to-edge with no container margin, breaking the page's normal grid intentionally |
| Editorial grid system | An asymmetric, magazine-style grid (unequal column widths) rather than a uniform 12-column grid used identically everywhere |
| Deliberate whitespace | Whitespace sized and placed to communicate grouping/hierarchy, not leftover space from a default padding scale |

## Typography

| Term | Concrete implementation |
|---|---|
| Expressive typography | A display typeface with real character (not a generic geometric sans) used at a size where its personality is visible |
| Oversized display type | See Layout's "oversized typography" — the type-scale decision that backs it |
| Restrained body typography | Body text stays quiet: one weight, one size, generous line-height — all the "expression" budget goes to display type, not body copy |
| Strong typographic hierarchy | A type scale with real ratio steps between levels (see `ux-ui-principles-reference.md`'s modular scale guidance), not five headings that are all "slightly bigger" than the last |
| Precise letter-spacing | Negative tracking on large display text, slightly positive tracking on small caption/label text — an intentional optical adjustment, not the font's untouched default |

## Motion

Cross-reference `SKILL.md`'s Animation section and `scroll-animation-reference.md` — these terms describe the *quality* of motion, not license to add more of it:

| Term | Concrete implementation |
|---|---|
| Subtle micro-interactions | Small (a few px), fast (150-250ms) responses to hover/focus/click — felt more than seen |
| Smooth scroll choreography | Scroll-triggered reveals timed so multiple elements don't all animate simultaneously — staggered by a deliberate amount, or sequenced to a scroll-driven timeline (`scroll-animation-reference.md`) |
| Elegant hover states | A hover response proportional to the element's interactivity (per `anti-slop-reference.md` — not `hover:scale-105` on every card) |
| Restrained animation | The discipline itself: most content has no animation; what animates does so with clear purpose |
| Spring-based interactions | Motion's spring easing (natural deceleration) rather than linear or basic ease-in-out — used for movement, not for simple fades |

## Atmosphere

The resulting feel — a check on the choices above, not a separate lever to pull:

| Term | How to verify it's actually present |
|---|---|
| Polished | Zero visible misalignment, inconsistent spacing, or rough edges under close inspection (see `SKILL.md`'s quality-bar reskin test) |
| Tactile | Interactive elements give clear, immediate feedback (per Motion's micro-interactions above) — nothing feels inert. Tactile is feedback, not texture: no paper grain, tape, or hard-offset shadows |
| Confident | Few, well-chosen elements per view rather than many small hedges (badges, extra labels, redundant CTAs) |
| Understated luxury | Restraint is doing more work than decoration — the "luxury" comes from what's left out, not what's added |
| Futuristic but timeless | Avoids current-trend visual tropes (see `anti-slop-reference.md`'s catalog) while still using modern technique (fluid type, real motion) |

If, after implementing the chosen visual/layout/type/motion decisions, the result doesn't actually feel like the atmosphere words chosen — that's a signal to revisit the concrete decisions, not to add more adjectives to the brief.

## Applying this in a build

1. When a brief says "premium," "high-end," or "award-winning" with no further detail, use this file to propose 2-4 specific terms across the categories above, and state the concrete decision each implies — don't proceed on the adjective alone.
2. When a PRD or design brief already specifies particular terms from this vocabulary (e.g., a `03-components.md` Foundation naming "editorial, high-contrast, restrained animation"), treat those as fixed direction — implement the concrete decisions they imply rather than re-interpreting or substituting a different direction.
3. Run the Definition of Done's reskin test (`SKILL.md`) against the result: if the chosen vocabulary was actually applied, the output should feel specific to this product, not swappable with a generic "premium SaaS" template that used the same adjectives.
