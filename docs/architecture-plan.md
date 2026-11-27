# Cheltenham Tweed Co: new website, stack and project structure

## Context

The live site (cheltenhamtweed.co.uk) is a **Wix** showcase site for a menswear shop at 9 Promenade, Cheltenham. It has 13 pages: a homepage, collection pages (`/shop`, `/shop-1`..`/shop-5`, `/all-products`, `/suits`, `/marcdarcy`, `/tweed`), `/about` (titled "News Events Offers"), and `/contact`. Collections are Wedding Suits, Marc Darcy, Cavani, Paul Andrews, Cheltenham Tweed and Shoes. The fetched pages showed no prices, cart or checkout, so it works as a catalogue and enquiry site. It also has opening hours, a phone number, a contact form, a newsletter signup (neither is carried over to the new site at launch), Instagram and Facebook links, and a personal tailoring service with no page of its own.
We are replacing it. Shopify will be added later and will feed the product catalogue. The repo is empty, so this is a greenfield build.

## Recommended stack

| Layer                 | Choice                                                                                                         | Why                                                                                                                                                                                          |
| --------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Framework             | **Astro 5** + TypeScript                                                                                       | The site is mostly content and photography. Astro ships almost no JavaScript by default, so pages load fast and rank well locally. React is used only for interactive parts (cart, filters). |
| Interactive islands   | React (via `@astrojs/react`)                                                                                   | Used for the cart drawer and product filters, and only when Shopify goes live.                                                                                                               |
| Styling               | Tailwind CSS v4                                                                                                | Fast to build, design tokens in one place. Tweed/heritage palette and typography go in theme config.                                                                                         |
| Content (non-product) | Astro Content Collections (Markdown/MDX + Zod schemas)                                                         | Used for News/Events/Offers, tailoring and brand pages. The shop team can edit these in git, with no CMS cost. A CMS can be added later if needed.                                           |
| Products (now)        | Local content collection (`src/content/products/*.md` plus images) with the **same shape as the Shopify data** | The site works before Shopify exists. Swapping the data source later is then a small change.                                                                                                 |
| Products (later)      | **Shopify Storefront API** (GraphQL), accessed through one data-access layer                                   | Shopify stays the commerce engine: stock, payments, checkout. We use their hosted checkout, so we don't handle PCI scope or build a checkout.                                                |
| Hosting               | Cloudflare Pages (or Netlify/Vercel)                                                                           | Free or cheap, global CDN, preview deploys per branch.                                                                                                                                       |
| Forms                 | Cloudflare Worker/Pages Function or Formspree, plus Turnstile                                                  | Contact and appointment enquiries with spam protection.                                                                                                                                      |
| Images                | Astro `<Image>` (sharp), AVIF/WebP                                                                             | The current site is image-heavy, and this keeps pages light.                                                                                                                                 |
| Quality               | ESLint, Prettier, Vitest, Playwright, Lighthouse CI                                                            | Standard checks.                                                                                                                                                                             |
| SEO                   | `@astrojs/sitemap`, JSON-LD `ClothingStore` schema, 301 redirect map                                           | Local SEO matters for a high-street shop. Old Wix URLs must redirect so rankings are kept.                                                                                                   |

**Why Astro over Next.js:** our research found Next.js has more Shopify examples and is the lower-risk choice for a very dynamic storefront. Astro is better for a content-led brochure site with a modest catalogue. The sources I found don't directly cover Astro with Shopify, so I'm treating that pairing as something to check early. The Storefront API is plain GraphQL and works from any framework. The fallback, if the Astro integration proves awkward, is to move to Next.js while keeping the same `lib/` data layer.

**Shopify integration approach (phase 2):**

- Catalogue pages are statically built from the Storefront API at build time. A Shopify webhook triggers a rebuild when products change.
- Live stock and price come from client-side fetches on the product page, so they are always current.
- The cart uses the Storefront API Cart mutations and goes to Shopify-hosted checkout.
- Alternative if the catalogue is small: skip the cart and use Shopify Buy Button or per-product checkout links.

