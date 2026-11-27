import { describe, expect, it } from 'vitest';
import { readdirSync } from 'node:fs';
import { formatPrice, priceLabel } from '../../src/lib/products/price';

const jacket = { price: { amount: 195, currencyCode: 'GBP' } };

describe('priceLabel', () => {
  it('makes no price claim until the shop is online', () => {
    expect(priceLabel(jacket, false)).toBe('Ask in the shop');
    expect(priceLabel(jacket, false)).not.toMatch(/£|\d/);
  });
  it('shows the price once Shopify is connected', () => {
    expect(priceLabel(jacket, true)).toBe('£195.00');
    expect(formatPrice(jacket.price)).toBe('£195.00');
  });
});

describe('local products', () => {
  it('ships no placeholder products', () => {
    const files = readdirSync('src/content/products').filter(
      (f) => !f.startsWith('_'),
    );
    const placeholders = files.filter((f) =>
      /example|placeholder|test/i.test(f),
    );
    expect(placeholders).toEqual([]);
  });
});
