# Code Organization & File Management Reference

How files are laid out, named, split, moved, and cleaned up in a Next.js App Router project. Applies to both the frontend and backend skills — an identical copy ships in each so either skill works standalone (if you edit one copy, edit both). Existing project conventions always win over these defaults; `conventions.md` defines the folder structure, this file defines everything around it: naming, size triggers, module boundaries, promotion, and cleanup.

Nothing here assumes a particular version-control workflow. If the PRD provides `06-file-structure.md`, that planned tree is the project's convention: build exactly those paths and flag any needed file it omits.

## Principles

1. **A path should tell you what the file is.** Someone who has never seen the project should be able to guess where a route handler, a shared schema, or a section component lives.
2. **One reason to change per file.** If a file would need editing for two unrelated reasons, it is two files.
3. **Colocate by feature, share by promotion.** New code starts private next to its only consumer and moves up only when a second consumer appears.
4. **Reuse before create.** Search for an existing file, helper, schema, or component before adding one.
5. **Delete, don't hoard.** Dead code, copies, and scratch files are removed, not commented out or renamed.

## Canonical layout

```
app/
  layout.tsx                      # single root layout: <html>, <body>, fonts, theme provider
  globals.css                     # design tokens: @theme (light + dark)
  not-found.tsx  error.tsx        # global fallbacks
  (marketing)/                    # ROUTE GROUP: public site — organizes files, adds nothing to the URL
    layout.tsx                    # Template/Layout: header + footer
    page.tsx                      # Page/View  ->  /
    pricing/page.tsx              # /pricing
    _components/                  # components shared by this group's routes
  (auth)/                         # ROUTE GROUP: minimal shell
    layout.tsx
    login/page.tsx                # /login
  (dashboard)/                    # ROUTE GROUP: authenticated product shell
    layout.tsx                    # Template/Layout: sidebar + top bar
    _components/                  # group chrome (mobile-nav, user-menu)
    dashboard/                    # /dashboard
      page.tsx                    # Page/View
      loading.tsx  error.tsx
      actions.ts                  # Server Actions for this route ("use server")
      _lib/                       # route-private non-UI code: params.ts, search-params.ts
      _components/                # Sections/Blocks + route-private components (underscore = not a route)
        <section>.tsx
        <component>.test.tsx      # tests sit beside the code they test
    projects/[id]/page.tsx        # /projects/:id
  api/
    auth/[...nextauth]/route.ts
    <resource>/route.ts           # collection: GET (list), POST (create)
    <resource>/[id]/route.ts      # item: GET, PATCH, DELETE
    webhooks/<provider>/route.ts
auth.ts
proxy.ts
components/
  ui/                             # shadcn primitives — wrap, don't edit in place
  <component>.tsx                 # UI Components used by 2+ routes
  <component>/                    # only when a component has Sub-components/Elements worth separate files
lib/
  prisma.ts  auth-helpers.ts  api.ts  rate-limit.ts
  schemas/<resource>.ts           # Zod schemas shared by client and server
  data/cached/<resource>.ts       # server-only reads: "use cache" + cacheLife + cacheTag
  data/uncached/<resource>.ts     # server-only request-time reads; callers wrap in <Suspense>
  hooks/use-<name>.ts             # shared client hooks: use-search-state.ts, use-route-params.ts
  <domain>.ts                     # business logic too big for a handler
  utils.ts
prisma/
  schema.prisma  seed.ts  migrations/
public/
  home-sequence/  images/         # grouped by purpose; home-sequence/ holds desktop/ and mobile/ frame sets
README.md  .env.example           # the only docs/config templates the build creates
```

## Route groups: how pages are organized

Use a route group — a folder wrapped in parentheses, like `(marketing)` — for every set of pages that shares a shell or an audience. The folder organizes files and can scope a shared layout, and it is omitted from the URL (`(dashboard)/dashboard/page.tsx` serves `/dashboard`).

