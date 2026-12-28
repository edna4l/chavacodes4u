import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const source = path => readFileSync(new URL(path, root), "utf8");

test("both demo case studies show a primary public demo link and explain fictional data", () => {
  const layout = source("src/components/CaseStudyLayout.tsx");
  assert.match(layout, /demoUrl\?: string/);
  assert.match(layout, /Explore interactive demo/);
  for (const [slug, domain] of [["myformsvault", "myformsvault.com"], ["violets-and-vibes", "violetsandvibes.com"]]) {
    const page = source(`src/app/work/${slug}/page.tsx`);
    assert.ok(page.includes(`https://www.${domain}/demo`));
    assert.match(page, /demoUrl=\{demoUrl\}/);
    assert.match(page, /No login required/);
    assert.match(page, /fictional/);
  }
});

test("new gallery and thumbnail references point to present local assets", () => {
  const mf = source("src/app/work/myformsvault/page.tsx");
  const vv = source("src/app/work/violets-and-vibes/page.tsx");
  const work = source("src/data/work.ts");
  const paths = [
    ...Array.from(mf.matchAll(/"(\/work\/myformsvault\/[^"]+\.(?:jpg|webp))"/g), match => match[1]),
    "/work/violets-and-vibes/homepage.jpg",
    ...Array.from(vv.matchAll(/image: "([^"]+\.jpg)"/g), match => "/work/violets-and-vibes/" + match[1]),
  ];
  assert.ok(paths.length >= 12);
  for (const path of paths) assert.ok(existsSync(new URL("public" + path, root)), path);
  assert.match(work, /\/work\/violets-and-vibes\/homepage\.jpg/);
  assert.match(work, /\/work\/myformsvault\/demo-dashboard\.webp/);
  assert.doesNotMatch(work, /Chrome Extension · Product Concept/);
});

test("the legacy portfolio list links to all four actual case studies", () => {
  const projects = JSON.parse(source("src/data/projects.json"));
  for (const slug of ["got-junk-website", "my-stax-planner", "myformsvault", "violets-and-vibes"]) {
    assert.equal(projects.find(p => p.slug === slug)?.url, `/work/${slug}`);
  }
  assert.ok(projects.every(p => p.url !== "#"));
});
