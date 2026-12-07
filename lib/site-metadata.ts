import type { Metadata } from "next";

export const SITE_URL = "https://narrstu.vincverse.id.vn";
export const SITE_NAME = "Narrative Studio";
export const SITE_DESCRIPTION = "Write, build your story world, and discover stories published by Narrative Studio authors.";

export function pageMetadata(title: string, description: string, path?: string): Metadata {
  return {
    title,
    description,
    ...(path ? { alternates: { canonical: path } } : {}),
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title,
      description,
      ...(path ? { url: path } : {}),
      images: [{ url: "/share-image", width: 1200, height: 630, alt: SITE_NAME }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: "/share-image", alt: SITE_NAME }],
    },
  };
}
