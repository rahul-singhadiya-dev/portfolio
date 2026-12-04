# Design Dataset Reference

Three small, curated Markdown tables give a concrete starting point for decisions that are easy to make badly on the spot: a color palette, a typography pairing, and the anti-patterns specific to a product category. Everything is plain Markdown — there is no script to run and nothing to install. You look rows up by reading the tables.

- `data/color-palettes.md` — product type → full token set (`primary`, `accent`, `background`, `surface`, `border`, `text_primary`, `text_secondary`, `success`, `warning`, `danger`) plus the reasoning in `notes`
- `data/typography-pairings.md` — mood/category → heading + body Google Fonts pairing, with a ready `google_fonts_url`
- `data/domain-anti-patterns.md` — product type → anti-patterns that are wrong *for that category*, beyond the universal catalog in `anti-slop-reference.md`

These return a starting point, which you then adapt. They do not replace `ux-ui-principles-reference.md`, `premium-design-vocabulary-reference.md`, or the PRD's own Design Tokens table when one exists.

## When to use this vs. not

**Use it:**
- At the start of a build with no PRD and no existing brand tokens, to get a product-type-appropriate palette or font pairing instead of defaulting to generic blue/Inter.
- During the Anti-slop gate audit, to check whether this product's category has a domain-specific anti-pattern beyond the universal catalog.

**Don't use it:**
- When a PRD or existing project already defines Design Tokens — those are the source of truth; these tables are for the gap where none exist yet.
- As a substitute for the reasoning in `ux-ui-principles-reference.md` — a row is a starting point, not a fully justified design decision.
- For anything outside its three tables.

## How to look a row up

1. Open the table for the decision you're making.
2. Scan the first column (`product_type`, or `pairing_name`/`category` for typography) and the keyword columns (`notes`, `mood_keywords`, `best_for`) for the product's category and one or two mood words — e.g. "fintech" + "trustworthy", "developer tool" + "dark".
3. Pick the closest 1-3 rows and read each row's reasoning, not just its values.
4. Adapt the row to the product (accent, type scale, spacing); don't paste it unchanged.

If your editor or shell has a search tool, searching the table file for the product type's keywords is a fast way to find candidate rows — but read the rows yourself; keyword hits are only a shortlist.

## No-fabrication contract

If no row matches the product's category:
- Say so plainly, and state that any guidance given is a general default, not a table match.
- If a row is only a near match (a different product type with a similar need), say it is a nearest match and name what you adapted.
- Never present a guess as if it came from a row, and never invent a row, a font name, or a hex value and attribute it to these tables.

This is the same discipline as `SKILL.md`'s PRD-driven builds section: fabricating a source is worse than admitting there isn't one.

## Extending the tables

Add rows by appending to the Markdown table (keep the column order, and escape any `|` inside a cell as `\|`).

- **Colors:** follow the existing token names exactly so rows plug into `dark-mode-reference.md`'s token-pairing pattern. Give every row a `notes` cell explaining the reasoning — an unexplained palette is as unhelpful as none. Never reuse another brand's exact signature color 1:1 (see the music/streaming row's `-avoid` markers for how to flag a value the category convention sits too close to).
- **No paper-tone grounds:** no row may use a cream, parchment, or warm off-white background (or a warm sand border) — that is the banned notebook look (see `anti-slop-reference.md`). Light grounds should be neutral, cool, or tinted toward the product's own brand hue. Don't ship the terracotta near `#D97757` as an accent either; it is the Claude interface accent and reads as the tool, not the product.
- **Typography:** only real, currently-available Google Fonts pairings — verify the font exists before adding a row; don't invent a plausible-sounding name.
- **Mono faces:** a pairing may include a monospace face only for real code, data, and identifiers — never for decorative labels, timestamps, or log-style captions.
- **Anti-patterns:** only add a row if the anti-pattern is genuinely category-specific; if it applies universally it belongs in `anti-slop-reference.md` instead.

All skill files are Markdown. New datasets, templates, or references go in as `.md` files — fenced code blocks for code, tables for data — not as scripts or CSVs.
