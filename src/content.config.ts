import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

export const categories = ['Simulation', 'Unreal Engine Systems', 'Rendering & Graphics', 'Tools & Plugins', 'Geospatial'] as const;
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(categories),
    status: z.enum(['Planned', 'In Development', 'Published']).default('Planned'),
    technologies: z.array(z.string()),
    featured: z.boolean().default(false),
    order: z.number().default(100),
    cover: image().optional(),
    coverAlt: z.string().optional(),
    gallery: z.array(z.object({
      src: image(),
      alt: z.string().min(1),
      label: z.string().min(1),
      caption: z.string().min(1),
    })).default([]),
    galleryNote: z.string().optional(),
    comparisons: z.array(z.object({
      label: z.string().min(1),
      description: z.string().min(1),
      visible: image(),
      lwir: image(),
      mwir: image(),
    })).default([]),
    video: z.string().optional(),
    videoCaption: z.string().optional(),
    videoCaptions: z.string().optional(),
    repository: z.url().optional(),
    evidence: z.url().optional(),
  }).superRefine((project, ctx) => {
    if (project.status === 'Published' && !project.repository && !project.evidence) {
      ctx.addIssue({ code: 'custom', message: 'Published projects need a public repository or evidence URL.' });
    }
    if (project.cover && !project.coverAlt) {
      ctx.addIssue({ code: 'custom', message: 'Provide descriptive coverAlt text for the cover image.' });
    }
  }),
});
export const collections = { projects };
