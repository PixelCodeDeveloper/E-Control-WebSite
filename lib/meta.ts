import type { Metadata } from "next";

// Title, description, canonical URL and Open Graph tags for one page.
export function meta(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: "E controls", type: "website", images: ["/opengraph-image"] },
  };
}
