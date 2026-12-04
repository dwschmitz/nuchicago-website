import { defineCollection, z } from 'astro:content';
import { glob, file } from 'astro/loaders';

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    image: z.string().optional(),
  }),
});

const people = defineCollection({
  loader: file('src/data/people.yml'),
  schema: z.object({
    name: z.string(),
    role: z.enum(['Faculty', 'Postdoc', 'Graduate Student', 'Undergraduate', 'Alumni']),
    interests: z.string().optional(),
    photo: z.string().optional(),
    link: z.string().optional(),
    now: z.string().optional(), // alumni: current position
  }),
});

const publications = defineCollection({
  loader: file('src/data/publications.yml'),
  schema: z.object({
    title: z.string(),
    authors: z.string(),
    group: z.enum(['Small Author', 'SBND Collaboration', 'DUNE Collaboration', 'Other']).default('Other'),
    venue: z.string(),
    year: z.number(),
    link: z.string().optional(),
  }),
});

const research = defineCollection({
  loader: file('src/data/research.yml'),
  schema: z.object({
    title: z.string(),
    blurb: z.string(),
    image: z.string().optional(),
    link: z.string().optional(),
  }),
});

export const collections = { news, people, publications, research };
