import type { ImageMetadata } from 'astro';

/** Source-agnostic product shape. Adapters (local, Shopify) must return this. */
export interface Product {
  handle: string;
  title: string;
  descriptionHtml: string;
  collections: string[];
  tags: string[];
  price: { amount: number; currencyCode: string };
  availableForSale: boolean;
  variants: { title: string; availableForSale: boolean }[];
  images: { src: ImageMetadata | string; alt: string }[];
}

export interface Collection {
  handle: string;
  title: string;
  summary?: string;
  /** A few plain sentences for the top of the collection page. */
  intro?: string;
  /** Optional photograph. Collections without one are shown as text links. */
  image?: ImageMetadata | string;
  imageAlt?: string;
}

export interface ProductSource {
  getProducts(): Promise<Product[]>;
  getProduct(handle: string): Promise<Product | undefined>;
  getCollections(): Promise<Collection[]>;
  getProductsByCollection(handle: string): Promise<Product[]>;
  /** Products to feature on the home page. Empty means the section is not shown. */
  getFeaturedProducts(): Promise<Product[]>;
}
