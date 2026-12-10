import type { Metadata } from "next";

export function meta(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: "E controls", type: "website", images: ["/opengraph-image"] },
  };
}
