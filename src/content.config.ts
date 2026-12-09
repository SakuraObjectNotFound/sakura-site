import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const postSchema = z.object({
  title: z.string().max(120),
  description: z.string().max(300),
  summaryZh: z.string().max(300).optional(),
  pubDate: z.coerce.date(),
  updatedDate: z.coerce.date().optional(),
  tags: z.array(z.string()).default([]),
  featured: z.boolean().default(false),
  draft: z.boolean().default(false),
});

const blog = defineCollection({
  loader: glob({
    base: './src/content/blog',
    pattern: '**/*.{md,mdx}',
    generateId: ({ entry }) => `en/${entry.replace(/\\/g, '/').replace(/\.mdx?$/, '')}`,
  }),
  schema: postSchema,
});

const blogZh = defineCollection({
  loader: glob({
    base: './src/content/blog-zh',
    pattern: '**/*.{md,mdx}',
    generateId: ({ entry }) => `zh/${entry.replace(/\\/g, '/').replace(/\.mdx?$/, '')}`,
  }),
  schema: postSchema,
});

export const collections = { blog, blogZh };
