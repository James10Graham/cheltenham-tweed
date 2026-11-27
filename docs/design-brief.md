# Design brief: Cheltenham Tweed Co

Read this before any UI, styling, copy or imagery work, and re-check it at the end.
Product facts live in `PRODUCT.md`. Token values live in `src/styles/tokens.css` (the only file allowed raw hex).
Every live page is checked against this brief; `/styleguide` shows every token and state.

## Concept: the smoking room, lit modern

A panelled room after dark. Smoked espresso walls, parchment type, brass fittings, saddle-gold and maroon from the crest, leather and tweed. Quiet, confident, unhurried, the feel of a Ralph Lauren smoking room, but current: generous space, crisp sans for UI, fluid type, restrained motion, fast pages, and a clean light theme.

Not: faux wood, leather texture, stitching, studs, clip-art, extra horseshoe or fox motifs beyond the logo itself, or costume "country" kitsch. Texture is not used at all.

## Restraint: where the richness comes from

Professional and clean. The smoking-room feeling comes from **deep flat colour, real photography, good type and gold used sparingly**, the way Ralph Lauren Purple Label and Dunhill do it. It does not come from ornament. We tried leather tufting, brass studs, panelling, picture frames and book spines and they read as costume; they were removed.

- **Solid colour blocks are not used on the home page.** Oxblood (`.leather`, `leather-*` tokens) and bottle green (`.green`) remain available for individual features, but bands use the soft `tint` instead.
- **Everything else** sits on the page colour (parchment in light, espresso in dark), `surface`, or the soft `tint` (an off-cream in light, a neutral warm dark in dark).
- **Gold** is a single 1px hairline under the header, link underlines and the primary button. Nothing more.
- **Photography** carries the atmosphere. Photos are shown plain, with the one radius, never framed, matted, bordered or shadowed.
- **Collections** are a photo mosaic on the soft tint: the own-label collection large, two more beside it, and any without a photograph as plain "Also in the shop" links. Each collection's photo is set in its content file (`image`, `imageAlt`), so adding a photo needs no code.
- **No** texture, pattern, stud, stitching, tufting, frame, glow, glass, gradient wash or lamp-light. If the page needs more atmosphere, add better photography, not decoration.
- Oxblood is never used for errors or destructive actions.

## Who it is for

Race-goers and wedding or event parties deciding what to wear. They want to know the shop has it and how to get there. Launch goal: **visit or call the shop** (01242 50 22 82). No basket or checkout until Shopify is connected.

## Hunting and racing

The "nh" in "Cheltenham" in the logo is National Hunt, in the crest's deep maroon (`#480107`, the same colour as the horses). The horseshoe, wordmark and crown are saddle gold (`#9B5E08`). These two are the brand colours; the tokens are derived from them (see `src/styles/tokens.css`).

- Maroon (called burgundy in the tokens) appears only in the crest (the horses and the NH), racing and Festival content, and key brand moments. It is never used for errors or destructive actions.
- Hunting green is a supporting tone. It is not in the logo.
- Imagery: tweed close-ups, paddock and country light, brass and leather detail, real garments on real people. No stock "gentleman with whisky" photography.

## Colour

Light by default (the "morning room" cream and parchment); dark is available through the toggle and persists. Colour is used sparingly; hierarchy comes from surface steps and type, not decoration.

| Role                                | Token                                            | Dark                              | Light                             |
| ----------------------------------- | ------------------------------------------------ | --------------------------------- | --------------------------------- |
| Page                                | `bg`                                             | `#14110F`                         | `#F4EEE2`                         |
| Cards, panels                       | `surface`                                        | `#1C1815`                         | `#FBF7EE`                         |
| Menus, drawers                      | `raised`                                         | `#262019`                         | `#FFFDF8`                         |
| Product image backing (both themes) | `paper`                                          | `#F4EEE2`                         | `#F4EEE2`                         |
| Text                                | `fg` / `muted` / `faint`                         | `#EDE4D3` / `#B3A78F` / `#94877A` | `#1E1813` / `#5A4E41` / `#6A5E4F` |
| Decorative line / control edge      | `line` / `line-strong`                           | `#3A312A` / `#7A6C5C`             | `#D9CDB6` / `#857866`             |
| Primary action, links               | `accent`, `accent-hover`, `on-accent`            | brass `#D4953A` (hover `#E8B466`) | logo gold `#9B5E08`               |
| NH burgundy fill / text             | `brand`, `on-brand` / `brand-text`               | `#6E0D1A` / `#E5566A`             | logo maroon `#480107`             |
| Hunting green                       | `hunting`, `hunting-text`                        | `#2F4A3A` / `#6F9A7D`             | `#2B4535`                         |
| Status                              | `success` `warning` `error` `info` (+ `-subtle`) | see tokens                        | see tokens                        |

