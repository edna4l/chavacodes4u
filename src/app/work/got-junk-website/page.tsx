import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import ProjectScreenshot from "@/components/ProjectScreenshot";
import CaseStudyLayout from "@/components/CaseStudyLayout";

export const metadata: Metadata = pageMetadata("/work/got-junk-website", {
  title: "Got Junk | chavacodes4u",
  description:
    "Custom Next.js website for a California junk-removal business, built from scratch and launched in approximately 12 hours of development after design approval.",
});

const created = [
  "Designed and developed a custom Next.js 16 app from scratch (App Router, TypeScript, Tailwind CSS v4)",
  "Built a dual-channel contact form backend (email via Resend, SMS via Twilio) with honest failure reporting instead of a false success message",
  "Diagnosed and fixed a production bug where the hero text was permanently clipped on narrower phones",
  "Added LocalBusiness + FAQPage schema.org markup, robots.txt, and a sitemap for search visibility",
  "Connected the site to the business's Google Business Profile (embedded map, reviews link) and social accounts",
  "Found and cleaned up a duplicate, misconfigured Vercel deployment that was silently eating build minutes",
  "Set up a daily automated health check (GitHub Actions) that submits a real test request and alerts on delivery failure",
];

const tools = [
  "Visual Studio Code",
  "Next.js / React",
  "TypeScript",
  "Tailwind CSS",
  "Vercel deployment",
  "Resend + Twilio integration",
  "Google Business Profile / schema.org SEO",
  "Responsive debugging",
  "CI health monitoring",
];

const proofCards = [
  {
    image: "/work/got-junk-hero.png",
    label: "Homepage / Hero",
    text: "Designed a conversion-focused hero with call and text CTAs and trust badges, then refined the layout through responsive testing down to 320px-wide phones.",
    skills: ["Next.js", "Responsive design", "Conversion copy"],
  },
  {
    image: "/work/got-junk-services.png",
    label: "Services Grid",
    text: "A six-service grid using real job photos to showcase the business’s services and help customers understand the work.",
    skills: ["Component design", "Content structure"],
  },
  {
    image: "/work/got-junk-contact.png",
    label: "Contact + Live Google Map",
    text: "The contact form posts to a real backend that emails and texts the business owner, plus an embedded, interactive Google Map pulled from the business's actual listing.",
    skills: ["Backend integration", "Google Business Profile", "Form UX"],
  },
  {
    image: "/work/got-junk-mobile.png",
    label: "Mobile Experience",
    text: "Fixed a real production bug here: the hero text was getting permanently clipped on narrower phones because of a fixed aspect-ratio container — not just scrolled past, actually cut off. Replaced it with a content-driven min-height.",
    skills: ["Bug diagnosis", "Mobile-first debugging"],
  },
];

export default function GotJunkWebsite() {
  return (
    <CaseStudyLayout
      title="Got Junk"
      label="Full-Stack Website · Next.js Development · SEO · Backend Integration"
      summary="A custom full-stack website for a California Central Valley junk-removal business, designed around the client’s existing brand and built from scratch."
      liveUrl="https://www.gotjunkwehaul.com"
    >
      <section className="space-y-4" aria-labelledby="project-delivery">
        <h2 id="project-delivery" className="text-xl font-bold text-gray-900">Project Delivery</h2>
        <dl className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-indigo-100 bg-indigo-50 p-5">
            <dt className="text-sm font-medium text-indigo-700">Development to initial live launch</dt>
            <dd className="mt-2 text-3xl font-bold text-indigo-950">~12 hours</dd>
          </div>
          <div className="rounded-2xl border border-indigo-100 bg-indigo-50 p-5">
            <dt className="text-sm font-medium text-indigo-700">Final launch adjustments</dt>
            <dd className="mt-2 text-3xl font-bold text-indigo-950">Following day</dd>
          </div>
        </dl>
        <p className="text-sm text-gray-600 leading-relaxed">
          Development time is measured from client design approval to the initial launch.
          This is a project-specific achievement, not a guaranteed turnaround for every website.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-gray-900">The Goal</h2>
        <p className="text-gray-600 leading-relaxed">
          Create a professional website that reflects the client’s existing brand, showcases
          real services and job photos, and makes it easy for local customers to request
          estimates. The site also needed a maintainable technical foundation for SEO and
          reliable contact handling.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-gray-900">My Approach</h2>
        <ol className="list-decimal pl-5 space-y-2.5 text-gray-600 leading-relaxed">
          <li>Reviewed the client’s social media, brand colors, photographs, and services.</li>
          <li>Created an initial design draft and confirmed the direction with the client.</li>
          <li>Developed the approved website from scratch in Visual Studio Code using Next.js.</li>
          <li>Launched the initial site in approximately 12 hours of development and completed the final launch adjustments the following day.</li>
        </ol>
      </section>

      {/* What I created */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-gray-900">What I Created</h2>
        <p className="text-gray-600 leading-relaxed">The technical work below includes the original build and subsequent production improvements.</p>
        <ul className="space-y-2.5">
          {created.map((item) => (
            <li key={item} className="flex items-start gap-3 text-gray-600">
              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      </section>

      {/* Project Proof */}
      <section className="space-y-6">
        <h2 className="text-xl font-bold text-gray-900">What I Built</h2>
        <p className="text-gray-600 leading-relaxed">
          Got Junk is a live production website built to receive customer inquiries — not a
          concept or a mockup. These are actual screenshots of the deployed site.
        </p>
        <div className="grid sm:grid-cols-2 gap-6 items-start">
          {proofCards.map((card) => (
            <div
              key={card.label}
              className="rounded-2xl border border-gray-100 overflow-hidden hover:border-indigo-200 hover:shadow-sm transition-all"
            >
              <ProjectScreenshot src={card.image} alt={card.label} />
              <div className="p-5 space-y-3">
                <p className="text-xs font-semibold tracking-widest text-indigo-500 uppercase">
                  {card.label}
                </p>
                <p className="text-sm text-gray-600 leading-relaxed">{card.text}</p>
                <div className="flex flex-wrap gap-1.5">
                  {card.skills.map((s) => (
                    <span
                      key={s}
                      className="text-xs px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-600 font-medium"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tools */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-gray-900">Tools & Skills</h2>
        <div className="flex flex-wrap gap-2">
          {tools.map((t) => (
            <span
              key={t}
              className="px-3 py-1 text-sm rounded-full bg-indigo-50 text-indigo-700 font-medium"
            >
              {t}
            </span>
          ))}
        </div>
      </section>

      {/* Label */}
      <div className="inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold">
        Live in production
      </div>

      {/* Learned */}
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-gray-900">What I Learned</h2>
        <p className="text-gray-600 leading-relaxed">
          Shipping is different from building. The form worked in every test I ran — but it
          still failed silently in production because of a sender-domain restriction I hadn&apos;t
          hit locally, and the site still showed a false success message when it did. That
          taught me to treat &quot;does it work&quot; and &quot;does it tell the truth when it
          doesn&apos;t&quot; as two separate requirements, and to build a way to find out about
          failures automatically instead of waiting for a customer to mention it.
        </p>
      </section>

      {/* What I'd improve */}
      <section className="space-y-3 pb-4">
        <h2 className="text-xl font-bold text-gray-900">What I Would Improve Next</h2>
        <p className="text-gray-600 leading-relaxed">
          Split the single-page site into dedicated pages per service (junk removal, property
          cleanouts, equipment) with more photos and copy on each — more surface area for
          local search terms like &quot;junk removal near me&quot; than one homepage section
          can realistically cover.
        </p>
      </section>
    </CaseStudyLayout>
  );
}
