import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
const family = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/data/family' }),
  schema: z.object({
    title: z.string(),
    kind: z.enum(['comics','learn','posters','storybook']),
    group: z.enum(['general','flat','solid']).default('general'),
    order: z.number().int().default(0),
    publishedAt: z.coerce.date().optional(),
    description: z.string().optional(),
    images: z.array(z.object({ src: z.string().regex(/^\/art\//), alt: z.string() })).min(1),
    draft: z.boolean().default(false)
  })
});
export const collections = { family };
