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
    image: "/work/violets-and-vibes/homepage.jpg", imageAlt: "Violets & Vibes celestial botanical homepage", status: "Interactive public demo",
    title: "Violets & Vibes",
    label: "Founder Project · Full-Stack Social Application · Product Design",
    summary:
      "An inclusive women-centered social and dating web app with profile discovery, messaging, events, a vertical media feed, and a no-login public demo.",
    featured: true,
    tags: ["React", "TypeScript", "Supabase", "Product Design"],
  },
  {
    slug: "myformsvault",
    image: "/work/myformsvault/demo-dashboard.webp", imageAlt: "MyFormsVault no-login demo dashboard", status: "Interactive public demo",
    title: "MyFormsVault",
    label: "Full-Stack App · Chrome Extension · Workflow Automation",
    summary:
      "Full-stack form workflow app and Chrome extension with reusable household profiles, templates, autofill, form import, and a no-login public demo.",
    featured: true,
    tags: ["Next.js", "Supabase", "Chrome Extension", "Workflow Automation"],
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
    slug: "the-last-memory",
    title: "The Last Memory",
    label: "Independent Creative Project · AI-Assisted Filmmaking",
    summary: "A completed 3-minute science-fiction short film exploring memory, loss, and human connection, from original storyboard to cinematic post-production.",
    featured: true,
    image: "/work/the-last-memory/cover.jpg",
    imageAlt: "The Last Memory film artwork featuring Maya and Daniel Reyes",
    status: "Completed short film",
    tags: ["AI Filmmaking", "Creative Direction", "Video Editing"],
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
