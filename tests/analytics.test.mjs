import { test } from "node:test";
import assert from "node:assert/strict";
import { analyticsAllowed, validAnalyticsId, publicReferrer, analyticsEvents, trackEvent } from "../src/lib/analytics.ts";
import { isKnownVisitPath, publicPages } from "../src/lib/public-pages.ts";

test("analytics only permits the live site and honors privacy signals", () => {
  assert.equal(analyticsAllowed("chavacodes4u.com", null, false), true);
  assert.equal(analyticsAllowed("www.chavacodes4u.com", "0", false), true);
  for (const host of ["127.0.0.1", "localhost", "preview.vercel.app", "chavacodes4u.com.evil.test"]) assert.equal(analyticsAllowed(host, null, false), false);
  assert.equal(analyticsAllowed("chavacodes4u.com", "1", false), false);
  assert.equal(analyticsAllowed("chavacodes4u.com", "yes", false), false);
  assert.equal(analyticsAllowed("chavacodes4u.com", null, true), false);
});
test("analytics ID must be a UUID, and events contain no form fields", () => {
  assert.equal(validAnalyticsId("94db1cb1-74f4-4a40-ad6c-962362670409"), true);
  for (const value of [undefined, "", "bad", "https://example.com"]) assert.equal(validAnalyticsId(value), false);
  assert.deepEqual([...analyticsEvents], ["quote_click", "form_start", "form_submit_attempt", "form_accepted"]);
  assert.doesNotThrow(() => trackEvent("form_accepted"));
});
test("only referring origin is retained; known page paths exclude scanner requests", () => {
  assert.equal(publicReferrer("https://example.com/private?email=person@example.com#x"), "https://example.com");
  assert.equal(publicReferrer("javascript:alert(1)"), "");
  assert.equal(publicReferrer(null), "");
  for (const path of publicPages) assert.equal(isKnownVisitPath(path), true);
  for (const path of ["/sitemap.xml", "/sitemap-index.xml", "/api/visit", "/contact?email=x", "<script>", undefined]) assert.equal(isKnownVisitPath(path), false);
});
