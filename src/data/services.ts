export const webPackages = [
  { name: "Quick Website Fix", price: "$99", description: "Already have a website? Get one small, clearly defined issue taken care of.", includes: ["One scoped website issue", "Mobile layout, broken link, or content fix", "Before-and-after verification"], best: "An existing website that needs a small update." },
  { name: "One-Page Website", price: "$349", description: "A clean, mobile-friendly home for your business, service, or next big idea.", includes: ["One responsive page", "Services, about, and contact sections", "Basic search metadata", "One revision round"], best: "Local businesses, freelancers, and new ventures." },
  { name: "Small Business Website", price: "$599", description: "A polished multi-page site that makes it easy for customers to find and contact you.", includes: ["Up to five responsive pages", "Contact form setup", "Basic search metadata", "Two revision rounds"], best: "Established businesses ready for a more complete online presence." },
];

export const webTerms = "Starting prices in USD. Final quotes depend on scope, existing code, and content readiness. Domain names, hosting, paid third-party services, ongoing maintenance, and complex integrations are quoted separately. You approve the scope and price before work begins.";

export const creativeServiceNames = ["Content Starter Pack", "Landing Page Review", "AI Visual Prompt Pack", "Launch Mini-Kit"];

export const projectTypes = [...webPackages.map((p) => p.name), ...creativeServiceNames, "Website redesign or other web project", "AI content or creative support", "Not sure yet"];

export function quoteHref(service: string) {
  return "/contact?service=" + encodeURIComponent(service);
}

export function validService(value: string | string[] | undefined) {
  return typeof value === "string" && projectTypes.includes(value) ? value : "";
}
