// Price display rules. Kept free of Astro imports so they can be tested.

export interface Price {
  amount: number;
  currencyCode: string;
}

export function formatPrice({ amount, currencyCode }: Price): string {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: currencyCode,
  }).format(amount);
}

/**
 * What to show where a price would go. Until Shopify is connected
 * (`site.features.onlineShop`) the site makes no price claims, so the line says to ask.
 */
export function priceLabel(
  product: { price: Price },
  onlineShop: boolean,
): string {
  return onlineShop ? formatPrice(product.price) : 'Ask in the shop';
}
