# State Management Reference

The skill's default is "push interactivity to the smallest client leaf" and "prefer Server Components." This file is the decision guide for the state that's left once you're in a client leaf — which mechanism fits which shape of state.

## Decision tree

```
Does the data represent something the SERVER owns
(comes from a database/API, other users can see it)?
├─ YES → it's not client state — fetch it server-side (Server Component)
│        or refresh it after mutation (router.refresh() / revalidatePath)
└─ NO → it's genuinely client-only state, continue below

Should this state survive a page refresh or be shareable via URL
(a filter, a tab, a sort order, a page number)?
├─ YES → URL state (searchParams), not useState
└─ NO → continue below

Is this state needed by more than ~2 components that
don't have a direct parent-child relationship?
├─ YES → Context (if updates are infrequent) or lift state up
│        (if updates are frequent — Context re-renders everything
│        under the Provider on every change)
└─ NO → local useState/useReducer in the component that owns it

Does the next state depend on the previous state in a
non-trivial way, or do multiple related fields change together
(a multi-step form, an undo stack, a complex toggle set)?
├─ YES → useReducer (co-locates the transition logic, easier to test)
└─ NO  → useState is sufficient
```

## URL state (searchParams)

Use for anything the user would expect to survive a refresh, back-button, or a shared link: filters, search queries, active tab, sort order, pagination, open/closed state of a persistent panel.

```tsx
// The page stays a static shell; a child awaits the promise inside <Suspense>
export default function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ sort?: string; category?: string }>;
}) {
  return (
    <Suspense fallback={<ProductGridSkeleton />}>
      <ProductGrid searchParams={searchParams} />
    </Suspense>
  );
}

async function ProductGrid({
  searchParams,
}: {
  searchParams: Promise<{ sort?: string; category?: string }>;
}) {
  const { sort = "newest", category } = await searchParams;
  const products = await getProducts({ sort, category });
  // ...
}
```

```tsx
// Client leaf that changes the URL (e.g., a sort dropdown)
"use client";
import { useRouter, useSearchParams, usePathname } from "next/navigation";

function SortControl() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function setSort(value: string) {
    const params = new URLSearchParams(searchParams);
    params.set("sort", value);
    router.push(`${pathname}?${params.toString()}`);
  }
  // ...
}
```

This keeps the page itself a Server Component — only the control that changes the URL needs to be a client leaf. Render that leaf inside its own `<Suspense fallback={...}>`: `useSearchParams` makes the tree up to the nearest boundary client-render on a prerendered route, and `next build` fails without one (the dev server hides the error, so build before shipping). On the server side, awaiting `searchParams` at the top of the page blocks the whole route under Cache Components, so hand the promise to a child behind `<Suspense>` as above. Parsing and file layout: `server-client-data-reference.md`. Prefer this over `useState` for anything filter/sort/tab-like; it's "free" persistence and shareability that local state doesn't give you.

## Local component state (useState)

Default for state that's genuinely private to one component and doesn't need to survive navigation: a dropdown's open/closed state, an input's focus state, a hover-triggered tooltip, a controlled input's current value before submit.

Don't lift this to Context or a global store "just in case" — the smallest scope that works is correct. Prop-drilling more than ~2 levels is the signal to reconsider (see Context below), not a reason to reach for global state pre-emptively.

## useReducer

Reach for this when:

- Several pieces of state change together in response to one event (e.g., submitting clears an error AND sets loading AND increments a step).
- The next state depends on the previous state in a way that's easy to get wrong with several `useState` calls (a wizard's current step + validity of each step + collected values).
- You want the state transitions to be testable independent of the component (a reducer is a pure function).

```tsx
type WizardState = { step: number; values: Record<string, string>; errors: Record<string, string> };
type WizardAction =
  | { type: "next" }
  | { type: "back" }
  | { type: "setField"; field: string; value: string };

function wizardReducer(state: WizardState, action: WizardAction): WizardState {
  switch (action.type) {
    case "next":
      return { ...state, step: state.step + 1 };
    case "back":
      return { ...state, step: Math.max(0, state.step - 1) };
    case "setField":
      return { ...state, values: { ...state.values, [action.field]: action.value } };
  }
}
```

## useOptimistic

Use specifically for mutations where instant feedback matters more than waiting for the server round-trip (liking a post, checking off a todo, reordering a list). Pair with a Server Action; on failure, React automatically reverts to the pre-optimistic state.

```tsx
const [optimisticTodos, addOptimisticTodo] = useOptimistic(
  todos,
  (state, newTodo: Todo) => [...state, newTodo]
);
```

Don't use `useOptimistic` for mutations where a wrong optimistic guess would be confusing or costly to visibly revert (e.g., a payment action) — let those show a real pending state instead.

## Context

Use for state that's genuinely global to a subtree and changes infrequently: current theme, current authenticated user, a feature-flag set, a shopping cart's item count badge. Avoid for state that changes on every keystroke or every frame — every consumer re-renders on every Provider update, which becomes a performance problem fast.

If frequent updates need to reach many components, prefer one of:
- Lifting state to the nearest common ancestor and passing it down (still simplest if the tree isn't deep).
- Splitting Context into smaller, more targeted providers so a change in one doesn't re-render consumers of another.
- A dedicated state library only if the project already uses one — don't introduce Zustand/Redux/Jotai for a problem two `useState` calls or URL state would solve.

## Server state / caching

Data that lives on the server is not client state at all — fetch it in a Server Component, and after a mutation, use `router.refresh()` (simple case) or `revalidatePath`/`revalidateTag` (targeted, from within a Server Action) to get fresh data. Don't introduce a client data-fetching library (SWR, React Query) to manage what a Server Component + `router.refresh()` already solves, unless the project already has one in place — see the Stack section in `SKILL.md`.

## Anti-patterns to avoid

- **useEffect to sync state that could be derived.** If a value can be computed from props/existing state during render, compute it during render — don't `useEffect` to copy it into another `useState`.
- **useEffect to fetch data a Server Component could fetch.** This is the single most common "state management" mistake in App Router code — see Hard rules in `SKILL.md`.
- **Global store for page-local state.** If nothing outside one route needs the value, it doesn't belong in Context or a global store.
- **Prop-drilling past 2 levels instead of restructuring.** Either lift the state to a common ancestor with the components as children, or use `children`/composition to avoid passing props through an intermediate layer that doesn't use them.
- **Storing server-derived data in useState "for convenience."** This creates a second source of truth that can drift from the server; prefer re-deriving from Server Component props or refetching after mutation.
