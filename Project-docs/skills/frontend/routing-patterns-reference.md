# Routing Patterns Reference

The Next.js App Router concepts a project can use, from basic to advanced, and when each one earns its place. Climb the ladder only as far as the product needs: an advanced concept with no named need is a cost (more files, more edge cases to test), not a flourish. The PRD's Routing concepts registry (Prompt 2) is the contract for what a build uses.

Pairs with `code-organization-reference.md` (where the files live), `state-management-reference.md` (search-param state), and `seo-reference.md` (metadata for dynamic routes).

## The ladder

| Level | Concept | Use it when |
|---|---|---|
| Basic | Static route + nested layout | Fixed pages sharing chrome |
| Basic | Route group `(group)` | Pages share a shell or audience; adds nothing to the URL |
| Basic | Dynamic segment `[id]` / `[slug]` | One page template serves many records |
| Basic | Per-segment `loading.tsx`, `error.tsx`, `not-found.tsx` | Every data-driven route |
| Intermediate | Catch-all `[...slug]`, optional `[[...slug]]` | Variable-depth paths (docs, CMS pages, file browsers) |
| Intermediate | `generateStaticParams` | A known, finite set of dynamic pages worth pre-rendering |
| Intermediate | `template.tsx` | A layout that must remount on every navigation (enter animation, per-page state reset) |
| Intermediate | Server Actions beside the route (`actions.ts`), route handlers (`route.ts`) | Mutations, and callers outside the app's own UI |
| Intermediate | Search-param views | Shareable filter, sort, or tab state |
| Advanced | Parallel routes `@slot` | Independent panels with their own loading and error states, or a conditionally rendered region |
| Advanced | Intercepting routes `(.)` `(..)` `(...)` | An overlay (modal, drawer) that must also have its own URL |
| Advanced | Parallel + intercepting together | A modal you can link to, refresh, and close with Back |
| Advanced | Slots with their own nested routes and layouts | Dashboards whose panels have independent sub-navigation |

Introduce concepts by phase: the MVP uses the basics, the retention phase adds intermediate ones, and an advanced concept appears only in a phase where a feature names the need for it.

## Dynamic segments

- `params` is a promise in current Next.js: `const { id } = await params`. With Cache Components on, await it in a child component behind `<Suspense>` unless `generateStaticParams` provides the values, and parse it in `_lib/params.ts` (see `server-client-data-reference.md`).
- Validate the param (Zod) and call `notFound()` when the record doesn't exist. Never render an empty shell for a missing record.
- One dynamic segment name per level; `[id]` and `[slug]` can't be siblings.
- `generateMetadata` receives the same awaited params (see `seo-reference.md`).
- Pre-render a known, finite set with `generateStaticParams`; other values render on demand. Don't use it for an unbounded set.
- Match priority is static, then dynamic, then catch-all.

## Catch-all segments

- Use only for genuinely arbitrary depth. Nested dynamic segments (`[category]/[slug]`) are clearer and type better.
- `[...slug]` does not match the parent path itself; `[[...slug]]` does.
- Resolve the slug array to a record yourself and call `notFound()` when it doesn't resolve.

## Parallel routes

- A slot is a folder named `@name`. Slots are passed as props to the layout at the same level, alongside `children`: `{ children, analytics, team }`. Put each slot next to the layout that consumes it.
- Slots don't change the URL: `@analytics/page.tsx` serves the same URL as its parent route.
- Each slot has its own `loading.tsx` and `error.tsx`, so one panel streaming or failing doesn't block the others.
- **Every slot, and `children` once slots exist, needs a `default.tsx`.** On a hard navigation (refresh, direct URL) Next.js can't recover a slot's previous state, so it renders `default.tsx` for slots that don't match the URL, and 404s if there isn't one (and a missing one can fail the build in Next.js 16). Return `null` for "nothing here", or a skeleton.
- Soft navigation (`Link`, `router.push`) keeps unmatched slots in their last state; hard navigation doesn't. Test both.
- Good fits: dashboard panels that load independently, a modal region, role-conditional regions. Poor fit: plain tabs — nested routes or search params are simpler.
- Rendering a slot conditionally by role only hides UI. Authorize inside each slot's page and data call; layouts don't re-run on every navigation.

## Intercepting routes

- The convention matches route segments, not folders: `(.)` same level, `(..)` one level up, `(..)(..)` two levels up, `(...)` from the `app` root.
- An intercept swaps in a different view only for client-side navigation. A refresh or a shared link loads the real page.
- Always ship the standalone full page the intercept stands in for.

## The modal pattern (parallel + intercepting)

```
app/
  layout.tsx                  # renders {children} and {modal}
  @modal/
    default.tsx               # returns null
    (.)photos/[id]/page.tsx   # modal version, client navigation only
  photos/[id]/page.tsx        # full page: refresh, shared link, search indexing
  page.tsx
```

- Both views render the same detail Section component; fetch the data the same way in each.
- The modal is an accessible dialog: focus trapped, Escape closes, `aria-modal`, focus returns to the trigger on close. Close with `router.back()` so Back and Forward keep working.
- The full page is the indexable canonical URL; the modal is a presentation of it.

## Choosing

- Many pages share chrome or an audience: a **route group** with its own layout.
- One page serves many records: a **dynamic segment**.
- Path depth is variable: a **catch-all**.
- Panels must load and fail independently: **parallel slots**.
- An overlay must be linkable, refresh-safe, and closable with Back: **parallel slot + intercepting route + full page**.
- Tabs inside one page with shareable state: nested routes, or **search params** — not slots unless the panels load independently.
- Anything else: plain routes.

## Anti-patterns

- Parallel or intercepting routes for a tab, or for a modal that doesn't need its own URL.
- A slot without `default.tsx`, or an intercepting route without its standalone page.
- A catch-all where nested dynamic segments would do.
- Adding a concept to showcase it. Each one must name a product need in the registry.
- Authorization that lives only in a layout or in the slot-visibility logic.

## Pre-ship audit

- [ ] Every non-basic concept in use appears in the PRD's Routing concepts registry with a stated need
- [ ] Dynamic routes await `params`, validate it, and call `notFound()` for a missing record
- [ ] Every slot, and `children`, has a `default.tsx`; tested by opening an overlay and refreshing, and by deep-linking
- [ ] Every intercepted route has its standalone full page; the modal closes with Back and Escape and traps focus
- [ ] Each slot has its own `loading.tsx` and `error.tsx`
- [ ] `generateStaticParams` is used only for finite sets
- [ ] Authorization is checked in each slot's page and data call, not only in a layout
