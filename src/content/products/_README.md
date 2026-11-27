# Products

Real products go here, one Markdown file each, once there is photography and data for them. Files starting with an underscore (like this one) are ignored by the site.

```md
---
title: Name of the garment
collections: [cheltenham-tweed] # collection handles: cheltenham-tweed, wedding, marc-darcy, cavani, paul-andrews, shoes
tags: [jacket]
price:
  amount: 0 # real price, in pounds
images:
  - src: ../../assets/images/products/example.jpg # 4:5, on the warm paper backdrop
    alt: A plain description of the photograph
variants:
  - title: '40R'
---

A sentence or two about the garment.
```

Until Shopify is connected (`features.onlineShop` in `src/lib/site.ts`), the site shows no prices for products: it says "Ask in the shop". Do not add products with made-up prices; the placeholder that was here was removed for that reason.
