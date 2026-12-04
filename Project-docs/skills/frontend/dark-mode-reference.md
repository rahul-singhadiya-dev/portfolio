# Dark Mode Reference

Dark mode is a separate design pass, not an inverted filter. Naive `invert()` or blanket color-swap approaches break elevation, contrast, and image treatment. This file covers the recipes and the pre-ship audit; token *values* themselves are defined in the project's design system (`@theme` block or the PRD's Design Tokens table) — this file is about how to use them correctly.

## Core principle: elevation via lightness, not shadow

In light mode, elevation (a card above the page, a modal above a card) is often communicated with shadow. In dark mode, shadow barely reads against a dark background — elevation instead comes from surfaces getting *lighter* as they rise:

```
background   (darkest — the page)
  surface      (card, slightly lighter)
    surface-2    (nested card / popover, lighter still)
      surface-3    (dropdown / tooltip, lightest surface)
```

Each token should be a distinct, visible step — not a 2% lightness bump that's invisible on most monitors. Keep shadows in dark mode subtle-to-none; let surface lightness do the elevation work.

## Token pairing pattern

Every color token that has any perceptual weight should be defined as a light/dark pair, not computed at runtime with an opacity trick:

```css
@theme {
  --color-background: oklch(0.99 0 0);
  --color-surface: oklch(0.97 0 0);
  --color-border: oklch(0.9 0 0);
  --color-foreground: oklch(0.15 0 0);
}

@media (prefers-color-scheme: dark) {
  @theme {
    --color-background: oklch(0.16 0 0);
    --color-surface: oklch(0.21 0 0);
    --color-border: oklch(0.32 0 0);
    --color-foreground: oklch(0.95 0 0);
  }
}
```

(Or the shadcn convention: `.dark { --background: ...; }` class-based toggling if the project needs a manual light/dark switch rather than only following OS preference.) Never derive a dark value by applying `opacity` or `invert` to the light value at the component level — define the actual color per mode.

## Common breakage points

- **Pure black backgrounds (`#000`)** — harsh, causes halation/glow around light text on OLED and LCD alike. Use a dark gray (e.g., `oklch(0.16 0 0)` / `#18181b`-ish) instead of true black.
- **Pure white text on dark (`#fff`)** — same problem in reverse; slightly off-white (e.g., `oklch(0.95 0 0)`) is more comfortable for extended reading.
- **Images/screenshots with white/transparent backgrounds** — a screenshot of a light-mode UI dropped into a dark-mode page looks broken. Provide a dark-mode variant, add a subtle contained background/border around the image so the edge is intentional, or use an image that's chrome-free.
- **Brand color unchanged across modes** — a saturated brand blue that works on white can be too intense or vibrate against a dark background. Desaturate or lighten brand accent colors slightly for dark mode rather than reusing the exact light-mode hue/chroma.
- **Semantic colors (success/warning/danger) losing contrast** — a light green that has 4.5:1 contrast on white often fails contrast on a dark surface. Each semantic color needs its own dark-mode value re-checked for contrast, not just an assumed inverse.
- **Borders disappearing** — a light-mode border color (e.g., light gray) can become invisible against a dark surface of similar lightness. Border tokens need deliberate dark-mode contrast against their adjacent surface, not a straight carry-over.
- **Focus rings and outlines** — must remain clearly visible against dark surfaces; a focus ring color tuned for light backgrounds can wash out.
- **Code blocks / syntax highlighting** — often hardcoded to a light theme separately from the rest of the token system; needs its own dark variant.

## Toggle implementation

- Prefer a three-way toggle (Light / Dark / System) over a binary one — respects users who want to follow OS preference by default.
- Persist the user's explicit choice (not just relying on `prefers-color-scheme` alone) if the project has a user-facing toggle — a chosen preference should survive a session.
- Avoid a flash of the wrong theme on load: set the theme class/attribute on `<html>` before hydration (a small inline script in `<head>`, or the framework's theme-provider pattern) rather than toggling after mount.
- Respect `prefers-reduced-motion` when animating the mode transition itself — a jarring cross-fade or color animation on toggle can be disorienting; keep it instant or very short.

## Pre-ship dark mode audit

Toggle to dark mode and check every page/section built in this session:

- [ ] No pure `#000` background or pure `#fff` text
- [ ] Every surface level (background/card/popover/dropdown) is visibly distinct from the one below it
- [ ] All text meets WCAG AA contrast against its actual background in dark mode (recheck — don't assume light-mode contrast numbers carry over)
- [ ] Borders are visible against their adjacent surfaces
- [ ] Semantic colors (success/warning/danger/info) individually re-checked for contrast, not just inverted
- [ ] Brand/accent color doesn't feel oversaturated or vibrate against the dark background
- [ ] Images/screenshots either have a dark-mode variant or a contained, intentional edge treatment
- [ ] Focus states and interactive affordances (hover/active) remain clearly visible
- [ ] No flash of light-mode content before dark mode applies on page load
- [ ] Shadows are subtle-to-absent; elevation reads primarily through surface lightness
