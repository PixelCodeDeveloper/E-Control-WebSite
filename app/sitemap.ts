import type { MetadataRoute } from "next";
import { href, products } from "@/lib/products";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url || "http://localhost:3000";
  const pages = ["", "/about", "/software", "/industries", "/hardware", "/integration", "/features", "/pricing", "/contact", "/demo", "/privacy-policy", "/terms", "/delete-account"];
  return [...pages, ...products.map(href)].map((path) => ({ url: base + path }));
}
