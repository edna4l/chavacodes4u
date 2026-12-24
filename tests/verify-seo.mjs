// Run against a locally built production-mode server: node tests/verify-seo.mjs
import assert from "node:assert/strict";
import { publicPages } from "../src/lib/public-pages.ts";
import { SITE_ORIGIN, canonicalUrl } from "../src/lib/seo.ts";

const base = process.argv[2] || "http://127.0.0.1:3002";
async function get(path) {
  const response = await fetch(base + path, { redirect: "manual", headers: { "User-Agent": "Googlebot" } });
  assert.equal(response.status, 200, path);
  return response.text();
}
function attr(tag, name) {
  return tag.match(new RegExp(`\\s${name}="([^"]*)"`, "i"))?.[1];
}
function pairs(html, tagName, key, value, output) {
  return [...html.matchAll(new RegExp(`<${tagName}\\b[^>]*>`, "gi"))]
    .map(match => match[0])
    .filter(tag => attr(tag, key) === value)
    .map(tag => attr(tag, output));
}

const sitemap = await get("/sitemap.xml");
assert.deepEqual([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]), publicPages.map(canonicalUrl));
const robots = await get("/robots.txt");
assert.ok(robots.includes(`Sitemap: ${SITE_ORIGIN}/sitemap.xml`));
assert.match(robots, /Disallow: \/api\//);
assert.doesNotMatch(robots, /Disallow: \/\s*$/m);
for (const path of [...publicPages, "/portfolio", "/blog", "/blog/hello-world", "/contact?utm_source=seo-test"]) {
  const html = await get(path);
  const expected = canonicalUrl(path.split("?")[0]);
  assert.deepEqual(pairs(html, "link", "rel", "canonical", "href").map(value => new URL(value).href), [expected], path);
  assert.deepEqual(pairs(html, "meta", "property", "og:url", "content").map(value => new URL(value).href), [expected], path);
  assert.equal(pairs(html, "meta", "property", "og:title", "content").length, 1, path);
  assert.equal(pairs(html, "meta", "name", "twitter:title", "content").length, 1, path);
  assert.ok(!pairs(html, "meta", "name", "robots", "content").some(value => value?.includes("noindex")), path);
  console.log("PASS", path, expected);
}
const contact = await get("/contact");
assert.match(contact, /name="email"/);
assert.match(contact, /name="need"/);
assert.match(contact, /Request a quote/);
console.log("PASS sitemap, robots.txt, all canonical/social URLs and contact form rendering.");
