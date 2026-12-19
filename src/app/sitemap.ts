import type { MetadataRoute } from "next";
import { publicPages } from "@/lib/public-pages";

export default function sitemap(): MetadataRoute.Sitemap {
  if (process.env.VERCEL_ENV === "preview") return [];
  return publicPages.map(path => ({ url: `https://chavacodes4u.com${path}` }));
}
