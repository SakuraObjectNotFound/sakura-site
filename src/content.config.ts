import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const postSchema = z.object({
  title: z.string().max(120),
  description: z.string().max(300),
  summaryZh: z.string().max(300).optional(),
  pubDate: z.coerce.date(),
  updatedDate: z.coerce.date().optional(),
  firstPublished: z.coerce.date().optional(),
  exercise: z.enum(['shopping', 'renewal']).optional(),
  ai: z.discriminatedUnion('kind', [
    z.object({ kind: z.literal('news'), eventDate: z.coerce.date(), source: z.string().url(), publisher: z.string().min(1) }),
    z.object({ kind: z.literal('guide'), topic: z.enum(['prompts', 'connections', 'work', 'evaluation', 'history']) }),
    z.object({ kind: z.enum(['glossary', 'handbook', 'lab', 'roles']) }),
  ]).optional(),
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

const reading = defineCollection({
  loader: glob({
    base: './src/content/reading',
    pattern: '**/*.md',
    generateId: ({ entry }) => entry.replace(/\\/g, '/').replace(/\.md$/, ''),
  }),
  schema: z.object({
    category: z.enum(['technology', 'essays', 'short-fiction', 'chinese-fables']),
    weight: z.number().int().positive(),
    titleEn: z.string().max(160),
    titleZh: z.string().max(160),
    descriptionEn: z.string().max(300),
    descriptionZh: z.string().max(300),
    bylineEn: z.string().max(120),
    bylineZh: z.string().max(120),
    signalEn: z.string().max(240),
    signalZh: z.string().max(240),
    sourceLabelEn: z.string().max(180),
    sourceLabelZh: z.string().max(180),
    sourceUrl: z.string().url(),
    sourceDate: z.string().max(40),
    readBasisEn: z.string().max(300),
    readBasisZh: z.string().max(300),
    authorNoteEn: z.string().max(900),
    authorNoteZh: z.string().max(900),
    questionEn: z.string().max(300),
    questionZh: z.string().max(300),
    publicDomain: z.boolean().default(false),
  }),
});

const readingZh = defineCollection({
  loader: glob({
    base: './src/content/reading-zh',
    pattern: '**/*.md',
    generateId: ({ entry }) => entry.replace(/\\/g, '/').replace(/\.md$/, ''),
  }),
  schema: z.object({
    category: z.enum(['technology', 'essays', 'short-fiction', 'chinese-fables']),
    weight: z.number().int().positive(),
    title: z.string().max(160),
    description: z.string().max(300),
    byline: z.string().max(120),
    signal: z.string().max(240),
    sourceLabel: z.string().max(180),
    sourceUrl: z.string().url(),
    sourceDate: z.string().max(40),
    readBasis: z.string().max(300),
    authorNote: z.string().max(900),
    question: z.string().max(300),
    publicDomain: z.boolean().default(false),
  }),
});

export const collections = { blog, blogZh, reading, readingZh };
