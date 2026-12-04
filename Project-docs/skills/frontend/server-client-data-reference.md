# Server/Client Components & Data Files Reference

How to choose between Server and Client Components, and where data fetching, uncached data, `params`, `searchParams`, `useParams`, and `useSearchParams` each live. The rules assume Cache Components is on (`cacheComponents: true` in `next.config.ts`): reads are dynamic unless marked `"use cache"`, and request-time reads need a `<Suspense>` boundary above them. With it off, request-time reads simply make the route dynamic, but the file separation below still applies.

Pairs with `conventions.md` (the server/client tree and mutation choice), `routing-patterns-reference.md` (dynamic segments), `state-management-reference.md` (URL state), and `performance-reference.md`.

## Choosing server vs client

Default to a Server Component. A file becomes a Client Component only when it needs one of these:

- state or reducers (`useState`, `useReducer`), effects, refs to the DOM
- event handlers (clicks, input, drag, keyboard)
- browser APIs (`window`, `localStorage`, `IntersectionObserver`, media queries)
- client-only libraries (charts, rich-text editors, maps, Motion)
- client hooks from React or Next.js (`useActionState`, `useOptimistic`, `useRouter`, `usePathname`, `useSearchParams`, `useParams`)

How to choose smartly:

1. **Make the leaf client, not the section.** A toggle, an input, a popover, or a dialog is the Client Component. The section around it stays a Server Component and keeps its data fetching.
2. **Pass server content through `children`.** A client wrapper (provider, dialog shell, animation island) receives server-rendered content as `children`; it never imports the server component itself.
3. **Props cross the boundary as plain data.** Pass serializable values; the only functions that cross are Server Actions.
4. **Never put `"use client"` on a page or layout** to silence an error. Find the one interactive piece and extract it.
5. **Never fetch in a client component with an effect** what a Server Component can read. Fetch on the server and pass the result down.
6. **Wrap third-party client components** in a small `"use client"` file of your own and import that wrapper, instead of promoting the caller to the client.
7. **Providers are thin client files** that take `children`; their initial values come from a server layout.
8. **Keep server-only code out of client files.** Mark modules that must never reach the browser with `import "server-only"`.

| UI need | Component type | Why |
|---|---|---|
| Static copy, headings, layout | Server | No interactivity |
| List or detail data | Server | Reads data directly; no client JS |
| Filter bar that writes the URL | Client leaf | Needs event handlers and `useSearchParams` |
| Modal or popover open state | Client leaf | Local state |
| Chart | Client leaf, data passed from a server parent | Library needs the browser |
| Form with live validation | Client leaf using a Server Action | `useActionState` / `useFormStatus` |
| Theme toggle | Client leaf | Reads and writes browser state |

## One concern per file

Each of these lives in its own file, so it can be read, tested, and cached on its own. A file never mixes fetching with parsing or with UI.

| Concern | File | Notes |
|---|---|---|
| Cached data reads | `lib/data/cached/<resource>.ts` | Server-only. Each function starts with `"use cache"`, sets `cacheLife` and `cacheTag`, takes everything as arguments |
| Uncached data reads | `lib/data/uncached/<resource>.ts` | Server-only. Per-request reads: user-specific, session-bound, real-time, or driven by search params. Callers render them inside `<Suspense>` |
| Route `params` | `app/<route>/_lib/params.ts` | Zod parse of the awaited params; calls `notFound()` when invalid. No React |
| `searchParams` | `app/<route>/_lib/search-params.ts` | Zod schema with defaults and caps (page size, sort), plus a link-builder helper. No React, no server-only, so client hooks can reuse it |
| `useParams` | `lib/hooks/use-route-params.ts` (or route-private `_components/use-<name>-params.ts`) | `"use client"`. Typed wrapper that parses with the same params schema |
| `useSearchParams` | `lib/hooks/use-search-state.ts` | `"use client"`. Reads and writes URL state through the same search-params schema |

Name reads for what they return (`getProject`, `listProjects`, `listCategories`). Mutations stay in `actions.ts` and `lib/<domain>.ts` — `lib/data/` is for reads that Server Components call.

## Wiring a page

The page renders its static shell immediately and hands the request-time promise to a child inside `<Suspense>`; the child awaits, parses, fetches, and renders.

