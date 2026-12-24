import type { Metadata } from "next";
import { getPhoto } from "@/content/projects";

/** The address the live domain settles on: kmdinterior.com redirects to www. */
export const SITE_URL = "https://www.kmdinterior.com";

/**
 * Title, description, canonical URL and social card for one page. Pages
 * that set `openGraph` themselves replace the root layout's whole object,
 * so everything a shared link needs is filled in here.
 */
export function pageMetadata({ title, description, path, photoId }: {
  title: string;
  description: string;
  path: string;
  photoId: string;
}): Metadata {
  const photo = getPhoto(photoId);
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: "KMD Interiors Pvt. Ltd.",
      locale: "en_IN",
      url: path,
      title: `${title} | KMD Interiors Pvt. Ltd.`,
      description,
      images: [{ url: photo.src, width: photo.width, height: photo.height, alt: photo.alt }],
    },
  };
}
