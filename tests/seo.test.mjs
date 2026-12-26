import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { SITE_ORIGIN, canonicalUrl, pageMetadata } from "../src/lib/seo.ts";
import { publicPages } from "../src/lib/public-pages.ts";

const source = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("all 13 canonical sitemap URLs use the same www origin and are distinct", () => {
  assert.equal(SITE_ORIGIN, "https://www.chavacodes4u.com");
  assert.equal(publicPages.length, 13);
  const urls = publicPages.map(canonicalUrl);
  assert.equal(new Set(urls).size, 13);
  for (const [i, url] of urls.entries()) {
    assert.equal(new URL(url).origin, SITE_ORIGIN);
    assert.equal(new URL(url).pathname, publicPages[i]);
  }
  assert.match(source("src/app/sitemap.ts"), /publicPages\.map\(path => \(\{ url: canonicalUrl\(path\) \}\)\)/);
  assert.match(source("src/app/robots.ts"), /sitemap: canonicalUrl\("\/sitemap\.xml"\)/);
});

test("metadata is route-specific, including quote URLs without tracking parameters", () => {
  for (const path of [...publicPages, "/portfolio", "/blog", "/blog/hello-world"]) {
    const meta = pageMetadata(path, { title: "Example", description: "Description" });
    assert.equal(meta.alternates.canonical, SITE_ORIGIN + path);
    assert.equal(meta.openGraph.url, meta.alternates.canonical);
    assert.equal(meta.openGraph.title, meta.title);
    assert.equal(meta.twitter.description, meta.description);
  }
  for (const path of [...publicPages, "/portfolio", "/blog"]) {
    const route = path === "/" ? "src/app/page.tsx" : `src/app${path}/page.tsx`;
    assert.ok(source(route).includes(`pageMetadata("${path}",`), route);
  }
  assert.ok(source("src/app/blog/[slug]/page.tsx").includes('pageMetadata(`/blog/${encodeURIComponent(slug)}`'));
  assert.doesNotMatch(source("src/app/layout.tsx"), /alternates:|openGraph:/);
});

test("preview robots and sitemap protections remain intact", () => {
  assert.match(source("src/app/layout.tsx"), /VERCEL_ENV === "preview" \? \{ robots: \{ index: false, follow: false \}/);
  assert.match(source("src/app/robots.ts"), /VERCEL_ENV === "preview"\) return \{ rules: \{ userAgent: "\*", disallow: "\/" \}/);
  assert.match(source("src/app/sitemap.ts"), /VERCEL_ENV === "preview"\) return \[\]/);
});
