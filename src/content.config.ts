import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const link = z.object({ label: z.string().min(1), url: z.url({ protocol: /^https?$/ }) });
const text = z.string().trim().min(1);
const sourceUrl = z.url({ protocol: /^https$/ }).pipe(z.string().refine((value) => {
  const url = new URL(value);
  return url.hostname !== 'github.com' || !url.pathname.split('/').includes('releases');
}, 'Use a source, documentation or test-record URL instead of a GitHub release URL.'));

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
    seo: z.object({
      title: text,
      description: text,
      image: z.object({
        src: z.string().regex(/^\/social\/[a-z0-9-]+\.jpg$/),
        alt: text,
      }),
      application: z.object({
        category: text,
        operatingSystems: z.array(text).min(1),
        license: z.url({ protocol: /^https$/ }).optional(),
      }).optional(),
    }).optional(),
    images: z.array(z.object({ src: image(), alt: z.string().trim().min(1) })).default([]),
    repositories: z.array(link).default([]),
    docs: link.optional(),
    releases: link.optional(),
    downloads: z.object({
      version: text,
      windows: z.url({ protocol: /^https$/ }),
      linux: z.url({ protocol: /^https$/ }),
      releaseNotes: z.url({ protocol: /^https$/ }),
      macos: z.url({ protocol: /^https$/ }).optional(),
      checksum: z.url({ protocol: /^https$/ }).optional(),
      installation: z.url({ protocol: /^https$/ }).optional(),
      macosBeta: z.object({
        version: text,
        dmg: z.url({ protocol: /^https$/ }),
        checksum: z.url({ protocol: /^https$/ }),
        installation: z.url({ protocol: /^https$/ }),
        releaseNotes: z.url({ protocol: /^https$/ }),
      }).optional(),
    }).optional(),
    next: z.array(z.object({ title: text, description: text })).default([]),
  }),
});

const milestones = defineCollection({
  loader: glob({ base: './src/content/milestones', pattern: '{huehuecoyotl,osx360,vblub}/*.md' }),
  schema: ({ image }) => z.object({
    date: z.iso.date(),
    label: text,
    title: text,
    summary: text,
    status: text,
    order: z.number().int().nonnegative().default(100),
    draft: z.boolean().default(false),
    source: z.object({ label: text, url: sourceUrl }).optional(),
    image: z.object({ src: image(), alt: text, caption: text }).optional(),
  }),
});

const xboxTools = defineCollection({
  loader: glob({ base: './src/content/xbox-tools', pattern: '*.md' }),
  schema: ({ image }) => z.object({
    title: text,
    summary: text,
    order: z.number().int().nonnegative().default(100),
    draft: z.boolean().default(false),
    image: z.object({ src: image(), alt: text }).optional(),
    indicators: z.array(text).max(4).optional(),
    links: z.array(z.object({
      label: text,
      url: z.union([sourceUrl, z.string().regex(/^#[a-z0-9]+(?:-[a-z0-9]+)*$/)]),
    })).default([]),
  }),
});

export const collections = { projects, milestones, xboxTools };
