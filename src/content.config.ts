import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const works = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/works' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      category: z.enum(['programming', 'illustration', 'other']),
      publishedAt: z.coerce.date(),
      tags: z.array(z.string()).default([]),
      medium: z.string().optional(),
      thumbnail: image().optional(),
      repoUrl: z.string().url().optional(),
      demoUrl: z.string().url().optional(),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
    }),
});

export const collections = { works };
