# Performance Reference

Award-winning UI includes how it *feels* to use, not just how it looks. A beautiful page that takes 4 seconds to become interactive or jumps around while loading doesn't clear the quality bar in `SKILL.md`. This file covers loading strategy, bundle discipline, and the metrics to check before shipping.

## Core Web Vitals targets

| Metric | Good | What it measures |
|---|---|---|
| LCP (Largest Contentful Paint) | ≤2.5s | Time until the main content is visible |
| INP (Interaction to Next Paint) | ≤200ms | Responsiveness to user interaction |
| CLS (Cumulative Layout Shift) | ≤0.1 | Visual stability — nothing jumps as it loads |

Treat these as a pre-ship check, not an afterthought — most violations come from decisions made during the build (unoptimized images, layout without reserved space, unnecessary client JS), not from something fixable in a final pass.

## Rendering strategy

- Server Components by default (per `SKILL.md`'s hard rules) — this is already the biggest performance lever available: zero client JS for anything that doesn't need interactivity.
- Stream with `<Suspense>` around slow data fetches so the shell and fast content paint immediately while slow parts load in — one boundary per slow section, not one around the whole page.
- Use Cache Components (`"use cache"` + `cacheLife`/`cacheTag`) for genuinely reusable, non-user-scoped data (per `SKILL.md`'s Stack section) — don't cache per-user data by default, but don't skip caching for shared content either.

## Code splitting

- `next/dynamic` for below-the-fold or conditionally-rendered heavy client components (a rich text editor, a chart library, a modal's contents) so their JS doesn't block initial load:

```tsx
import dynamic from "next/dynamic";

const ChartPanel = dynamic(() => import("./chart-panel"), {
  loading: () => <ChartSkeleton />,
  ssr: false, // only if the component genuinely can't render server-side
});
```

- Don't wrap everything in `dynamic()` reflexively — it adds a loading state and a network waterfall step. Reserve it for components that are (a) genuinely heavy (large third-party library) and (b) not needed for the initial paint.
- Route-level code splitting is automatic in App Router — no action needed beyond keeping route segments focused.

## Images

- Always `next/image`, always set `sizes` when using `fill` or responsive widths (per `conventions.md`/`responsive-reference.md`) — without it, phones download desktop-size images.
- `priority` only on the actual LCP element (usually the hero image) — marking multiple images `priority` defeats the purpose and competes for bandwidth on initial load.
- Fixed aspect-ratio containers (`aspect-video`, `aspect-square`, or explicit `width`/`height`) to reserve space and prevent CLS — never let an image pop in and shift content below it.
- Serve modern formats via `next/image`'s automatic AVIF/WebP negotiation — don't hand-roll `<picture>` fallbacks unless there's a specific reason to.

## Fonts

- `next/font` (not a `<link>` to Google Fonts or a manual `@font-face` unless self-hosting something `next/font` doesn't cover) — it self-hosts and inlines font-display automatically, avoiding a render-blocking external request.
- Limit to 1-2 font families with 2-3 weights each; each additional weight/family is another file to load. A large type scale can usually be achieved with size/tracking variation on fewer weights.
- `display: "swap"` (next/font's default) so text renders in a fallback font rather than staying invisible while the webfont loads — accept the brief reflow rather than a longer invisible-text period.

## Bundle discipline

- Check bundle impact before adding a dependency — a date-formatting or utility need is often better solved with a small hand-written function than a full library import. Prefer libraries already in the project's stack (per `SKILL.md`) over introducing a new one for a one-off need.
- Import only what's used from icon/utility libraries (`import { ArrowRight } from "lucide-react"`, not a barrel import of the whole set) — most modern bundlers tree-shake this automatically, but avoid patterns that defeat tree-shaking (re-exporting an entire library through a single barrel file you then import from).
- Avoid moment.js-style heavy date libraries; prefer `date-fns` (tree-shakeable, import only the functions used) or the native `Intl` APIs for formatting.

## Layout stability (CLS)

- Reserve space for anything that loads asynchronously: images (aspect-ratio), ads/embeds (fixed dimensions), web fonts (font-display: swap accepts the reflow but keep fallback metrics close via `next/font`'s automatic fallback adjustment).
- Skeleton loaders should match the final layout's dimensions exactly (per the 3-states rule in `conventions.md`) — a skeleton that's a different size than the loaded content causes a shift the moment real content arrives.
- Avoid inserting content above existing content (e.g., a banner that appears above the header after load) without reserving its space up front.

## Interaction responsiveness (INP)

- Keep event handlers fast; if a click triggers expensive work, defer the non-essential part (`startTransition` for non-urgent state updates that shouldn't block the interaction's visual feedback).
- Avoid large synchronous computations on the main thread in response to input — paginate, virtualize, or debounce where the data size could grow (search-as-you-type, large list filtering).
- `useOptimistic` (see `state-management-reference.md`) for mutations, so the UI responds instantly rather than waiting on the network round-trip.

## Pre-ship performance audit

- [ ] Run Lighthouse (or `next build` + a production server) and check LCP/INP/CLS against the targets above
- [ ] No `priority` on more than one image per page
- [ ] Every async image has a reserved aspect ratio / fixed dimensions
- [ ] Heavy, below-the-fold, or conditional client components are behind `next/dynamic`
- [ ] Fonts loaded via `next/font`, limited to 1-2 families
- [ ] No new dependency added for a need a small utility function would cover
- [ ] Skeletons match final content dimensions (no shift on load)
- [ ] Client bundle for the route hasn't ballooned from an avoidable full-library import