## Proposed project structure (repo root = `cheltenham-tweed/`)

```
cheltenham-tweed/
├── astro.config.mjs
├── tailwind / theme config
├── tsconfig.json
├── package.json
├── .env.example              # SHOPIFY_STORE_DOMAIN, SHOPIFY_STOREFRONT_TOKEN, etc.
├── public/                   # favicon, robots.txt, fonts, _redirects (Wix 301s)
├── src/
│   ├── assets/images/        # optimised source photography
│   ├── components/
│   │   ├── ui/               # Button, Container, Heading, Tile
│   │   ├── layout/           # Header, Footer, Nav, Hours, Newsletter
│   │   ├── product/          # ProductCard, ProductGrid, ProductGallery (Astro)
│   │   └── islands/          # CartDrawer.tsx, Filters.tsx (React, phase 2)
│   ├── layouts/              # BaseLayout, PageLayout (SEO head)
│   ├── pages/
│   │   ├── index.astro
│   │   ├── shop/
│   │   │   ├── index.astro               # all products
│   │   │   └── [collection]/index.astro  # wedding, marc-darcy, cavani, paul-andrews, tweed, shoes
│   │   ├── product/[handle].astro
│   │   ├── tailoring.astro
│   │   ├── news/ (index + [slug].astro)  # News, Events, Offers
│   │   ├── about.astro
│   │   ├── contact.astro
│   │   └── 404.astro
│   ├── content/
│   │   ├── config.ts         # Zod schemas: products, collections, news
│   │   ├── products/         # phase 1 data, mirrors Shopify shape
│   │   ├── collections/
│   │   └── news/
│   ├── lib/
│   │   ├── products/
│   │   │   ├── index.ts      # getProducts(), getProduct(handle), getCollection()
│   │   │   ├── local.ts      # content-collection adapter (phase 1)
│   │   │   └── shopify.ts    # Storefront API adapter (phase 2)
│   │   ├── shopify/          # GraphQL client, queries/*.graphql, generated types
│   │   ├── seo.ts            # meta + JSON-LD helpers
│   │   └── site.ts           # address, hours, phone, socials (single source of truth)
│   └── styles/global.css
├── functions/                # empty at launch; room for a form handler later
├── tests/                    # unit (Vitest), e2e (Playwright)
├── docs/                     # architecture, content editing guide, Shopify setup
└── .github/workflows/        # CI: lint, typecheck, build, Lighthouse
```

The key design point is `src/lib/products/index.ts`. Pages only call it and never know whether data comes from local files or Shopify. The Shopify switch is then one config flag, and no pages need rewriting.

## Phases

1. **Foundation:** scaffold Astro/TS/Tailwind, theme tokens, layouts, header/footer, `site.ts`, CI.
2. **Content pages:** home, collections (local product data), tailoring, news, about, contact. No contact form at launch (decided Nov 2026): the goal is to visit or call, so contact is phone, email and a map.
3. **Launch prep:** migrate imagery, SEO, 301 redirect map from the 13 old Wix URLs, analytics, accessibility and performance pass, DNS cutover.
4. **Shopify:** `shopify.ts` adapter, build-time catalogue sync, webhook rebuild, cart island, hosted checkout.

## Open questions to settle before building

- Do you want to sell online at launch, or is Shopify only a later add-on? (Affects phase order.)
- Do you have a Shopify store yet, and roughly how many products? (Decides full cart vs Buy Button.)
- Who updates News/Offers content, and are they comfortable with git/Markdown, or do they need a CMS (e.g. Decap, Sanity)?
- Any brand assets (logo, fonts, colours) and any photography beyond what's on the Wix site?
- Preferred hosting and domain registrar access for the cutover?

## Verification (once built)

- `npm run build` and `npm run preview` for local checks. Playwright smoke tests cover nav and collection pages.
- Lighthouse CI targets 95+ for Performance, Accessibility, SEO.
- Redirect test: every old Wix URL returns a 301 to its new page.
- Phase 4: test the adapter against a Shopify development store, run a test checkout, and fire the webhook to confirm a rebuild.
