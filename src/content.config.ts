import { defineCollection, z } from 'astro:content';
import { glob, file } from 'astro/loaders';

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    date: z.coerce.date(),
    // Optional small photos shown under the title on the News page,
    // e.g. thumbnails: [../../assets/news/photo1.jpg, ../../assets/news/photo2.jpg]
    thumbnails: z.array(image()).optional(),
  }),
});

const nobel = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/nobel' }),
  schema: z.object({ year: z.number(), topic: z.string().optional() }),
});

const people = defineCollection({
  loader: file('src/data/people.yml'),
  schema: z.object({
    name: z.string(),
    order: z.number().default(100),
    role: z.enum(['Faculty', 'Postdoc', 'Graduate Student', 'Undergraduate', 'Alumni']),
    interests: z.string().optional(),
    photo: z.string().optional(),
    // Optional display tweaks for photos (the image file is never modified):
    photoPosition: z.string().optional(), // which part of the photo stays in the circle, e.g. '50% 0%'
    photoZoom: z.number().optional(), // 1 = no zoom
    photoOrigin: z.string().optional(), // point the zoom is anchored to, e.g. '55% 0%'
    experiments: z.array(z.string()).optional(),
    link: z.string().optional(),
    now: z.string().optional(), // alumni: current position
    thesis: z.string().optional(), // alumni: link to PhD dissertation
    thesisYear: z.number().optional(),
    thesisTitle: z.string().optional(),
  }),
});

const publications = defineCollection({
  loader: file('src/data/publications.yml'),
  schema: z.object({
    title: z.string(),
    authors: z.string(),
    group: z.enum(['SBN', 'DUNE', 'Small Author']),
    venue: z.string(),
    year: z.number(),
    date: z.string().optional(), // arXiv date, YYYY-MM-DD; used for ordering
    link: z.string().optional(),
  }),
});

const research = defineCollection({
  loader: file('src/data/research.yml'),
  schema: z.object({
    title: z.string(),
    blurb: z.string(),
    order: z.number().default(100),
    image: z.string().optional(),
    link: z.string().optional(),
  }),
});

export const collections = { news, nobel, people, publications, research };
