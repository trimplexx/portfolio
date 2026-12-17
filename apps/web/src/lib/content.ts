import { type CollectionEntry, getCollection, getEntry, render } from "astro:content";
import rawProfile from "@content/profile.json";
import { z } from "astro/zod";
import { type Locale, locales } from "@/i18n/ui";

export const profile = z
  .object({
    name: z.string(),
    email: z.email(),
    location: z.string(),
    github: z.url(),
    linkedin: z.url(),
    repository: z.url(),
  })
  .parse(rawProfile);

export const cvFiles = Object.fromEntries(
  locales.map((locale) => [locale, `/cv/lukasz-krawczyk-cv-${locale}.pdf`]),
) as Record<Locale, string>;

export type Project = CollectionEntry<"projects"> & { slug: string };

export async function getProjects(locale: Locale): Promise<Project[]> {
  const entries = await getCollection("projects", (entry) => entry.id.endsWith(`/${locale}`));
  return entries
    .map((entry) => ({ ...entry, slug: entry.id.slice(0, -locale.length - 1) }))
    .toSorted((a, b) => a.data.order - b.data.order);
}

export function repoName(url: string): string {
  return new URL(url).pathname.split("/").filter(Boolean).at(-1) ?? url;
}

export function hasPage(project: Project): boolean {
  return Boolean(project.body?.trim());
}

export async function renderAbout(locale: Locale) {
  const entry = await getEntry("about", locale);
  if (!entry) throw new Error(`Missing about/${locale}.md`);
  return render(entry);
}

export async function getSkills() {
  return (await getCollection("skills")).toSorted((a, b) => a.data.order - b.data.order);
}
