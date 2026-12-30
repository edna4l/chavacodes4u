export const publicPages = [
  "/", "/about", "/services", "/contact", "/work",
  "/work/got-junk-website", "/work/violets-and-vibes", "/work/myformsvault",
  "/work/my-stax-planner", "/work/the-last-memory", "/work/ai-prompt-samples", "/work/social-hooks",
  "/work/landing-page-rewrite", "/privacy",
] as const;

export function isKnownVisitPath(path: unknown) {
  return typeof path === "string" && ([...publicPages, "/portfolio", "/blog", "/blog/hello-world"] as string[]).includes(path);
}
