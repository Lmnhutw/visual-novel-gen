import type { MetadataRoute } from "next";
import { prisma } from "@/lib/db/prisma";
import { publishedChapterHref, publishedStoryHref } from "@/lib/publication/publication-url";
import { SITE_URL } from "@/lib/site-metadata";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const publications = await prisma.publishedStory.findMany({
    select: {
      slug: true,
      updatedAt: true,
      chapters: { select: { number: true }, orderBy: { number: "asc" } },
    },
    orderBy: { slug: "asc" },
  });
  return [
    { url: `${SITE_URL}/store` },
    ...publications.flatMap(({ slug, updatedAt, chapters }) => [
      { url: `${SITE_URL}${publishedStoryHref(slug)}`, lastModified: updatedAt },
      ...chapters.map(({ number }) => ({
        url: `${SITE_URL}${publishedChapterHref(slug, number)}`,
        lastModified: updatedAt,
      })),
    ]),
  ];
}