Rules:

- Brass is the only primary-action colour. One filled brass button per view.
- Components use semantic tokens only (`bg-surface`, `text-muted`), never primitives or raw hex.
- `faint` text is for `bg` and `surface` only.
- Text 4.5:1, control edges 3:1. `tests/unit/tokens.test.ts` enforces this in both themes. Re-run it after any colour change.
- Brand colours come from the supplied logo. On the dark theme the maroon and gold are lifted (same hue) so they read on espresso; on the light theme they are the exact logo values. Fonts are still provisional.

## Type

- **Display:** Cormorant Garamond (500, 600 and italic), serif, headings and product names, 28px and up only.
- **Body and UI:** Hanken Grotesk, 400 to 600.
- Self-hosted in `public/fonts`. Fluid scale `text-xs` to `text-5xl`, display max 6rem. Body 17 to 18px, line height 1.6, measure 65ch.
- Headings use `text-wrap: balance`. At most two weights per family per page. No kickers or eyebrows above headings.

## Space and shape

- Spacing: 4px base. Allowed Tailwind steps: 1, 2, 3, 4, 6, 8, 12, 16, 24, 32. More space above a heading than below.
- One corner radius: `rounded-base` (6px). `rounded-full` only for avatars and dots.
- Nested corners: inner radius = outer radius minus the gap, clamped at 0 (`max(0px, calc(var(--radius) - gap))`). Never repeat the parent's radius inside padding.
- Elevation is surface steps plus 1px borders. One shadow, `shadow-raised`, for menus and drawers only.
- Content width 72rem, 16px gutter (24px from `sm`). Mobile first.

## Motion

- Durations: 100 (press), 200 (state), 300 (reveal), 500 (image zoom, page). Entering uses `--ease-out-expo`; leaving uses `--ease-in-quad`. Never plain `ease`.
- Every animation answers "what does this tell the visitor?". Allowed: brass link underline draw, slow product image zoom, drawer slide, one staggered grid reveal, add-to-basket confirmation, skeleton shimmer.
- Default state is visible. `prefers-reduced-motion` removes movement and keeps crossfades; loaders slow down, not stop.

## States (design them for every data-dependent view)

- **Loading:** `Skeleton` at the exact size of the content, shown only past ~300ms. Spinner only for short button actions.
- **Empty:** `EmptyState` says what is missing and why, offers one next step, and never blames the visitor. "No results" is different from empty: offer to clear filters.
- **Error:** `ErrorMessage` says what happened, why if known, what to do next, offers retry, and always the phone number as a last resort.
- **Success:** quiet confirmation near the action.

## Voice

Warm, dry, British, understated. Short sentences and specifics. No hard sell, no exclamation marks, no "luxury" or "bespoke" unless literally true. British spelling.

- Empty basket: "Nothing in your basket yet. The tweed is just this way."
- Load failure: "We couldn't load this collection. Check your connection and try again, or ring us on 01242 50 22 82."

## Accessibility

WCAG 2.2 AA: contrast as above, visible 2px focus ring, 24px minimum targets (aim for 44px), full keyboard path, alt text, reduced motion respected, skip link, semantic landmarks.

## What the best reference sites teach us

Full notes in `docs/research/reference-sites.md` (Trotter & Deane, Cordings, Holland Cooper, Barrington Ayre, Alan Paine, Purdey).

**Adopt**

1. **Place does the heritage.** Heroes are real photographs in real settings: the panelled room, the Promenade, a garden wall, race-day light. Not illustration, not texture.
2. **One serif, one clean sans, quiet navigation.** Photography and cloth carry the page.
3. **Consistent product photography.** One backdrop, one angle, name and price only, no boxes. Consistency is what makes a small shop look established.
4. **Merchandise the services.** Tailoring, weddings and race day are why people visit a shop instead of buying online. Give each a large photographic panel.
5. **The visit is always reachable.** Phone number and "Find the shop" are visible from every page.
6. **A race-day edit.** Cordings, Holland Cooper, Alan Paine, Barrington Ayre and others publish Cheltenham Festival pages. It is our strongest local search hook.

