import { localSource } from './local';
import { shopifySource } from './shopify';
import type { ProductSource } from './types';

export * from './types';
export { formatPrice, priceLabel } from './price';

/** Pages import from here only; the data source is chosen by PRODUCT_SOURCE. */
const source: ProductSource =
  import.meta.env.PRODUCT_SOURCE === 'shopify' ? shopifySource : localSource;

export const {
  getProducts,
  getProduct,
  getCollections,
  getProductsByCollection,
  getFeaturedProducts,
} = source;
