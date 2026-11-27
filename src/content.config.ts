import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Advisory projects shown in the "Advisory Work" grid. Lowest `order` shows first.
const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    order: z.number(),
    img: z.string(),
    thumbnail: z.string(),
    alt: z.string(),
    projectDate: z.string(),
    client: z.string(),
    clientUrl: z.string().url().optional(),
    category: z.string(),
  }),
});

export const collections = { projects };