```
app/(dashboard)/projects/
  page.tsx                  # server: shell + <Suspense> around the results
  _lib/search-params.ts     # parseSearchParams, buildSearchHref
  _components/
    projects-results.tsx    # server: awaits searchParams, parses, calls an uncached read
    projects-filters.tsx    # client leaf: writes filters through use-search-state
  [id]/
    page.tsx                # server: shell + <Suspense> around the detail
    _lib/params.ts          # parseParams returns { id } or calls notFound()
lib/
  data/cached/categories.ts     # shared, tolerates staleness
  data/uncached/projects.ts     # user-scoped, filter-driven
  hooks/use-search-state.ts     # "use client"
```

```tsx
export default function Page(props: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  return (
    <>
      <PageHeader />
      <Suspense fallback={<ProjectsSkeleton />}>
        <ProjectsResults searchParams={props.searchParams} />
      </Suspense>
    </>
  );
}

export async function ProjectsResults({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const filters = parseSearchParams(await searchParams);
  const projects = await listProjects(filters);
  return <ProjectList projects={projects} />;
}
```

## Cached vs uncached

- **Cached** (`lib/data/cached/`): shared, non-user-specific data that tolerates staleness. Use `"use cache"` with `cacheLife` and `cacheTag`, and invalidate with `revalidateTag` after the mutations that change it (see the backend skill's revalidation rules).
- **Uncached** (`lib/data/uncached/`): user-specific, session-bound, real-time, or search-driven data. Never cache per-user data by default. Always render it inside `<Suspense>` with a skeleton that matches the final layout.
- **Request data stays outside cached scope.** A `"use cache"` function must not read `cookies()`, `headers()`, `params`, or `searchParams`. Read them outside and pass the value in as an argument; it becomes part of the cache key. Use `"use cache: private"` only when the result must read cookies or headers itself, and `"use cache: remote"` only for a durable shared cache.
- **`params` without Suspense** is possible only for values pre-generated with `generateStaticParams`; otherwise pass the promise to a child inside `<Suspense>`.
- **Dedupe within a request** by wrapping a read that both a layout and a page call in React `cache()`.
- **Not in a Cache Components app:** `export const dynamic`, `revalidate`, or `fetchCache`, `unstable_cache`, `unstable_noStore`.

## Client hooks

- `useSearchParams` needs a `<Suspense>` boundary above it on any prerendered route; without one `next build` fails, and the dev server hides the error. With Cache Components on, `useParams` needs one only when a dynamic param isn't covered by `generateStaticParams` (the value isn't known until request time, so the hook suspends); static routes and fully pre-generated routes don't. Keep other URL-reading hooks (`usePathname`, `useSelectedLayoutSegment(s)`) in small leaves inside `<Suspense>` too, and follow the build error if one appears.
- On a route you intend to render per request, an alternative to `useSearchParams` is to pass the `searchParams` promise to the Client Component and unwrap it with React's `use()`, still inside `<Suspense>`.
- Put the boundary around the small leaf that reads the hook (a filter bar, an active-link marker), not around the whole page, with a fallback of the same size.
- Prefer props. When a server page has already awaited `params`, pass the value down; use `useParams` only for a deep client leaf that can't receive it.
- The URL is the source of truth for shareable state. Write it with `router.push` or `router.replace` through `use-search-state.ts`; don't mirror it into `useState`.
- Keep the hook in its own file so the component stays presentational and the parsing logic stays testable.

## Anti-patterns

- `"use client"` on a page or layout.
- Awaiting `searchParams` or `params` in the page body outside `<Suspense>` with Cache Components on, which blocks the whole route.
- Reading `params`, `searchParams`, `cookies()`, or `headers()` inside a `"use cache"` function.
- `useSearchParams` without a `<Suspense>` boundary above it.
- Fetching in a client component with `useEffect`.
- One `data.ts` that mixes cached and uncached reads, or fetching with parsing.
- Importing `lib/data/*` into a client file.
- Caching user-specific data.

## Pre-ship audit

- [ ] No `"use client"` on a page or layout; each client file is the smallest interactive leaf
- [ ] Server content reaches client wrappers through `children`; no server-only import in a client file
- [ ] Cached reads are in `lib/data/cached/` with `cacheLife` and `cacheTag`; uncached reads are in `lib/data/uncached/` and render inside `<Suspense>`
- [ ] `params` and `searchParams` are parsed in `_lib/params.ts` and `_lib/search-params.ts`, with defaults and caps
- [ ] `useParams` and `useSearchParams` live in their own hook files and sit inside `<Suspense>`
- [ ] No request data read inside a `"use cache"` function; no per-user data cached
