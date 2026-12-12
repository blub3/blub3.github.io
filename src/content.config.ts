import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const link = z.object({ label: z.string().min(1), url: z.url({ protocol: /^https?$/ }) });

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '*.md' }),
  schema: ({ image }) => z.object({
    title: z.string().min(1),
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    summary: z.string().min(1),
    status: z.enum(['active', 'experimental', 'archived']),
    draft: z.boolean(),
    category: z.string().trim().min(1).optional(),
    featuredOrder: z.number().int().positive().optional(),
    images: z.array(z.object({ src: image(), alt: z.string().trim().min(1) })).default([]),
    repositories: z.array(link).default([]),
    docs: link.optional(),
    releases: link.optional(),
  }),
});

export const collections = { projects };
