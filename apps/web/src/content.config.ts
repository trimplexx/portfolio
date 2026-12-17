import { defineCollection } from "astro:content";
import { file, glob } from "astro/loaders";
import { z } from "astro/zod";

const contentRoot = "../../packages/content";
const localized = z.object({ pl: z.string(), en: z.string() });
const yearMonth = z.string().regex(/^\d{4}-\d{2}$/);

const jobs = defineCollection({
  loader: file(`${contentRoot}/jobs.json`),
  schema: z.object({
    company: z.string(),
    title: localized,
    from: yearMonth,
    to: yearMonth.optional(),
    description: localized,
  }),
});

const skills = defineCollection({
  loader: file(`${contentRoot}/skills.json`),
  schema: z.object({
    order: z.number().int(),
    level: z.enum(["daily", "basics"]),
    label: localized,
    items: z.array(z.string()).min(1),
  }),
});

const about = defineCollection({
  loader: glob({ base: `${contentRoot}/about`, pattern: "*.md" }),
});

const projects = defineCollection({
  loader: glob({ base: `${contentRoot}/projects`, pattern: "*/*.md" }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      context: z.string().optional(),
      category: z.enum(["featured", "thesis", "study"]),
      order: z.number().int(),
      year: z.string(),
      team: z.string().optional(),
      role: z.string(),
      tech: z.array(z.string()).min(1),
      summary: z.array(z.string()).min(1),
      links: z
        .object({
          site: z.url().optional(),
          code: z.array(z.url()).optional(),
          document: z.string().startsWith("/").optional(),
        })
        .default({}),
      screenshots: z.object({ desktop: image(), mobile: image() }).optional(),
      gallery: z.array(z.object({ src: image(), alt: z.string() })).default([]),
      tab: z.array(z.object({ chords: z.array(z.string()), staff: z.string().trim() })).optional(),
    }),
});

export const collections = { jobs, skills, about, projects };
