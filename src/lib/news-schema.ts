import { z } from 'astro/zod';

export const newsKinds = ['news', 'guide', 'offer', 'event'] as const;

/**
 * Front matter for a news post. Takes Astro's `image()` helper so the same
 * schema can be tested with a stand-in.
 *
 * Offers must say when they end and what the terms are. Advertising rules expect
 * a saving to be genuine and an offer to say when it stops, so a post that leaves
 * either out fails the build with a message, not the shop with a risk.
 */
export const newsSchema = <I extends z.ZodType>(image: () => I) =>
  z
    .object({
      title: z.string(),
      date: z.coerce.date(),
      kind: z.enum(newsKinds).default('news'),
      summary: z.string().optional(),
      draft: z.boolean().default(false),
      image: image().optional(),
      imageAlt: z.string().optional(),
      /** Events: the day it happens. */
      starts: z.coerce.date().optional(),
      /** Offers: the last day. Events: the last day, if it runs over several. */
      ends: z.coerce.date().optional(),
      /** Offers: the conditions, in plain words. */
      terms: z.string().optional(),
    })
    .superRefine((post, ctx) => {
      const fail = (path: string, message: string) =>
        ctx.addIssue({ code: 'custom', path: [path], message });

      if (post.image && !post.imageAlt) {
        fail(
          'imageAlt',
          'Add imageAlt, a description of the photograph, whenever image is set.',
        );
      }
      if (post.kind === 'offer') {
        if (!post.ends)
          fail(
            'ends',
            'An offer needs an ends date (YYYY-MM-DD), the last day it applies.',
          );
        if (!post.terms)
          fail('terms', 'An offer needs its terms, in plain words.');
      }
      if (post.kind === 'event' && !post.starts) {
        fail('starts', 'An event needs a starts date (YYYY-MM-DD).');
      }
      if (post.starts && post.ends && post.ends < post.starts) {
        fail('ends', 'ends cannot be before starts.');
      }
    });
