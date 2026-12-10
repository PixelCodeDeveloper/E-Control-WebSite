import type { MetadataRoute } from "next";
import { nav, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url || "http://localhost:3000";
  return ["", ...nav.map((n) => n.href), "/privacy-policy", "/terms", "/delete-account"].map((path) => ({ url: base + path }));
}
