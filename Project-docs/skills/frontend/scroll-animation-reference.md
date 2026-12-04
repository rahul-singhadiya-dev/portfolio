# Scroll-Driven Animation Reference

Apple.com-style scroll storytelling: content that pins, scales, fades, or transforms in direct response to scroll position — not a one-shot fade-in that fires once and is done. This file covers when to reach for it, the two implementation approaches, concrete recipes, and the pitfalls that make this pattern easy to overdo or get wrong.

Companion to `SKILL.md`'s Animation section and `responsive-reference.md` — scroll-driven sections still need a mobile strategy and still respect `prefers-reduced-motion`; this file is specifically about the scroll-position-linked mechanic itself.

## When to reach for this (and when not to)

Scroll-driven animation is for **signature/flagship moments**, not a general-purpose page effect (unless the PRD specifies a full-page scroll story — see below):

- **Good fit:** a product landing page's hero product shot that scales/rotates as you scroll past it; a feature walkthrough where each capability's illustration builds up in sync with scroll progress; a pinned headline that stays put while supporting copy or imagery cycles through beneath/behind it.
- **Bad fit:** dashboards, data tables, settings pages, any dense/utility screen — scroll-driven motion here fights against fast scanning and task completion. Reserve it for the 1-2 sections per flagship page that most deserve it, per the same restraint principle that governs all motion in this skill (one well-considered signature moment beats ten generic ones).
- **A one-shot scroll-triggered reveal** (fade/slide in once when a section enters the viewport) is a *different, simpler* pattern already covered by standard Motion/Tailwind entrance animation — don't reach for scroll-linked scrubbing when a one-time reveal is all the moment calls for. True scroll-driven animation means the animation's progress is *continuously* tied to scroll position (scrubbing back and forth as the user scrolls up and down), not just triggered once.

## Two implementation approaches

### 1. Native CSS scroll-driven animations (`animation-timeline`)

Browser-native, no JS, no client component boundary needed. Use this by default for straightforward transform/opacity mappings — it's cheaper (no scroll listener, compositor-driven) and keeps the component a Server Component.

**`view()` timeline** — animation progress tied to an element's position within the scrollport (good for "animate as this element enters/exits view"):

```css
.reveal {
  animation: fade-scale-in linear both;
  animation-timeline: view();
  animation-range: entry 0% cover 40%;
}

@keyframes fade-scale-in {
  from {
    opacity: 0;
    transform: scale(0.92);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
```

**`scroll()` timeline** — animation progress tied to the scroll position of a scrollable container (good for a pinned/sticky element that transforms as the whole page scrolls):

```css
.pinned-product-shot {
  position: sticky;
  top: 0;
  animation: rotate-and-scale linear both;
  animation-timeline: scroll(root); /* or scroll(nearest) for a scoped container */
}

@keyframes rotate-and-scale {
  from {
    transform: scale(0.8) rotateY(-15deg);
  }
  to {
    transform: scale(1.1) rotateY(0deg);
  }
}
```

Browser support: Chrome/Edge (114+) and other Chromium browsers support this natively; Safari and Firefox support is landing but inconsistent as of this writing — **always pair with a feature check or a JS fallback** (see Fallbacks below) rather than assuming universal support.

### 2. Motion (motion.dev) scroll hooks

Use when the effect needs cross-browser consistency today, or logic CSS timelines can't express (multi-stage sequences driven by a single scroll range, coordinating multiple elements off one scroll value, combining scroll position with other state).

```tsx
"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export function PinnedProductReveal() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"], // progress 0 -> 1 across this container's scroll range
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.85, 1.15]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <div ref={containerRef} className="relative h-[200vh]">
      <div className="sticky top-0 flex h-screen items-center justify-center">
        <motion.div style={{ scale, opacity }}>
          {/* product shot / hero visual */}
        </motion.div>
      </div>
    </div>
  );
}
```

