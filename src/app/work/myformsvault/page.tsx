import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import ProjectScreenshot from "@/components/ProjectScreenshot";
import CaseStudyLayout from "@/components/CaseStudyLayout";

const liveUrl = "https://www.myformsvault.com";
const demoUrl = "https://www.myformsvault.com/demo";

export const metadata: Metadata = pageMetadata("/work/myformsvault", {
  title: "MyFormsVault | chavacodes4u",
  description: "Full-stack web app and Chrome extension for importing, organizing, and autofilling repeated forms. Explore a standalone public demo without signing in.",
});

const created = [
  "Next.js web application with Supabase authentication, database integration, and Prisma",
  "Reusable household vault with templates and family profiles",
  "OCR-backed form import and a field-mapping workflow",
  "Chrome extension with household-aware autofill and API-key authentication",
  "Responsive landing page, product messaging, and workflow-based interface",
  "Standalone no-login demo with sample templates, fictional profiles, and temporary drafts",
];

const tools = [
  "Next.js / React",
  "TypeScript",
  "Supabase",
  "Prisma ORM",
  "Chrome Extension (MV3)",
  "Vercel",
  "Responsive UI/UX",
  "Workflow automation",
];

const proof = [
  {
    image: "/work/myformsvault/landing.jpg",
    title: "Product landing page",
    text: "Clear product messaging and a responsive visual identity for reusable forms and household workflows.",
    portrait: false,
  },
  {
    image: "/work/myformsvault/templates.jpg",
    title: "Reusable templates",
    text: "Template-led workflows for school, medical, household, and intake forms.",
    portrait: false,
  },
  {
    image: "/work/myformsvault/mobile-autofill.webp",
    title: "Mobile autofill demonstration",
    text: "A real mobile capture of the public demo, using a fictional household profile to fill a sample form.",
    portrait: true,
  },
];

export default function MyFormsVault() {
  return (
    <CaseStudyLayout
      title="MyFormsVault"
      label="Founder Project · Full-Stack App · Chrome Extension · Workflow Automation"
      summary="A web app and browser extension designed to make repeated paperwork less repetitive, with reusable household profiles, customizable forms, and a public demo anyone can explore."
      liveUrl={liveUrl}
      demoUrl={demoUrl}
    >
      <section className="rounded-3xl border border-indigo-100 bg-indigo-50 p-6 sm:p-8 space-y-4">
        <p className="text-sm font-semibold text-indigo-700">Interactive public demo · No login required</p>
        <h2 className="text-2xl font-bold text-slate-950">From reusable information to a filled form.</h2>
        <p className="text-slate-600 leading-relaxed">
          Try sample templates, explore fictional household profiles, map a sample form,
          fill form fields, and save a temporary draft. Demo changes remain in the current
          browser tab until refresh or reset. No real records, uploads, or live submissions are involved.
        </p>
        <p className="text-sm text-slate-700 leading-relaxed">
          Sign-in is reserved for authorized private workspace access. The public demo does not
          bypass authentication or connect to private household records.
        </p>
      </section>

      <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <ProjectScreenshot src="/work/myformsvault/demo-dashboard.webp" alt="MyFormsVault public demo dashboard with reusable templates, sample profiles, and temporary drafts" wide />
        <figcaption className="p-4 sm:p-5 space-y-1">
          <h2 className="font-bold text-slate-950">Public demo dashboard</h2>
          <p className="text-sm text-slate-600 leading-relaxed">A standalone workspace that lets visitors explore the product without creating an account.</p>
        </figcaption>
      </figure>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-gray-900">The Problem</h2>
        <p className="text-gray-600 leading-relaxed">
          Families, school offices, and care teams repeatedly enter the same details on forms.
          I wanted to make that process more manageable using reusable information and a clear,
          consistent workflow rather than starting over every time.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-gray-900">What I Built</h2>
        <ul className="space-y-2.5">
          {created.map((item) => (
            <li key={item} className="flex items-start gap-3 text-gray-600">
              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-5">
        <h2 className="text-xl font-bold text-gray-900">Product Features &amp; Responsive Design</h2>
        <p className="text-slate-600 leading-relaxed">Actual product captures showing the desktop experience and the interactive mobile demo. Select an image to enlarge it.</p>
        <div className="grid gap-5 sm:grid-cols-2 items-start">
          {proof.map((shot) => (
            <figure key={shot.title} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <ProjectScreenshot src={shot.image} alt={shot.title} portrait={shot.portrait} />
              <figcaption className="space-y-1 p-4 sm:p-5">
                <h3 className="font-bold text-slate-950">{shot.title}</h3>
                <p className="text-sm leading-relaxed text-slate-600">{shot.text}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-gray-900">Tools &amp; Skills</h2>
        <div className="flex flex-wrap gap-2">
          {tools.map((t) => (
            <span key={t} className="px-3 py-1 text-sm rounded-full bg-indigo-50 text-indigo-700 font-medium">{t}</span>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-gray-900">Project Status</h2>
        <p className="text-gray-600 leading-relaxed">
          The public landing page and interactive demo are available to explore. Features that
          work with real records, OCR uploads, publishing, or extension credentials remain
          part of the authenticated private workspace; they are not included in the public demo.
        </p>
      </section>

      <section className="space-y-3 pb-4">
        <h2 className="text-xl font-bold text-gray-900">What This Project Shows</h2>
        <p className="text-gray-600 leading-relaxed">
          MyFormsVault demonstrates my ability to design a full-stack product around a real
          workflow, integrate browser extension and backend functionality, and create a
          useful public experience without exposing private user information.
        </p>
      </section>
    </CaseStudyLayout>
  );
}
