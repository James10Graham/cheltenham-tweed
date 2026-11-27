import { getCollection } from 'astro:content';
import type { Collection, Product, ProductSource } from './types';

async function load(): Promise<Product[]> {
  const entries = await getCollection('products');
  return entries.map((e) => ({
    handle: e.id,
    title: e.data.title,
    descriptionHtml: e.rendered?.html ?? '',
    collections: e.data.collections,
    tags: e.data.tags,
    price: e.data.price,
    availableForSale: e.data.availableForSale,
    variants: e.data.variants,
    images: e.data.images,
  }));
}

export const localSource: ProductSource = {
  getProducts: load,
  async getProduct(handle) {
    return (await load()).find((p) => p.handle === handle);
  },
  async getCollections(): Promise<Collection[]> {
    const entries = await getCollection('collections');
    return entries
      .sort((a, b) => a.data.order - b.data.order)
      .map((e) => ({
        handle: e.id,
        title: e.data.title,
        summary: e.data.summary,
        intro: e.data.intro,
        image: e.data.image,
        imageAlt: e.data.imageAlt,
      }));
  },
  async getProductsByCollection(handle) {
    return (await load()).filter((p) => p.collections.includes(handle));
  },
  async getFeaturedProducts() {
    return (await load()).filter((p) => p.tags.includes('featured'));
  },
};
