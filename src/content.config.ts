import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    tags: z.array(z.string()),
    role: z.string(),
    tech: z.string(),
    links: z.array(
      z.object({
        url: z.string(),
        label: z.string(),
        icon: z.string(),
      })
    ),
  }),
});

export const collections = { projects };