**Avoid**

- A splash or loading screen before the content.
- A promotional badge over a hero photograph.
- A celebrity or name-drop as the hero.
- Two outline pill buttons.
- Navigation text under 14px, and eight-item navigation. We have five.
- A cookie banner over the first screen. At launch we use no third-party cookies and a cookieless analytics tool only, so no banner is needed. Revisit when Shopify checkout goes live, because Shopify sets its own.

**Where we deliberately differ**

- We offer a dark theme too, which most of the sector does not. Light is the default because garments read truer on it and most competitors are light and airy; dark is the "smoking room after hours" option. Both must be equally polished, and product images always sit on `paper`.
- Navigation is sentence case, not capitals.

## The logo

Only three logo files exist: the crest, the wordmark and the TC monogram. Everything below is cut from them; nothing is redrawn or typed out as a stand-in.

- **Wordmark:** the supplied "Cheltenham Tweed Co" PNG (`public/brand/wordmark.png`), used as a mask by `Wordmark.astro` so it takes the text colour. Header only, beside the small horses mark. It is gold on both themes (`text-accent`).
- **Crest:** `BrandMark.astro`, two versions cut from the supplied file. The light version keeps the supplied colours. The dark version keeps the same hues, lifted so the maroon horses and the "NH" show on espresso. The component picks one by theme. The supplied crest is already transparent; the one bottom-right star that was see-through is filled white.
- **Parts:** the horses, crown and shield are cut out in both versions (`crest-horses-*.png`, `crest-crown-*.png`, `crest-shield-*.png`). Use them sparingly and where they mean something. The horses carry racing and National Hunt, so they belong on race-day content, and they are also the small brand mark beside the wordmark in the header.
- **Where the marks appear:** the header carries the small horses mark and the wordmark. The full crest appears once above the home intro and in the footer.
- **Monogram:** not used on the page. The favicon is the horses on a parchment tile, because two horses read better at 16 to 32px than a monogram.
- **Rules:** never recolour or redraw beyond the two supplied versions; never place the supplied (light) crest on a dark surface; keep clear space equal to a quarter of the crest's width.
- **Wanted from the owner:** a vector crest (SVG) and the original artwork, so the dark version can be made properly rather than recoloured.

## Photography

- **Lifestyle:** real settings, natural or lamp light, a warm, slightly desaturated grade. Portrait 4:5 and landscape 3:2 crops. Heroes need at least 2400px on the long edge; lower-resolution images are for inline use only.
- **Product:** one warm parchment backdrop (`paper`), flat lay or mannequin, 4:5, 2000px minimum, consistent light and shadow. Saturated coloured backdrops (the orange brogues photo) clash with the palette and stay out of the shop grid.
- **People:** real garments on real people, no stock.
- **Shot list we still need:** the shop front and the Promenade, tailoring and fittings (hands, chalk, tape), tweed cloth close-ups, race-day scenes, and the team. Racecourse or crowd shots need permission.
- **Every image:** descriptive alt text, `width` and `height`, optimised through `astro:assets`.

## Page architecture (home)

Built. Components live in `src/components/home/`; the page is composed in `src/pages/index.astro`. Chosen from seven explored layouts: **split panes, tinted**. No solid colour blocks; bands alternate between the page colour, `surface` and one soft off-cream `tint`.

1. **Utility line (every page):** tap-to-call phone and a live "Open now, until 17:00" status in London time (`src/lib/hours.ts`; bank holidays and Festival week go in `site.hoursOverrides`). A plain text bar with a hairline. Plain hours show if JavaScript is off.
2. **Header:** horses mark, wordmark, five links, theme toggle.
3. **Hero (split):** `tint` text panel with the headline, one gold action ("Find the shop") and the phone as a text link; the navy-suit photograph fills the other half.
4. **Intro (stacked):** the crest on top, one serif sentence below, confirmed facts only. No invented history or founding year.
5. **Three service panels** on `surface`: Tailoring, Weddings, Race day. Photo on top, text below, underlined link. Race day carries the horses mark beside its title.
6. **Collections** on `tint`: a three-photo mosaic (own label large, Wedding Suits and Marc Darcy beside it) and "Also in the shop" links for the rest. Photos are set in each collection's content file.
7. **News and offers:** latest three published posts, omitted entirely when there are none.
8. **Visit (split, mirrored):** the shop-floor photograph on one half; address, live status, hours, "Get directions" (a map link, no embed, so no third-party cookies) and phone on `surface` on the other.
9. **Footer.**

