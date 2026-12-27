import type { Metadata } from "next";
import { site } from "@/config/site";
import { captions, type PhotoKey } from "@/data/photos";

export const origin = process.env.SITE_URL
  ? new URL(process.env.SITE_URL).origin
  : undefined;

export function pageMetadata(
  content: { title: string; description: string },
  path: string,
  image?: PhotoKey,
): Metadata {
  const title = content.title + " | " + site.name;
  const url = origin ? origin + path : undefined;
  return {
    title,
    description: content.description,
    alternates: url ? { canonical: url } : undefined,
    openGraph: {
      type: "website",
      siteName: site.name,
      title,
      description: content.description,
      url,
      images:
        origin && image
          ? [
              {
                url: origin + "/images/" + image + ".webp",
                alt: captions[image],
              },
            ]
          : undefined,
    },
  };
}
