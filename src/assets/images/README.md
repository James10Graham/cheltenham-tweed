# Image assets

Originals downloaded at full resolution from the current Wix site (cheltenhamtweed.co.uk) on 2026-11-23, then renamed. Do not resize or compress these files; `astro:assets` generates the optimised sizes at build time.

Naming: `subject-detail.ext`, lower-case, hyphens. Folder says what it is for.

| Folder       | Use                               |
| ------------ | --------------------------------- |
| `brand/`     | Logos and marks                   |
| `shop/`      | The shop interior                 |
| `lifestyle/` | Models in outfits, editorial feel |
| `wedding/`   | Wedding and group imagery         |
| `details/`   | Close-ups and flat lays           |

## Manifest

| File                                                      | Size (px) | Appears on old site                   | Original filename on Wix | Notes                                                                                                                                             |
| --------------------------------------------------------- | --------- | ------------------------------------- | ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `brand/logo-crest.png`                                    | 2236×2208 | all pages (header)                    | `ad4160_a5a894…~mv2.png` | The supplied crest, untouched. Transparent background. One star (bottom right) is see-through, so use the derived `logo-crest-light.png` instead. |
| `brand/wordmark-cheltenham-tweed-co.png`                  | 3000×600  | all pages                             | `ad4160_7b9263…~mv2.png` | Brown small-caps wordmark on transparent background.                                                                                              |
| `brand/monogram-tc.gif`                                   | 2000×2000 | Wedding Suits, Cheltenham Tweed pages | `ad4160_e9e476…~mv2.gif` | Interlocked "TC" monogram, brown, transparent. GIF: ask for a PNG or SVG.                                                                         |
| `shop/shop-interior-tweed-jackets-and-satchel.jpg`        | 3150×2100 | home, shop, Wedding Suits             | `ad4160_07ffeb…~mv2.jpg` | Mannequins in tweed, leather satchel, shirts on rails.                                                                                            |
| `shop/shop-interior-leather-bags.jpg`                     | 3150×2538 | home, shop                            | `ad4160_a824bd…~mv2.jpg` | Leather holdalls and satchels on display.                                                                                                         |
| `lifestyle/models-black-tuxedos.jpg`                      | 1365×1004 | home                                  | `ad4160_1d5788…~mv2.jpg` | Two models in black tuxedos, panelled room. Lowest resolution of the editorial set.                                                               |
| `lifestyle/model-green-tweed-three-piece-flat-cap.jpg`    | 1600×900  | home                                  | `ad4160_556898…~mv2.jpg` | Green tweed three-piece, flat cap, country lane. Natural fit for the Cheltenham Tweed collection.                                                 |
| `lifestyle/model-brown-tweed-suit-blue-bow-tie.jpg`       | 1896×1328 | home                                  | `ad4160_5b6fd3…~mv2.jpg` | Brown check tweed suit, blue bow tie, gilt frame behind.                                                                                          |
| `lifestyle/model-navy-three-piece-suit-flat-cap.jpg`      | 2048×1366 | home                                  | `ad4160_7eca05…~mv2.jpg` | Navy three-piece, flat cap, wood-panelled room. Closest match to the smoking-room direction.                                                      |
| `lifestyle/models-blazers-by-fence.jpg`                   | 3150×2101 | Marc Darcy                            | `ad4160_9a3007…~mv2.jpg` | Three models in blazers and chinos by a field fence.                                                                                              |
| `wedding/wedding-party-grey-suits-barn.jpg`               | 2048×1536 | home                                  | `ad4160_a30851…~mv2.jpg` | Wedding party in grey suits in a barn.                                                                                                            |
| `wedding/wedding-collection-collage.jpg`                  | 1080×1080 | all products, Wedding Suits           | `ad4160_c5c1e2…f000.jpg` | Collage with "WEDDING COLLECTION" lettering baked in. Square and lower resolution; text cannot be edited.                                         |
| `details/brogues-and-tweed-jacket-orange-backdrop.jpg`    | 2362×1381 | home                                  | `ad4160_6703d4…~mv2.jpg` | Tan brogues on a chair against orange. Strong colour clash with the dark theme.                                                                   |
| `details/boutonniere-navy-tweed-purple-pocket-square.jpg` | 1080×783  | home                                  | `ad4160_6a5ef5…~mv2.jpg` | Pink dried-flower boutonniere on navy tweed. Lower resolution.                                                                                    |
| `details/flat-lay-shirt-bow-tie-braces-oxfords.jpg`       | 1181×1731 | Wedding Suits                         | `ad4160_af754d…~mv2.jpg` | Shirt, bow tie, braces and black oxfords on white. Portrait.                                                                                      |

## Derived from the supplied logo (2026-11-23)

Made from `logo-crest.png` by recolouring by hue family and cutting by colour; scripted, not redrawn. Trimmed to content.

| File                                  | What it is                                                                                                                  |
| ------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `brand/logo-crest-light.png`          | Supplied colours, star fixed. For the light theme.                                                                          |
| `brand/logo-crest-dark.png`           | Same hues, lifted: gold to the site gold, maroon horses and NH to a visible crimson, flag navy lighter. For the dark theme. |
| `brand/crest-horses-{light,dark}.png` | The two horses only.                                                                                                        |
| `brand/crest-crown-{light,dark}.png`  | The crown only.                                                                                                             |
| `brand/crest-shield-{light,dark}.png` | The Union Jack shield with its gold flourish.                                                                               |
| `public/brand/wordmark.png`           | The supplied wordmark, trimmed and resized to 1200px wide, used as a CSS mask.                                              |

## Not imported

- Instagram (black and white) and Facebook icons from the Wix footer. These are tiny 200px PNGs; use drawn SVG icons instead.

## Rights and provenance

These are the images already published on the shop's own site, but the rights have **not** been verified. Many look like supplier or brand photography (for example Marc Darcy and Cavani). Before launch, confirm which are:

- shot by or for Cheltenham Tweed Co,
- supplied by the brands for retail use (and any usage terms),
- licensed stock.

## Known gaps

- Few images reach 2000px on the long edge for full-width heroes: `models-black-tuxedos`, `model-green-tweed…`, `wedding-collection-collage` and `boutonniere…` are all under 1700px wide.
- No images of the shop front, the Promenade or race-day, and no tailoring or fitting photos.
- No product photography (single garments on a plain background), which Shopify will need.

## Derived assets

- `public/favicon.ico`, `public/icon-192.png`, `public/icon-512.png`, `public/apple-touch-icon.png`: the two horses (`brand/crest-horses-light.png`) on a parchment tile. Rebuild from a vector crest once it is supplied.
