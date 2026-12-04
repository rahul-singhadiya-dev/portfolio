# Frontend Conventions Reference

Defaults for new projects. Existing project conventions always win over these.

For file naming, size triggers, module boundaries, the promotion rule, and cleanup, see `code-organization-reference.md`. For the full server/client rules and where data fetching, uncached data, `params`, `searchParams`, `useParams`, and `useSearchParams` each live, see `server-client-data-reference.md`.

## Folder structure

```
app/
  layout.tsx                     # single root layout (server): <html>, <body>, fonts, theme provider
  (group)/                       # route group: organizes files + scopes a shared layout; adds nothing to the URL
    layout.tsx                   # the group's Template/Layout (e.g. (marketing), (auth), (dashboard))
    _components/                 # components shared by this group's routes
    <route>/
      page.tsx
      loading.tsx                # route-level loading UI
      error.tsx                  # route-level error UI ("use client" + reset())
      _components/               # page-specific components (underscore = not a route)
      _lib/                      # route-private non-UI code: params.ts, search-params.ts
components/
  ui/                            # shadcn primitives — extend via wrappers, don't casually edit
  <shared-component>.tsx         # components used across routes
lib/
  schemas/                       # Zod schemas SHARED with the backend (one source of truth)
  utils.ts                       # cn() etc.
  data/cached/<resource>.ts      # server-only reads: "use cache" + cacheLife + cacheTag
  data/uncached/<resource>.ts    # server-only request-time reads; callers wrap in <Suspense>
  hooks/                         # "use client": use-search-state.ts (useSearchParams), use-route-params.ts (useParams)
```

## Server/client decision tree

```
Does the component need state, effects, event handlers,
browser APIs, or Framer Motion?
├─ NO  → Server Component (default — no directive needed)
└─ YES → Can the interactive part be extracted into a smaller leaf?
         ├─ YES → extract leaf with "use client", parent stays server
         └─ NO  → "use client" on this component (never on page/layout
                  just to enable a child's interactivity)
```

Remember: a client component can receive Server Components as `children` —
use this to animate or wrap server-rendered content (the Motion island pattern).

## Mutation choice

```
Does the mutation need optimistic UI, multi-step client state,
or rich interaction mid-flight?
├─ NO  → Server Action ("use server") + useActionState/useFormStatus
│        (the action validates with the shared Zod schema from lib/schemas/)
└─ YES → client component: react-hook-form + Zod against a route handler
         (zodResolver + the shared schema), useOptimistic for instant feedback
```

After any mutation, `router.refresh()` (or the action's redirect) so server
pages re-render with fresh data — never manage a client cache by hand.

## Naming

- Components: PascalCase export, kebab-case file (`ProjectCard` in `project-card.tsx`)
- Route folders: kebab-case (`app/team-members/`)
- Private folders: `_components/`, `_lib/` (underscore prefix opts out of routing)
- Shared Zod schemas: `lib/schemas/<resource>.ts`, named `<action><Resource>Schema`

## shadcn/ui theming

- Theme through CSS variables — change tokens once, every component follows.
  In Tailwind v4 these live in the `@theme` block in `globals.css`:

  ```css
  @theme {
    --color-primary: oklch(0.6 0.18 250);
    --radius-lg: 0.5rem;
  }
  ```

  (Legacy v3 projects: `:root` variables mapped via `tailwind.config.js`.)
- Variants via `cva` in the component file — don't scatter conditional class
  strings at call sites
- Extend primitives by wrapping (`components/confirm-dialog.tsx` wraps Dialog),
  not by editing `components/ui/` in place — edits there are lost on re-generation
- Don't fight shadcn styles with contradictory inline utilities; change the
  variant or the token instead

## The 3-states rule

Every view that renders data must handle:

| State | Mechanism |
|---|---|
| Loading | `loading.tsx`, or `<Suspense>` with a skeleton that matches final layout |
| Empty | A designed empty state: what belongs here + how to add it (never a blank div or "Nothing here!") |
| Error | `error.tsx` with a retry via `reset()`, or inline error UI for partial failures |

## Accessibility checklist (run on every component)

- [ ] Semantic elements: `button` for actions, `a` for navigation, `nav`/`main`/`header` landmarks
- [ ] Every input has an associated `<Label htmlFor>`; errors use `role="alert"` and `aria-invalid`
- [ ] Images: meaningful `alt`, or `alt=""` if decorative
- [ ] Focus visible (don't remove outlines without replacement); tab order follows visual order
- [ ] Interactive targets reachable and operable by keyboard alone
- [ ] Motion respects `prefers-reduced-motion` (`useReducedMotion`)
- [ ] Color is never the only signal (pair with icon/text)

## Motion checklist

- [ ] Is this animation purposeful (entrance/exit, feedback, continuity)? If decorative — cut it
- [ ] Could Tailwind transitions do it without a client boundary? Prefer that
- [ ] Duration 150–400ms; spring for movement, ease for fades
- [ ] Animating `transform`/`opacity` only (unless deliberate layout animation)
- [ ] Reduced-motion fallback in place

## Next.js 16 notes

- `params` and `searchParams` are async in Server Components, layouts, and
  route handlers — `await` them before use.
- Server Actions are the default for form mutations; reserve route handlers
  for external/webhook APIs that genuinely need them. After mutations,
  `revalidateTag`/`revalidatePath` so cached reads stay fresh.
- Turbopack is the default bundler; webpack is deprecated. Config lives in
  `next.config.ts` — don't add webpack-specific plugins.
- Auth/redirect logic at the edge lives in `proxy.ts` (`middleware.ts` is the
  legacy filename — rename it if you find one).
- Cache Components: opt in to caching per route/component with `"use cache"`
  and tune with `cacheLife`/`cacheTag` from `next/cache`. Cache what is
  genuinely reusable; don't cache user-scoped data by default.
- View transitions are stable: `viewTransition` on `Link`/`router.push` for
  page-to-page continuity (see `responsive-reference.md`).
- If the project enables the React Compiler, don't hand-add
  `useMemo`/`useCallback`/`memo` — the compiler owns memoization.
