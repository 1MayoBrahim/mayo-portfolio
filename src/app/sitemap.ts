import type { MetadataRoute } from "next";
import { projectSlugs } from "@/data/projects";
import { siteUrl } from "@/lib/metadata";
import { routing } from "@/i18n/routing";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const slugs = projectSlugs();
  const locales = routing.locales;

  const homeEntries: MetadataRoute.Sitemap = locales.map((locale) => ({
    url: `${siteUrl}/${locale}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 1,
    alternates: {
      languages: Object.fromEntries(locales.map((l) => [l, `${siteUrl}/${l}`])),
    },
  }));

  const projectEntries: MetadataRoute.Sitemap = locales.flatMap((locale) =>
    slugs.map((slug) => ({
      url: `${siteUrl}/${locale}/work/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      alternates: {
        languages: Object.fromEntries(
          locales.map((l) => [l, `${siteUrl}/${l}/work/${slug}`]),
        ),
      },
    })),
  );

  return [...homeEntries, ...projectEntries];
}
