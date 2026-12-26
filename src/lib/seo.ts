import type { Metadata } from "next";

export const SITE_ORIGIN = "https://www.chavacodes4u.com";

export function canonicalUrl(path: `/${string}`) {
  return `${SITE_ORIGIN}${path}`;
}

// Each route supplies its own path and copy; never inherit the homepage URL.
export function pageMetadata(path: `/${string}`, copy: { title: string; description: string }): Metadata {
  const url = canonicalUrl(path);
  return {
    ...copy,
    alternates: { canonical: url },
    openGraph: { ...copy, url, type: "website", siteName: "ChavaCodes4U" },
    twitter: { ...copy, card: "summary" },
  };
}