1. **One group per shell or audience, named for what it is.** `(marketing)` public site, `(auth)` sign-in/up/reset with a minimal shell, `(dashboard)` or `(app)` the authenticated product, `(admin)` staff tooling only if it has its own shell. Introduce each name once (they are the PRD's Template names) and reuse it.
2. **One `layout.tsx` per group is the Template/Layout** — nav placement, content width, sidebar. Group-level chrome (mobile nav, user menu) lives in that group's `_components/`.
3. **Groups never change the URL, so check for collisions.** Two groups can't serve the same path: `(marketing)/about` and `(auth)/about` both resolve to `/about` and Next.js errors. Scan the PRD's route list for duplicates before creating groups.
4. **Keep one root layout.** `app/layout.tsx` owns `<html>`, `<body>`, fonts, and the theme provider; groups supply per-section layouts inside it. Use multiple root layouts (no top-level layout; each group layout supplies its own `<html>`/`<body>`) only when sections truly need different documents — navigating between root layouts causes a full page load, and the home route must then live inside a group (`app/(marketing)/page.tsx`).
5. **A group is an organization boundary, not a security boundary.** A layout isn't re-run on every client navigation, so a redirect there can't be the only check. Verify the session where data is read or written — the page, a Server Action, or a route handler (see the backend skill's auth rules).
6. **Don't over-group.** Two to five groups is normal. A group with one route and no distinct layout isn't earning its folder, and grouping by feature with no shared layout is just a plain route folder. Nest groups only for a real sub-shell.
7. **API routes stay flat.** `app/api/<resource>/route.ts` is organized by resource, not grouped; route groups are for page routes.

Other routing folders sit beside the layout that consumes them: dynamic segments are folders named `[id]` or `[slug]`, parallel slots are `@name` folders, and intercepting routes use `(.)`-style prefixes (see the frontend skill's routing reference for when each is warranted).

Private code follows the same nesting: route-specific pieces stay in that route's `_components/`, pieces shared by several routes in one group go in the group's `_components/`, and anything used across groups goes in `components/`.

## Atomic Design levels → where they live

| Level | Location |
|---|---|
| Design Token | `app/globals.css` `@theme` block (plus the tokens JSON from the design system) |
| Sub-component / Element | Inside its component's file, or `components/<component>/` when it earns its own file |
| UI Component | `components/<component>.tsx` (shared) or `app/<route>/_components/` (route-private) |
| Section / Block | `app/<route>/_components/<section>.tsx` |
| Template / Layout | `app/(group)/layout.tsx` — one per route group, its chrome in the group's `_components/` |
| Page / View | `app/<route>/page.tsx` |

Component names come from the PRD's registry — promotion and moves never rename them.

## Naming

| Thing | Convention |
|---|---|
| Files and folders | kebab-case (`project-card.tsx`, `team-members/`) |
| Components | PascalCase export in a kebab-case file (`ProjectCard` in `project-card.tsx`) |
| Hooks | `use-<name>.ts`, exported as `use<Name>` |
| Zod schemas | `lib/schemas/<resource>.ts`, named `<action><Resource>Schema` |
| API routes | plural resource nouns (`/api/team-members`) |
| Tests | `<name>.test.ts` / `<name>.test.tsx`, beside the source |
| Assets | lowercase kebab-case; sequence frames zero-padded (`home-desktop-001.jpg`) |

**Never:** `utils2.ts`, `helpers.ts`, `misc.ts`, `common.ts`, `new-`/`final-`/`copy-` prefixes, or version suffixes. A file named after what it holds (`format-currency.ts`) beats one named after a bucket (`helpers.ts`). **Avoid barrel files** (`index.ts` re-exporting a folder) in app code — they hide where things live, invite circular imports, and can pull unneeded code into client bundles. Import from the real file.

## Data, params, and search-param files

Each concern has its own file, so it can be read, tested, and cached on its own. A file never mixes fetching with parsing or with UI.

| Concern | File |
|---|---|
| Cached reads | `lib/data/cached/<resource>.ts` — server-only; `"use cache"`, `cacheLife`, `cacheTag`; inputs are arguments |
| Uncached reads | `lib/data/uncached/<resource>.ts` — server-only; per-request; callers render inside `<Suspense>` |
| Route params | `app/<route>/_lib/params.ts` — Zod parse of the awaited params; `notFound()` when invalid |
| `searchParams` | `app/<route>/_lib/search-params.ts` — Zod schema with defaults and caps, plus a link builder; no React |
| `useParams` | `lib/hooks/use-route-params.ts` — `"use client"`; typed wrapper using the same params schema |
| `useSearchParams` | `lib/hooks/use-search-state.ts` — `"use client"`; reads and writes URL state through the search-params schema |

`lib/data/` holds the reads Server Components call; mutations and business logic stay in `actions.ts` and `lib/<domain>.ts`. Name reads for what they return (`getProject`, `listProjects`). The frontend skill's server/client reference explains when each applies.

## Decomposition: small pages, small functions

- **Pages are compositions.** `page.tsx` fetches (or receives) data and arranges Section/Block components; every section is its own file in `_components/`. A page that is more than a list of sections has logic that belongs elsewhere.
- **Components do one job.** A component that renders a header, a list, and a form is three components. Extract Sub-components/Elements when a split trigger trips, and move stateful logic into a hook (`use-<name>.ts`) so the component stays presentational.
- **Functions do one thing.** One reason to change, one level of abstraction, roughly 50 lines at most, named for what it does (`calculateInvoiceTotal`, not `process`). Keep side effects (database, network, redirects) at the edges and the logic between them in small pure functions that are easy to unit test.
- **Handlers and actions orchestrate.** A route handler or Server Action reads: validate, authorize, call a domain function, respond. The domain functions live in `lib/<domain>.ts` and are themselves built from smaller functions.
- **Extract instead of commenting.** This project writes no explanatory comments, so a block that needs explaining becomes a function whose name is the explanation.
- **Shape:** more than three parameters becomes one typed object; deep nesting (three or more levels) becomes early returns or an extracted function.
- **Don't over-split.** Extract when a piece has its own name, is reused, or is testable on its own — not to hit a line count. A 30-line component that reads clearly stays whole.

## Size and shape: split triggers

These are triggers to look closer, not hard limits. When one trips, ask "does this file now have two reasons to change?"

| Trigger | Action |
|---|---|
| Component file over ~200 lines | Extract Sub-components/Elements |
| Function over ~50 lines or 3+ nesting levels | Extract named helpers |
| Route handler over ~80 lines | Move business logic to `lib/<domain>.ts` |
| File exports more than one public component | One component per file (tiny private helpers may stay) |
| Folder with more than ~12 files | Group by feature into subfolders |
| `lib/` accumulating unrelated flat files | Group by domain (`lib/billing/`, `lib/projects/`) |

## Module boundaries

- **Dependency direction:** `app/` → `components/` → `lib/`. `lib/` never imports from `app/` or `components/`; `components/ui/` never imports feature code.
- **Server/client wall:** add `import "server-only"` to modules that must never reach the browser (`lib/prisma.ts`, `lib/auth-helpers.ts`, anything reading secrets). Client components may import only other client-safe components, `lib/schemas/*`, types, and `lib/utils.ts`.
- **Private means private:** nothing outside a route imports from that route's `_components/`. If something else needs it, promote it first.
- **Imports:** use the `@/` alias across folders; relative paths only within the same folder or feature.
- **No circular imports.** If two modules need each other, extract the shared part into a third.

## Colocation and promotion

1. Start private: a new component goes in `app/<route>/_components/`, a new helper next to its caller.
2. **Promote on the second consumer from a different route.** If every consumer is in one route group, move it to that group's `_components/`; if consumers span groups, move it to `components/` (helpers go to `lib/`). Update every import in the same step and delete the old file. This matches the PRD's rule that a "global component" is one used on 2+ pages, and the component keeps its registry name.
3. Don't pre-promote "because it might be reused." Speculative sharing creates the dumping grounds this file forbids.
4. Types live beside the code that owns them; promote to a shared file only when two modules import the same type.

## File lifecycle

- **Creating:** search first (`components/`, `lib/`, `lib/schemas/`) — extend an existing component with a variant rather than adding a near-duplicate.
- **Moving or renaming:** one move at a time. Update every import in the same step and run the typecheck/build immediately. Never leave a re-export shim at the old path.
- **Deleting:** dead code is removed outright — no commented-out blocks, no `_old`/`.bak`/`copy` files. This covers unused components, exports, assets, env vars, and dependencies (keeping the dependency footprint minimal is a standing rule).
- **Generated files:** never hand-edit generated output (the Prisma client output directory, `.next/`, `next-env.d.ts`), and keep it out of directories you hand-write in.
- **Project root:** only config files, `auth.ts`, `proxy.ts`, `README.md`, and `.env.example`. No scratch scripts, notes, exported data dumps, or test artifacts — delete them before finishing.

## Minimal footprint: stack, packages, files

- **Stack:** the baseline is a default, not a mandate. Drop any layer the product doesn't need (no Auth.js without accounts, no database layer for a content-only site, no Motion where CSS transitions do the job) and say so.
- **Packages:** check platform built-ins first; a package must name the feature it serves; one tool per job (no second validation library, date library, or icon set); import only what is used.
- **shadcn/ui:** add components one at a time as the build uses them — never the whole set.
- **Scaffold boilerplate:** delete `create-next-app` leftovers on day one (default page content, sample SVGs, unused starter styles and fonts, placeholder metadata).
- **Files:** every file is named by a task, route, or component in the PRD. No demo routes, example components, data dumps beyond the seed, throwaway scripts, extra docs, or duplicate config. The only docs/config templates the build creates are `README.md` and `.env.example`.
- **Check:** `npx knip` at every phase boundary; remove what it confirms is unused.

## Organization audit (run at every phase boundary)

Run the checks, don't eyeball them:

```bash
npx tsc --noEmit                                      # types and broken imports after any move
npx madge --circular --extensions ts,tsx .            # circular imports
npx knip                                              # unused files, exports, dependencies
```

`npx` runs these without adding dependencies. `knip` can flag framework entry points (`page.tsx`, `route.ts`) in unusual setups — review its output before deleting anything, but treat a genuinely unused file or export as a failure to fix.

- [ ] Every new file lives where `conventions.md` and this file say — no ad hoc folders
- [ ] Every page route sits inside a route group matching the PRD's Route Group column; no two groups resolve to the same URL; one root layout unless the PRD says otherwise; no auth check that lives only in a group layout
- [ ] No duplicated component, helper, or schema where an existing one could be reused or given a variant
- [ ] No split trigger tripped without a reason
- [ ] Pages are thin compositions of section files; handlers and actions only orchestrate; logic lives in small single-purpose functions
- [ ] Cached reads, uncached reads, params, search params, and client hooks each live in their own file (`lib/data/cached/`, `lib/data/uncached/`, `_lib/params.ts`, `_lib/search-params.ts`, `lib/hooks/`)
- [ ] Dependency direction respected; server-only modules guarded; client components import no server-only code
- [ ] `madge` reports no circular imports; `knip` reports no unused files, exports, or dependencies
- [ ] No barrel files, no dumping-ground filenames, no commented-out code, no `.bak`/`_old` copies
- [ ] Project root contains only the allowed files
- [ ] Footprint is minimal: no stack layer, package, or file the PRD doesn't need; shadcn components added only as used; scaffold boilerplate removed
- [ ] The phase summary lists files added, moved, and deleted
