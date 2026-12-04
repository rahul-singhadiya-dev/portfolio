# SEO Reference

Making pages findable and correctly described in search and share previews, using only what Next.js ships with. The Metadata API, `app/sitemap.ts`, `app/robots.ts`, `next/image`, and `next/font` cover everything here — **no SEO package is needed** (no `next-seo`, `next-sitemap`, or `schema-dts`). SEO is not a plugin you add at the end; it falls out of server-rendered content, unique per-page descriptions, semantic HTML, and speed.

Nothing here guarantees ranking. These are the controllable foundations: crawlable, uniquely described, fast, and honest.

## Principles

1. **Indexable content is rendered on the server.** Fetch and render it in Server Components, not client-side after load.
2. **Every indexable page has a unique title, description, one H1, and a canonical URL.**
3. **Private and transactional pages are `noindex` and absent from the sitemap** (sign-in, dashboard, settings, checkout).
4. **Structured data describes only what the page visibly shows.** Never invent ratings, reviews, or prices.
5. **Speed and usability are SEO.** Core Web Vitals (`performance-reference.md`), mobile layout, and accessibility all feed it.
6. **One primary search intent per page.** Two pages competing for the same query split each other.

## Per-page SEO spec

The design phase specifies these per indexable page; the build turns them into metadata.

| Field | Rule |
|---|---|
| Title | Unique; primary topic first; brand added by the title template. About 50-60 characters before display truncation (a guideline, not a ranking rule) |
| Description | Unique plain-language summary written for the click. About 140-155 characters; no keyword stuffing |
| H1 | Exactly one, visible, matching the page's search intent |
| Canonical | The preferred URL of the page, set through `alternates.canonical` |
| Indexable | yes / no (authenticated, auth, and system pages are no) |
| Structured data | The schema type matching visible content, or none |
| Share image | Open Graph / Twitter image intent (1200×630) |

## Metadata API setup

The root layout sets site-wide defaults once; pages override only what differs.

```tsx
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL!),
  title: { default: "Product name — what it does", template: "%s | Product name" },
  description: "One plain sentence on what the product does and for whom.",
  openGraph: { type: "website", siteName: "Product name" },
  twitter: { card: "summary_large_image" },
};
```

`NEXT_PUBLIC_SITE_URL` goes in `.env.example` (the only env template). `metadataBase` lets every other URL be written as a relative path.

Dynamic routes use `generateMetadata`; in current Next.js `params` is a promise:

```tsx
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: { title: post.title, description: post.summary, images: [post.image] },
  };
}
```

Metadata exported from a layout is inherited by every route beneath it, which is how route groups carry SEO policy:

```tsx
export const metadata: Metadata = { robots: { index: false, follow: false } };
```

Put that in the `(auth)` and `(dashboard)` group layouts. Don't also rely on `robots.txt` to hide private pages — they sit behind auth, and a blocked URL can't show its `noindex`.

## Sitemap and robots

- `app/sitemap.ts` returns the list of **indexable canonical URLs only**. Dynamic slugs come from the same data functions the pages use. Use a real `lastModified` from the data, not `new Date()` on every build. For very large sites split it with `generateSitemaps`.
- `app/robots.ts` allows `/`, disallows `/api/`, and points at the sitemap URL.
- Verify both by opening `/sitemap.xml` and `/robots.txt` on a production build.

## Structured data (JSON-LD)

Render a `<script type="application/ld+json">` in a Server Component. Escape `<` so content can't break out of the tag:

```tsx
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
/>
```

- `Organization` and `WebSite` on the home page; `BreadcrumbList` on nested pages; `Article`, `Product`, or `SoftwareApplication` where the page genuinely is one.
- It must match what the page shows. No invented ratings or reviews — the same rule as the anti-slop ban on fake social proof.
- Validate with Google's Rich Results Test; invalid markup is silently ignored.

## Content and semantics

- **Headings:** one H1, then H2/H3 in order with no skipped levels. Visual size is a class; the semantic level is the tag.
- **Landmarks:** `header`, `nav`, one `main`, `footer`.
- **Links:** descriptive text ("View pricing"), never "click here". Link important pages from the navigation and from body copy.
- **Images:** meaningful `alt` (empty `alt=""` for decorative), explicit dimensions through `next/image`, and `priority` on the single LCP image only.
- **Text lives in HTML,** not baked into images. Words people search for appear naturally in headings and copy.
- **URLs:** short, lowercase, kebab-case, stable. When a URL changes, add a permanent redirect in `next.config`.
- **Status codes:** unknown URLs return a real 404 (`not-found.tsx` / `notFound()`), not a 200 "soft 404".
- **Duplicates:** one canonical per page; keep www/non-www and trailing-slash behavior consistent. Filter and sort variants canonicalize to the main listing.
- **Languages:** add `alternates.languages` (hreflang) only if the site is genuinely multi-language.

## Don't

- Add an SEO package for what built-ins already do.
- Reuse one title or description across pages, or generate thin near-duplicate pages.
- Hide text, stuff keywords into footers, or mark up content the page doesn't show.
- Render indexable content only on the client.

## Pre-ship audit

- [ ] Every indexable page has a unique title, description, one H1, and canonical
- [ ] `(auth)` / `(dashboard)` groups set `noindex` and are not in the sitemap
- [ ] `/sitemap.xml` and `/robots.txt` both serve on a production build
- [ ] Shareable pages have an Open Graph image and Twitter card
- [ ] JSON-LD validates and matches visible content
- [ ] Unknown URLs return 404; changed URLs redirect permanently
- [ ] Headings are in order, images have `alt`, link text is descriptive
- [ ] Lighthouse (production build) SEO category passes and Core Web Vitals meet `performance-reference.md` targets
- [ ] No SEO-only package was added
