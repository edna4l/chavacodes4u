import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";

test("My Stax gallery contains ten local WebP screenshots and a real Board thumbnail", () => {
  const page = readFileSync(new URL("../src/app/work/my-stax-planner/page.tsx", import.meta.url), "utf8");
  const work = readFileSync(new URL("../src/data/work.ts", import.meta.url), "utf8");
  const files = [...page.matchAll(/file: "([a-z-]+)"/g)].map(match => match[1]);
  assert.equal(files.length, 10);
  assert.equal(new Set(files).size, files.length);
  for (const name of files) {
    const path = new URL(`../public/work/my-stax/${name}.webp`, import.meta.url);
    assert.ok(existsSync(path), `Missing screenshot: ${name}`);
    const bytes = readFileSync(path);
    assert.equal(bytes.toString("ascii", 0, 4), "RIFF");
    assert.equal(bytes.toString("ascii", 8, 12), "WEBP");
  }
  assert.match(work, /image: "\/work\/my-stax\/board\.webp"/);
  assert.match(page, /Natural authentication expiration remains/);
});
