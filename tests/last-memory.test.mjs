import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
const root = new URL("../", import.meta.url);
const read = p => readFileSync(new URL(p, root), "utf8");
test("The Last Memory appears in work and legacy portfolio, with a playable film case study", () => {
  assert.match(read("src/data/work.ts"), /slug: "the-last-memory"/);
  assert.equal(JSON.parse(read("src/data/projects.json")).find(p=>p.slug==="the-last-memory").url, "/work/the-last-memory");
  assert.match(read("src/app/work/the-last-memory/page.tsx"), /FilmPlayer/);
  const path="public/work/the-last-memory/";
  for (const file of ["cover.jpg","poster.jpg","storyboard.png","maya.jpg","daniel.jpg","archive.jpg","city.jpg"]) assert.ok(existsSync(new URL(path+file,root)),file);
  const stream = read(path+"stream/index.m3u8");
  const segments=[...stream.matchAll(/^part-\d+\.ts$/gm)].map(m=>m[0]);
  assert.equal(segments.length,8);
  for (const s of segments) assert.ok(existsSync(new URL(path+"stream/"+s,root)),s);
  const duration=[...stream.matchAll(/#EXTINF:([\d.]+)/g)].reduce((sum,m)=>sum+Number(m[1]),0);
  assert.ok(duration>=186&&duration<=189,duration);
  assert.match(stream,/#EXT-X-ENDLIST/);
});
