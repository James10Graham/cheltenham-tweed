# Writing a news post

Posts are Markdown files in `src/content/news/`. Copy `_template.md`, rename it (the file name becomes the address, so `spring-tweed.md` is `/news/spring-tweed`), fill it in, set `draft: false` and commit.

## Kinds

| `kind`  | What it is                                   | Where it shows                                      |
| ------- | -------------------------------------------- | --------------------------------------------------- |
| `news`  | Something worth telling people               | Latest list, home page                              |
| `guide` | Advice that stays useful (what to wear, etc) | Latest list, home page                              |
| `offer` | A saving or promotion                        | The diary on /news until its end date, then removed |
| `event` | Something happening in or around the shop    | The diary on /news until its last day, then removed |

News and guides stay in the list as an archive. Offers and events come off the page automatically when they finish (the page also checks in the browser, so an out-of-date build cannot show an old offer). The post's own page stays, marked as ended, so old links still work.

## Offers: the rules

The site will not build an offer without `ends` and `terms`.

- `ends` is the last day it applies (`2027-01-31`).
- `terms` says the conditions in plain words ("One per customer. In the shop only.").
- Only name a "was" price if it is the real usual price. The advertising regulator expects savings to be genuine and to be evidenced, with a reference price that was really charged.
- Do not say "limited time" or "while stocks last" unless it is true.
- Do not use an offer as an event in search results: leave `kind: offer` for offers.

## Photographs

`image` is optional. If you add one you must add `imageAlt`, a plain description of what is in the photograph. Put the file in `src/assets/images/`. Use a real photograph of the shop, the stock or the people, not stock imagery.

## The racing diary

The racecourse dates on the News page live in `src/data/racing.ts`, with their source. Re-check them against the Jockey Club's Cheltenham site each season. The April and November meetings are left out until their year is confirmed on that page.

## Voice

Warm, dry, British, understated. Short sentences and specifics. No hard sell, no exclamation marks.

## Ideas that suit the shop (not published, for you to write)

- A race-day guide: what to wear for the Festival, by day.
- A look at new arrivals or a particular cloth.
- Hours for Festival week and bank holidays, once confirmed.
- A guide for a wedding party: when to come in, who to bring.
