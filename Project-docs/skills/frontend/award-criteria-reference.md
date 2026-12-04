# Award-Winning Design Reference

What "award-winning" actually means when a jury scores a site, and how to hold a build to that bar. Awwwards publishes its rubric: **Design 40%, Usability 30%, Creativity 20%, Content 10%.** Other programs (CSS Design Awards, The FWA) weigh the same ideas under different names — UI, UX, innovation, interaction. Read the weights plainly: Design and Usability together are 70% of the score. Award quality is mostly flawless fundamentals plus one genuinely original idea, not a pile of effects.

This is a quality bar for self-audit, not a promise of an award — juries are human and subjective, and no self-score can predict one. When using award galleries for inspiration, study principles (concept, structure, motion pacing), never visuals; the reskin test in `SKILL.md` still applies.

## The four criteria in this skill

| Criterion | Weight | What jurors reward | Where the skill covers it |
|---|---|---|---|
| Design | 40% | Hierarchy, composition, typography, colour, imagery, white space, craft of motion | `ux-ui-principles-reference.md`, `premium-design-vocabulary-reference.md`, `anti-slop-reference.md`, `dark-mode-reference.md` |
| Usability | 30% | Ease of use, navigation, responsiveness, speed, accessibility, mobile parity | `responsive-reference.md`, `performance-reference.md`, `conventions.md` (a11y), `seo-reference.md` |
| Creativity | 20% | A genuinely original idea; memorable moments; not a template | The reskin test, `scroll-animation-reference.md`, "Concept first" below |
| Content | 10% | Real copy, real imagery, storytelling, relevance | The copywriting and placeholder rules in `anti-slop-reference.md` |

A site that is dazzling and unusable does not win. Never trade Usability or Design points for Creativity points.

## Where entries leak points

- **Jank.** A hero animation that drops below 60fps costs more Usability than it earns in Creativity. Animate `transform`/`opacity` only, budget the heavy media, and test on a mid-range device, not the build machine.
- **Placeholder content.** Lorem ipsum, stock-grade imagery, and invented numbers drain Content and undercut the design.
- **Ignored accessibility.** Missing focus states and no `prefers-reduced-motion` fallback are visible, easy Usability losses.
- **Desktop-only polish.** Mobile gets the same craft: touch targets, pacing of scroll sequences, and layout strategy (see `responsive-reference.md`), not a shrunken desktop.
- **Slow first load.** Heavy hero video or frame sequences push LCP past target; set a budget and preload deliberately.
- **Effects without a concept.** Motion that doesn't serve the idea reads as decoration.
- **Template look.** Anything that survives a find-and-replace onto a competitor's site has no Creativity to score.
- **Uneven craft.** A superb hero over default inner pages, a stock 404, or blank empty states. Jurors open more than the home page.

## Concept, then signature, then details

1. **Concept sentence.** Before designing anything, write one sentence on what this site should feel like and why — derived from what the product is made of (its data, materials, vernacular), not from a mood word. Every later decision is checked against it.
2. **One or two signature moments.** Name them up front, per flagship page (see `scroll-animation-reference.md` for the pinned/scrubbed technique). One considered moment outscores ten generic ones. A PRD-specified full-page scroll story is the exception: then every home section has a stated treatment.
3. **Details pass.** The loading experience; hover, focus, and active states; page-to-page continuity (`viewTransition`); form micro-copy; designed 404, empty, and error states; favicon and share image; dark-mode parity.
4. **Restraint pass.** Remove whatever doesn't serve the concept. Cutting is cheaper than polishing.

## Self-score before calling it done

Score each criterion 1-10 with one line of evidence, then fix the lowest first. Report it as:

| Criterion | Score | Evidence | Fix |
|---|---|---|---|
| Design | | | |
| Usability | | | |
| Creativity | | | |
| Content | | | |

This skill's bar: **no criterion below 7 before declaring a page or flow done**, and Design and Usability get the most scrutiny because they carry 70%. A score with no evidence line doesn't count. If a criterion can't reach 7 within scope, say which and why instead of rounding up.

## Pre-ship checklist

- [ ] A one-sentence concept exists and the design traces to it
- [ ] Signature moments are named (at most 1-2 per flagship page, unless the PRD specifies a full-page scroll story) and each has a reduced-motion fallback
- [ ] Hero and scroll animations hold 60fps on a mid-range device; LCP, INP, and CLS meet `performance-reference.md` targets
- [ ] Mobile is checked at 360px with the same craft as desktop
- [ ] No placeholder copy, stock-grade imagery, or invented figures anywhere
- [ ] Inner pages, 404, empty, and error states are designed, not defaults
- [ ] Focus states, keyboard operation, and `prefers-reduced-motion` all work
- [ ] The scorecard above is filled in with evidence and no criterion is below 7
