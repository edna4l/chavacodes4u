export interface WorkItem {
  slug: string;
  title: string;
  label: string;
  summary: string;
  featured: boolean;
  tags: string[];
  image?: string;
  imageAlt?: string;
  status?: string;
}

export const work: WorkItem[] = [
  {
    slug: "got-junk-website",
    image: "/work/got-junk-hero.png", imageAlt: "Got Junk website homepage", status: "Client website",
    title: "Got Junk",
    label: "Full-Stack Website · Next.js Development · SEO · Backend Integration",
    summary:
      "Custom Next.js website for a local junk-removal business, launched in approximately 12 hours of development after design approval, with a working contact form and SEO.",
    featured: true,
    tags: ["Next.js", "Full-Stack Development", "SEO", "Deployment"],
  },
  {
    slug: "violets-and-vibes",
    image: "/work/violets-and-vibes-homepage.png", imageAlt: "Violets & Vibes homepage", status: "Founder project",
    title: "Violets & Vibes",
    label: "Founder Project · Website · Brand Strategy · AI Content",
    summary:
      "Women-centered connection platform for friendship, dating, and community.",
    featured: true,
    tags: ["Brand Strategy", "Website", "AI Content", "Product"],
  },
  {
    slug: "myformsvault",
    image: "/work/myformsvault-landing.png", imageAlt: "MyFormsVault landing page", status: "Founder project",
    title: "MyFormsVault",
    label: "Chrome Extension · Product Concept · Landing Page Copy",
    summary:
      "Web app and browser extension designed to make repeated form filling easier.",
    featured: true,
    tags: ["Product Concept", "Copywriting", "Chrome Extension"],
  },
  {
    slug: "my-stax-planner",
    title: "My Stax Planner",
    label: "Progressive Web App · Offline-first · Product Design",
    summary: "An original, customizable digital planner with local data recovery, offline use, and user-approved updates.",
    featured: true,
    image: "/work/my-stax/board.webp", imageAlt: "My Stax Planner Board with colorful cards and stacks", status: "Release candidate",
    tags: ["React", "PWA", "Offline-first", "Device testing"],
  },
  {
    slug: "ai-prompt-samples",
    image: "/work/image-prompt-samples.png", imageAlt: "AI-generated visual prompt examples", status: "Creative samples",
    title: "AI Content & Visual Prompt Samples",
    label: "Prompt Engineering · AI Visual Direction",
    summary:
      "Short-form hooks, image prompts, video scripts, and carousel concepts.",
    featured: true,
    tags: ["Prompt Engineering", "AI Visuals", "Content"],
  },
  {
    slug: "social-hooks",
    title: "Social Media Hook Samples",
    label: "Short-Form Content Strategy",
    summary:
      "Hook writing for animal rescues, lifestyle brands, and community platforms.",
    featured: false,
    tags: ["Content Strategy", "Copywriting", "Social Media"],
  },
  {
    slug: "landing-page-rewrite",
    title: "Landing Page Rewrite Sample",
    label: "Copywriting · Website Messaging",
    summary:
      "A before-and-after showing how to turn weak website copy into something that converts.",
    featured: false,
    tags: ["Copywriting", "Website Messaging", "Conversion"],
  },
];
