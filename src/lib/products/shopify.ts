import type { ProductSource } from './types';

/**
 * Phase 4: Shopify Storefront API adapter. Not implemented yet.
 * Must return the same shapes as ./local.ts so pages need no changes.
 */
const notReady = () => {
  throw new Error(
    'Shopify adapter is not implemented yet. Set PRODUCT_SOURCE=local.',
  );
};

export const shopifySource: ProductSource = {
  getProducts: notReady,
  getProduct: notReady,
  getCollections: notReady,
  getProductsByCollection: notReady,
  getFeaturedProducts: notReady,
};
