import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { newsSchema } from './lib/news-schema';

// Product fields deliberately mirror the Shopify Storefront API (handle, price
// as amount + currency, variants, availableForSale) so the Shopify adapter can
// return the same shape later.
const products = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/products' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      collections: z.array(z.string()).default([]),
      tags: z.array(z.string()).default([]),
      price: z.object({
        amount: z.number(),
        currencyCode: z.string().default('GBP'),
      }),
      availableForSale: z.boolean().default(true),
      variants: z
        .array(
          z.object({
            title: z.string(),
            availableForSale: z.boolean().default(true),
          }),
        )
        .default([]),
      images: z.array(z.object({ src: image(), alt: z.string() })).default([]),
    }),
});

const collectionPages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/collections' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      order: z.number().default(0),
      summary: z.string().optional(),
      intro: z.string().optional(),
      image: image().optional(),
      imageAlt: z.string().optional(),
    }),
});

const news = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/news' }),
  schema: ({ image }) => newsSchema(image),
});

export const collections = { products, collections: collectionPages, news };
