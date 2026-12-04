# Responsive Design Reference

Recipes, strategy patterns, and the pre-ship audit. Mobile-first always: base styles are mobile, breakpoints layer upward.

## Breakpoint decision guide

Tailwind defaults (unless the project customizes them):

| Prefix | Min-width | Design target |
|---|---|---|
| (base) | 0 | Small phones — must be usable at 360px |
| `sm:` | 640px | Large phones / small tablets |
| `md:` | 768px | Tablets |
| `lg:` | 1024px | Laptops |
| `xl:` | 1280px | Desktops |
| `2xl:` | 1536px | Wide screens — usually just `max-w-*` containment |

Rules of thumb:

- Break where the CONTENT breaks, not at every device size. Most components need 0-2 breakpoints, not 5.
- Very wide screens: don't stretch — contain with `max-w-7xl mx-auto` (or the project's container) and let whitespace grow.
- Test at 360px, 768px, 1024px minimum. 360px is the honesty check.

## Layout recipes (prefer content-driven, no media query)

### Auto-fit card grid — adapts with zero breakpoints

```tsx
<ul className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-4">
```

Cards get at least 280px, wrap automatically, stretch to fill. Use `auto-fill` instead of `auto-fit` to keep empty tracks (cards don't stretch when few).

### Wrapping toolbar / button row

```tsx
<div className="flex flex-wrap items-center gap-2">
```

Never a fixed-width flex row that overflows; `flex-wrap + gap` handles any width.

### Sidebar layout that collapses

```tsx
<div className="grid gap-6 lg:grid-cols-[240px_1fr]">
```

Mobile: single column (sidebar stacks on top or becomes a drawer — see below). Desktop: fixed sidebar + fluid main.

### Fluid display type

```tsx
<h1 className="text-[clamp(1.75rem,4vw+1rem,3rem)]">
```

`clamp(min, preferred, max)` — display headings only. Body text stays fixed: 16px minimum on mobile (below that, iOS Safari zooms on input focus and readability drops).

### Container queries — when the slot matters, not the viewport

```tsx
<div className="@container">
  <article className="@md:flex @md:gap-4">...</article>
</div>
```

Use when the same component renders in different-width slots (sidebar AND main area). Built in to Tailwind v4 (`@container`, `@md:` etc.); on legacy v3 projects add the `@tailwindcss/container-queries` plugin.

## Strategy patterns — components that must BECOME something else

Reflow isn't enough for these. Plan the mobile strategy at design time.

### Data tables → cards (or scroll with pinned column)

Option A — cards on mobile, table on desktop (best for scanning records):

```tsx
{/* Mobile: stacked definition cards */}
<ul className="space-y-3 md:hidden">
  {rows.map((r) => (
    <li key={r.id} className="rounded-md border p-4">
      <p className="font-medium">{r.name}</p>
      <dl className="mt-2 grid grid-cols-2 gap-1 text-sm text-muted-foreground">
        <dt>Status</dt><dd>{r.status}</dd>
        <dt>Updated</dt><dd>{r.updatedAt}</dd>
      </dl>
    </li>
  ))}
</ul>
{/* Desktop: real table */}
<table className="hidden w-full md:table">...</table>
```

Option B — horizontal scroll, key column visible (best for many columns / comparison):

```tsx
<div className="overflow-x-auto">
  <table className="min-w-[640px]">
    {/* first column: sticky left-0 bg-background */}
```

Choose per table: few columns + record-like → cards; many columns + comparison → scroll. Never just let a table crush to unreadable widths.

### Multi-item nav → sheet/drawer

Mobile: hamburger opening a shadcn `Sheet` with the nav list; Desktop: inline horizontal nav or persistent sidebar. Keep ONE source of truth for nav items (shared array, two renderings) so mobile/desktop never drift.

### Dialogs → full-screen or bottom sheet on mobile

Centered modals with long content fail with the keyboard open. On mobile prefer full-screen dialog or bottom sheet (`Sheet side="bottom"`); keep centered `Dialog` for short confirmations only.

### Hover-dependent UI → tap equivalents

Row actions revealed on hover, tooltips carrying required info — invisible on touch. Fix: actions always visible on mobile (or behind an explicit ⋯ menu); tooltip content available on tap or inline.

## Page-to-page: view transitions

For continuity between pages (shared headers, a list item morphing into its detail), prefer native view transitions over remount animations on every page:

```tsx
<Link href={`/projects/${p.id}`} viewTransition>...</Link>

// imperative navigation
router.push(`/projects/${id}`, { viewTransition: true });
```

Customize the pairing with `view-transition-name` in CSS. Falls back gracefully where unsupported, and honors reduced motion at the browser level. Reserve it for transitions that communicate structure — don't sprinkle it everywhere.

## Touch & input

- Touch targets ≥44×44px (`h-11` ≈ 44px); small icon buttons get padding, not smaller hitboxes
- Adequate gap between adjacent targets (`gap-2` minimum) — mis-taps are a design failure
- Inputs: `text-base` (16px) on mobile to prevent iOS zoom-on-focus
- Test forms with the on-screen keyboard open — submit button must remain reachable

## Images (next/image)

- Always set `sizes` when using `fill` or responsive widths, e.g. `sizes="(max-width: 768px) 100vw, 50vw"` — without it the browser downloads desktop-size images on phones
- Fixed aspect containers (`aspect-video` etc.) to prevent layout shift
- `priority` only for above-the-fold hero images

## Common failures catalog (the responsive "tells")

- **Desktop-first overrides:** base styles are desktop, mobile patched with `max-sm:` everywhere — *invert: base = mobile, layer up*
- **Hidden-on-mobile abuse:** `hidden lg:block` around anything inconvenient — *restructure or reprioritize; hiding is a last resort for genuinely secondary content*
- **Breakpoint confetti:** different values at every prefix (`p-2 sm:p-3 md:p-4 lg:p-5 xl:p-6`) — *usually one change suffices; content should drive breaks*
- **Fixed widths that overflow:** `w-[480px]` on cards/dialogs — *`w-full max-w-[480px]`*
- **Unbreakable strings:** long emails/URLs/ids blowing out layouts — *`break-words` or `truncate` + full value on tap/title*
- **Hover-only affordances** — *tap equivalents (see above)*
- **Stacked fixed bars** eating half a phone screen (header + subnav + banner + FAB) — *budget vertical chrome on mobile; collapse or merge*
- **Viewport-height traps:** `h-screen` clipped by mobile browser chrome — *use `min-h-dvh` (dynamic viewport units)*

## Pre-ship audit

Run at 360px, 768px, 1024px (resize devtools; 360px is mandatory):

- [ ] No horizontal scroll except intentional (carousels, opt-in table scroll)
- [ ] All text readable: no crushed headings, no overflowing strings, body ≥16px on mobile
- [ ] Every interactive element tappable: ≥44px, adequately spaced, no hover-only actions
- [ ] Tables/nav/dialogs use their mobile STRATEGY, not just reflow
- [ ] Images: `sizes` set, no layout shift while loading
- [ ] Fixed/sticky elements don't overlap content or each other
- [ ] Forms usable with on-screen keyboard open; submit reachable
- [ ] Nothing important is `hidden` on mobile without a deliberate reason
