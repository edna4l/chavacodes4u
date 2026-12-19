import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import ts from "typescript";

const source = readFileSync(new URL("../src/data/services.ts", import.meta.url), "utf8");
const js = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const { webPackages, creativeServiceNames, projectTypes, quoteHref, validService } = await import("data:text/javascript;base64," + Buffer.from(js).toString("base64"));
test("all listed packages round-trip through quote URLs", () => {
  for (const service of [...webPackages.map(p => p.name), ...creativeServiceNames, "Not sure yet"]) {
    const url = new URL(quoteHref(service), "https://example.test");
    assert.equal(url.pathname, "/contact");
    assert.equal(validService(url.searchParams.get("service")), service);
    assert.ok(projectTypes.includes(service));
  }
});
test("unrecognized, missing, and duplicate selections fall back to empty", () => {
  for (const value of [undefined, "", "unknown", ["Quick Website Fix", "One-Page Website"], "<script>"]) assert.equal(validService(value), "");
});