**Online shop later:** `site.features.onlineShop` (in `src/lib/site.ts`) is the one switch. When true it shows a "Shop online" link in the hero and a featured products section (products tagged `featured`). A basket icon in the header is still to be built.

Known gaps: the Tailoring panel uses a shop-interior photo until there is real fitting photography.

CTAs: one filled gold rectangle per screen; secondary actions are underlined text links, not buttons.

## Avoiding generic AI-looking design

The site should look made by someone who knows the shop, not assembled from a template. Check every page against these. Each rule says what we do instead.

**Colour and surface**

1. **No purple or violet-to-blue gradients** on buttons, backgrounds or text. Our colour is gold, maroon, espresso and parchment.
2. **No background gradients.** Use solid surfaces or real photography. The skeleton shimmer is the only gradient, because it is functional.
3. **No glowing or coloured shadows.** Elevation is a surface step, a 1px border, or the one soft `shadow-raised` token.
4. **No glassmorphism or frosted blur** unless it does a specific job (for example, a sticky header over a photo).
5. **Contrast is not negotiable.** No muted grey that falls under 4.5:1 for body text, labels or buttons; the token tests enforce this.

**Type**

6. **Never use Inter** (or Roboto, Fraunces, Geist, Space Grotesk) as a default. We use Cormorant Garamond and Hanken Grotesk. Swap only for the brand's own fonts.
7. **No italicised dramatic single word** at the end of a headline. Italic is for titles of things (a book, a race) and quotations.
8. **No ALL CAPS** eyebrows, tags or section labels. No eyebrow or kicker above a heading at all.
9. **No orphan words.** Keep `text-wrap: balance` on headings and `pretty` on paragraphs, hold line length to 65ch, and check real copy at 375px and 1280px.

**Layout and components**

10. **No pill badge above the hero headline.**
11. **A hero needs a real visual hook** (shop or model photography, the crest, a strong crop), not a headline and two buttons. One primary action; a second only if it is genuinely different.
12. **No identical icon-in-a-card grids.** Vary scale, crop and layout; let the photography carry the page.
13. **No stat banners.** No "99.9%" or "10x" strips. We have no invented numbers; real proof means real things (years trading, brands stocked) only once confirmed.
14. **No "1, 2, 3 steps" strips.** If the fitting or booking process needs explaining, write it as plain copy.
15. **No borders and boxes around every block.** Use space and surface steps for grouping. A box needs a reason (a form, a product card).
16. **Match radii.** One radius; nested corners use outer minus gap.
17. **Restyle default components.** Nothing ships in a library's default look: buttons, inputs, menus, carousels and date pickers get our tokens, type and states.

**Motion**

18. **No fade-and-slide on every section as you scroll.** One authored moment (the product grid entrance on load) and the interactions that tell the visitor something.

**Brand and process**

19. **A custom favicon** from the crest or the TC monogram, in all needed sizes. A default or missing favicon is a launch blocker.
20. **Start from real references.** Before designing a new page, look at what exists: the shop's photography, the live site, and any reference screenshots the owner supplies. Match those, not a one-shot guess.

## Checklist (end of every UI task)

1. Looks right in dark and light, at 375px and 1280px.
2. Semantic tokens only; no raw hex, off-scale spacing or extra radii.
3. Hover, focus, disabled, loading, empty and error states exist where relevant.
4. Keyboard path works; focus visible.
5. Copy follows the voice; one primary action per view.
6. Nothing on the anti-generic list above (gradients, glow, glass, caps labels, pill badges, icon-card grids, stat strips, step strips, boxes everywhere, scroll fades).
7. `npm run check`, `npm test` and `npm run build` pass; `/styleguide` updated if tokens or components changed.
