# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro 7 with TypeScript and Tailwind CSS v4, built as a static site. Hosting not yet chosen (Cloudflare Pages preferred). Shopify is a planned later add-on and will feed the product catalogue through the Storefront API; there is no Shopify store yet.

## Users

- Race-goers buying tweed, suits and accessories for the Cheltenham Festival and race days.
- Wedding and event parties (suits, tuxedos, groups).
- Both are deciding what to wear for an occasion and want to know whether the shop has it and how to get it.

## Product Purpose

The website for Cheltenham Tweed Co, a menswear shop at 9 Promenade, Cheltenham, GL50 1LN. It replaces the current Wix site at cheltenhamtweed.co.uk. At launch the site shows the range and gets people to visit or call the shop. Success is a visitor walking in or ringing 01242 50 22 82. Online selling is not part of launch.

## Positioning

- Personal service and tailoring on the premises.
- An own Cheltenham Tweed label sold alongside Marc Darcy, Cavani and Paul Andrews.
- Racing and hunting heritage, rooted in National Hunt and country-sports dress.
- An independent shop on the Promenade, not a chain.

## Operating Context

- Opening hours: Monday to Saturday 10:00 to 17:00, Sunday 11:00 to 16:00.
- Contact: phone 01242 50 22 82, email info@cheltenhamtweed.co.uk, Instagram `cheltenham_tweed_co`, Facebook `cheltenhamtweed`.
- Content is edited in Markdown through git by people comfortable with both. No CMS.
- Current site is Wix with 13 pages: home, shop, collections (`/shop-1` to `/shop-5`, `/all-products`, `/suits`, `/marcdarcy`, `/tweed`), `/about` (titled "News Events Offers"), `/contact`. Old URLs need 301 redirects.

## Capabilities and Constraints

- Collections: Wedding Suits, Marc Darcy, Cavani, Paul Andrews, Cheltenham Tweed, Shoes. Accessories appear on the old homepage but have no page.
- A personal tailoring service exists but has no page on the old site.
- Pages read products only through `src/lib/products/`, so the data source can switch from local Markdown to Shopify without page changes.
- No contact or enquiry form at launch: visitors phone, email or walk in. `functions/` is kept empty for a handler if a form is added later.
- Undecided: hosting and domain cutover, booking or appointment flow, whether Accessories gets its own collection.

## Brand Commitments

- The logo has an "NH" (National Hunt) in a different colour from the rest of the wordmark; the logo (a horseshoe crest with rampant horses and a Union Jack shield, supplied as `src/assets/images/brand/`) shows it in deep maroon `#480107`, the same as the horses; the horseshoe, wordmark and crown are saddle gold `#9B5E08`. The crest, wordmark and monogram are the only logo files; the crest is already a transparent PNG. A vector crest is still wanted.
- Desired feel, in the user's words: a "Ralph Lauren smoking room" with a modern touch, with hunting and racing themes. Light by default (a change from the first plan), with a dark theme available through a toggle.
- British spelling and a warm, dry, understated voice.

## Evidence on Hand

- Current site content and images on the Wix site; address, hours and contact details above.
- No testimonials, customer logos, press, awards, prices or product data have been supplied. Do not invent any. Placeholder product `example-tweed-jacket` and news post `welcome` in `src/content/` are dummies.
- Brand assets (logo, fonts, colours) exist and will be supplied.

## Product Principles

- Get the visitor to the shop door or the phone; every page ends in a clear way to visit, call or enquire.
- Heritage is shown through craft, materials and specifics, not costume or cliché.
- Never promise what the site can't do: no basket, prices or stock claims until Shopify is connected.
- Keep it fast and readable on a phone, because race-day and wedding shoppers browse on the go.
- Local and independent: opening hours, address and a human phone number are always easy to find.

## Accessibility & Inclusion

Target WCAG 2.2 AA: text contrast 4.5:1, UI contrast 3:1, visible focus, 24px minimum targets, and respect for reduced-motion settings.
