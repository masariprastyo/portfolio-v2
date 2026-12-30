import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    order: z.number(),
    role: z.string(),
    period: z.string(),
    systems: z.array(z.string()).default([]),
    // Tahap alur kerja yang dikerjakan, 1-8. Kosongkan kalau belum pasti. Lihat src/data/flow.ts
    steps: z.array(z.number().min(1).max(8)).default([]),
  }),
});

export const collections = { projects };
