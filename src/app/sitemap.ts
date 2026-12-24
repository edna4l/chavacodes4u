import type { MetadataRoute } from "next";
import { canonicalUrl } from "@/lib/seo";
import { publicPages } from "@/lib/public-pages";

export default function sitemap(): MetadataRoute.Sitemap {
  if (process.env.VERCEL_ENV === "preview") return [];
  return publicPages.map(path => ({ url: canonicalUrl(path) }));
}
