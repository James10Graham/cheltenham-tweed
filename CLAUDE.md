# Cheltenham Tweed Co website

@PRODUCT.md
@docs/design-brief.md

## Before any UI or styling work

1. Re-read `docs/design-brief.md` (imported above) and say in one line which principles apply.
2. Make the change using the tokens and components that exist.
3. Finish by running the checklist at the end of the brief.

## Project

Astro 7, TypeScript, Tailwind CSS v4, static output. Products and Shopify later.

| Command          | Action                                |
| ---------------- | ------------------------------------- |
| `npm run dev`    | Dev server, localhost:4321            |
| `npm run build`  | Build to `dist/`                      |
| `npm run check`  | Type check                            |
| `npm test`       | Unit tests (includes colour contrast) |
| `npm run format` | Prettier                              |

- Pages import products only from `src/lib/products` (never from `local.ts` or `shopify.ts`). Shopify comes later behind `PRODUCT_SOURCE`.
- Business details (address, hours, phone, nav) live in `src/lib/site.ts` only.
- Content is Markdown in `src/content/` (`products`, `collections`, `news`); schemas in `src/content.config.ts`.
- Colours, type scale, radius, motion and z-index live in `src/styles/tokens.css`. That is the only file allowed raw hex.
- UI primitives are in `src/components/ui/`. `/styleguide` (noindex) shows every token and state; keep it current.
- Impeccable skill is installed (`/impeccable`). The design hook is on: act on its findings. Run `.claude/skills/impeccable/scripts/impeccable detect --changed` after finishing UI work.
- Laws of UX skill is installed (`/laws-of-ux`). Use it as a reference lens when reviewing layout, navigation and forms (Hick's, Jakob's, Fitts's, proximity, peak-end). The design brief wins on any conflict, and ignore its unsourced statistics.
- Check pages visually with `.claude/skills/impeccable/scripts/impeccable shot <url> --viewport 375x800,1280x800`; append `?theme=dark` to view the dark theme (light is the default).
- Do not invent testimonials, prices, stock, awards or customers.

## Site-specific design rules

- Light by default, dark via toggle (a saved choice persists). Product images always sit on `bg-paper` so garments read true.
- Maroon (burgundy token) is the NH mark and the horses in the crest: racing and Festival content only. Never for errors.
- Brass is the only primary-action colour; one filled button per view.
- Professional and clean. Richness comes from photography, type, sparing gold and soft alternating tints (`bg-tint`, `bg-surface`), not solid colour blocks or ornament: no texture, studs, tufting, panelling, frames, spines, glow or lamp-light. Text on leather uses `on-leather` and `leather-accent`.
- British spelling; warm, dry, understated voice; no hard sell.
- Logo: only the supplied crest, wordmark and monogram exist. Use `Wordmark.astro` (header) and `BrandMark.astro` (crest and its parts, theme-matched). Never type out, redraw or recolour a logo; never put the light crest on a dark surface. The horses mark is racing content and also the small brand mark beside the wordmark in the header; nowhere else.
- Product images: 4:5 on `bg-paper`, name and price only, no boxes. Home page architecture and photography standards are in the brief.
- No cookie banner at launch: no third-party cookies, cookieless analytics only. Do not add a splash screen, promo badges over photography, or a second hero button.
- Reference research is in `docs/research/reference-sites.md`; do not copy any third-party imagery or text.
- Launch goal is "visit or call the shop"; no basket or checkout language until Shopify is live.
- Brand colours are taken from the logo (gold `#9B5E08`, maroon `#480107`); change them only with the logo. Fonts are still provisional.

## General design rules

The brief's "Avoiding generic AI-looking design" list (20 rules) applies to every page: no gradients, glow, glass, caps labels, pill badges, icon-card grids, stat or step strips, boxes everywhere or scroll fades, and a real visual hook in every hero.

- **Spacing:** one 4px scale. Allowed Tailwind steps 1, 2, 3, 4, 6, 8, 12, 16, 24, 32. No arbitrary pixel padding or margin.
- **Radius:** one corner radius (`rounded-base`). Nested radius = outer radius minus gap, clamped at 0. A child inside padding never reuses the parent's radius.
- **Colour:** semantic tokens only. Text 4.5:1, UI edges 3:1, checked in both themes. Never rely on colour alone to convey meaning.
- **Type:** two families, fixed fluid scale, 65ch measure, balanced headings, max two weights per family. Serif display only at 28px and up. No kickers above headings.
- **Hierarchy:** from surface steps, size and weight, not borders, shadows and ornament. No nested cards. No same-size icon-heading-text card grids as page structure.
- **Motion:** animate opacity and transform. Each animation must answer what it tells the visitor. 100/200/300/500ms; exponential ease-out; never plain `ease`. Always honour `prefers-reduced-motion`.
- **States:** every data-dependent view has loading (skeleton at exact size, no layout shift), empty (explain and offer a next step), error (what happened, why, what next, retry, phone number) and success states.
- **Errors and forms:** inline, specific and next to the field; say how to fix it; keep what the visitor typed; never "Something went wrong".
- **Accessibility:** visible focus, keyboard path, 24px minimum targets (aim 44px), alt text on every image, `width`/`height` on images, landmarks and a skip link.
- **Responsive:** mobile first; check 375px and 1280px.
- **Icons:** drawn SVG in one stroke weight. No emoji or Unicode glyphs as icons.
- **Browser surfaces:** selection, caret, scrollbar, focus ring and accent-color are themed from the palette.
- **Performance:** self-hosted fonts, optimised images via `astro:assets`, minimal JavaScript; islands only where interaction needs them.

## Definition of done

`npm run check`, `npm test` and `npm run build` pass; both themes checked; `/styleguide` updated; brief checklist ticked.