This is a client-boundary "island" like any other Motion usage (the island pattern in `SKILL.md`'s Animation section) — keep the surrounding page a Server Component and isolate the scroll-linked logic to this leaf.

### Choosing between them

```
Is the effect a single element's transform/opacity mapped
linearly (or via simple keyframes) to scroll position?
├─ YES → native CSS animation-timeline (no JS, no client boundary)
└─ NO  → does it need to work identically today across Safari/Firefox,
         or coordinate multiple elements/stages off one scroll value?
         ├─ YES → Motion's useScroll/useTransform
         └─ NO  → still prefer CSS; ship it, add JS only if a real
                  cross-browser bug appears
```

## Common recipes

**Pinned element with content cycling behind it** (Apple's classic "sticky headline, scrolling features" pattern): wrap the pinned element in a `sticky top-0` container inside a taller parent (`h-[300vh]` or similar) so the scroll range gives the animation room to play out before the section releases.

**Horizontal-within-vertical scroll** (a sequential feature walkthrough): a horizontally-scrolling track whose horizontal position is driven by the page's vertical scroll (via `useTransform` mapping vertical `scrollYProgress` to horizontal `x`) — use sparingly, and always provide a way for touch/trackpad users to navigate normally if the hijacked-scroll feel becomes disorienting. Test this pattern specifically on mobile; scroll-jacking is one of the easiest scroll-driven techniques to get wrong on touch devices (see Pitfalls).

**Staged reveal** (copy/imagery building up across a scroll range in steps, not one fade): map `scrollYProgress` through multiple keyframe stops (`useTransform(scrollYProgress, [0, 0.33, 0.66, 1], [state0, state1, state2, state3])`) rather than a single 0-to-1 interpolation, so distinct stages read as deliberate beats rather than a continuous blur.

## Full-page scroll story (only when the PRD asks for it)

The default above is restraint. When the PRD specifies that the whole home page is a scroll-driven story (an apple.com-style page), every section gets a treatment — and the discipline gets stricter, not looser:

- **One map, one language.** Plan the page as a table before building: section, treatment, asset, scroll range, mobile treatment. All sections share one choreography language: the same easing and the same scroll-range logic.
- **One pinned stage at a time.** Never stack two pinned stages; hand off from one to the next as the page scrolls.
- **Treatments follow the content.** Pinned scale, staged reveal, parallax depth, horizontal-within-vertical, or a video-frame scrub, chosen by what the section says. A section with nothing to dramatize takes a plain reveal or none.
- **Frame sequences, per device.** One video per device: desktop and mobile are separate assets, because the frame and the scroll pacing differ. Extract about 12 frames per second, load only the sequence for the active breakpoint, preload the first frames first, and scrub with `scrollYProgress` on a canvas or by image swap. Keep each sequence inside a payload budget (guideline: about 8 MB desktop, 5 MB mobile).
- **One asset for both themes.** Don't make light and dark versions of images or video. Design them theme-neutral (mid-tone grade, soft light, edges that dissolve into the page background token) and check the key frame on both backgrounds.
- **Mobile is its own design.** Pace the scroll ranges for short, fast gestures, recompose imagery for a portrait frame, and run fewer simultaneous layers.
- **Budget the whole page.** Hold 60fps on a mid-range device across the entire scroll; if any section drops, simplify that section first.
- **Fallbacks stay mandatory.** `prefers-reduced-motion` gets a static poster per section, and content stays readable and focusable at every scroll position.

## Fallbacks & accessibility (mandatory)

- **`prefers-reduced-motion`:** every scroll-driven section needs a static or simply-faded fallback. For CSS: wrap the `animation-timeline` rule in `@media (prefers-reduced-motion: no-preference)` so reduced-motion users get the element in its resting/final state with no scroll-linked motion at all. For Motion: check `useReducedMotion()` and skip the `useTransform` mapping (render the final-state styles directly) when true.
- **Browser support fallback (CSS approach):** use `@supports (animation-timeline: scroll())` to scope the scroll-linked rule; outside that block, the element should render in a reasonable static or simply-animated (one-shot) state — never broken or invisible.
- **Keyboard/screen-reader users:** scroll-driven visual effects should be purely decorative from an accessibility-tree perspective — the underlying content must be fully readable and navigable via keyboard/screen reader regardless of scroll position or animation state. Never gate content's presence in the DOM on scroll animation state.

## Pitfalls

- **Scroll-jacking that fights the user.** Intercepting scroll to force a different rate/direction than the user's input (common in horizontal-within-vertical patterns) can feel broken rather than premium if overdone — test with real trackpad/touch/wheel input, not just a slow deliberate scroll.
- **Layout shift from pinned elements.** A `position: sticky` or `fixed` element needs its surrounding container sized correctly (explicit height, e.g. `h-[200vh]`) so the page's total scroll height doesn't jump as content loads — reserve the space up front (same CLS discipline as `performance-reference.md`).
- **Overusing it past the signature moment.** If every section on a page pins and scrubs, none of them read as special — this is the scroll-driven equivalent of "everything animates on mount" from `anti-slop-reference.md`. One, maybe two moments per flagship page. A PRD-specified full-page story is the exception, and it works only with one choreography language and one pinned stage at a time (see above).
- **Performance on long/heavy scroll-linked sections.** Prefer animating `transform`/`opacity` only (compositor-friendly, same rule as all motion in this skill) — scroll-linked animations that touch layout-triggering properties (`width`, `top`, `margin`) will visibly jank.
- **Testing only at default scroll speed.** Fast, flick-scroll behavior (especially on trackpads/touch) can make a carefully-tuned scroll range feel abrupt or skip stages entirely — test at multiple scroll speeds, not just a slow careful scroll during development.
- **Forgetting the mobile experience entirely.** A desktop-tuned scroll range (e.g., a `300vh` container sized for a 1440px viewport's scroll feel) can feel wildly different on a phone's shorter, faster scroll gestures — verify the pacing at mobile viewport widths specifically, not just responsive layout correctness.

## Pre-ship audit

- [ ] Every scroll-driven section is a genuine signature moment (1-2 per flagship page), not applied broadly; the exception is a PRD-specified full-page scroll story, where every home section has a stated treatment from its story map
- [ ] `prefers-reduced-motion` fallback renders correctly (static/final state, no scroll-linked motion)
- [ ] CSS-based scroll-timelines are scoped with `@supports` and degrade reasonably outside Chromium
- [ ] No layout shift from pinned/sticky containers — heights reserved explicitly
- [ ] Only `transform`/`opacity` are scroll-linked (no layout-triggering properties)
- [ ] Tested at multiple scroll speeds (slow deliberate scroll AND fast flick/trackpad)
- [ ] Tested specifically at mobile viewport width — pacing re-verified, not assumed from desktop
- [ ] All underlying content remains keyboard/screen-reader accessible regardless of scroll/animation state
