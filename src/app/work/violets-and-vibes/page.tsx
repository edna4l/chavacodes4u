import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import ProjectScreenshot from "@/components/ProjectScreenshot";
import CaseStudyLayout from "@/components/CaseStudyLayout";

const liveUrl = "https://www.violetsandvibes.com/";
const demoUrl = "https://www.violetsandvibes.com/demo/";

export const metadata: Metadata = pageMetadata("/work/violets-and-vibes", {
  title: "Violets & Vibes | chavacodes4u",
  description: "Founder-built inclusive social and dating web application, with profile discovery, messaging, community events, a vertical media feed, and a public interactive demo.",
});

const created = [
  "Custom responsive branding, celestial portrait artwork, and botanical visual identity",
  "Profile discovery, connection preferences, fictional member previews, and the Violets connection workspace",
  "Vertical scrolling Vibes media feed with motion and photo posts, sample likes, chat and sharing controls",
  "Sample post composer, messaging flows, community discussions, events, notifications, and profile customization",
  "Supabase-backed member architecture and authentication for the private experience",
  "Standalone interactive public demo that works without a member account or the private database",
];

const tools = [
  "React",
  "TypeScript",
  "Vite",
  "Tailwind CSS",
  "Supabase",
  "HTML / CSS / JavaScript",
  "Visual Studio Code",
  "GitHub",
  "Responsive UX/UI",
];

const proofCards = [
  { image: "member-access.jpg", label: "Member access", text: "A redesigned access screen with softened floral edges, a cohesive dark palette, and a clear public demo option." },
  { image: "discover.jpg", label: "Profile discovery", text: "Browse fictional profiles and connection preferences in the interactive discovery workspace." },
  { image: "profile-preview.jpg", label: "Member profile preview", text: "Explore a sample profile, interests, conversation prompts, and a simulated connection action." },
  { image: "connections.jpg", label: "Violets connections", text: "A fictional connection workspace with matches and access to sample conversations." },
  { image: "vibes-feed.jpg", label: "Vertical Vibes media feed", text: "Swipe or scroll through sample motion clips and photo posts, with simulated engagement controls." },
  { image: "add-vibe.jpg", label: "Post composer", text: "Choose sample media and enter a caption to create a temporary fictional post." },
  { image: "chat.jpg", label: "Messaging", text: "A sample conversation flow that does not send real messages." },
  { image: "social-events.jpg", label: "Community and events", text: "Explore fictional discussions and try a sample event RSVP without making a real reservation." },
  { image: "alerts.jpg", label: "Activity and notifications", text: "Local demo alerts illustrate feedback from the fictional interactions." },
];

export default function VioletsAndVibes() {
  return (
    <CaseStudyLayout
      title="Violets &amp; Vibes"
      label="Founder Project · Full-Stack Social Application · Product Design"
      summary="An inclusive, women-centered social and dating web application that I envisioned, designed, and developed to support friendship, dating, and meaningful community connection."
      liveUrl={liveUrl}
      demoUrl={demoUrl}
    >
      <section className="rounded-3xl border border-indigo-100 bg-indigo-50 p-6 sm:p-8 space-y-4">
        <p className="text-sm font-semibold text-indigo-700">Interactive public demo · No login required</p>
        <h2 className="text-2xl font-bold text-slate-950">Find your people. Feel the vibe.</h2>
        <p className="text-slate-600 leading-relaxed">
          Try profile discovery, connections, messaging, community events, and the vertical
          Vibes media feed without creating an account. All profiles, conversations, and
          events in the public demo are fictional; interactions stay in the current tab
          until reset or refresh. No real member records or private messages are accessed.
        </p>
        <p className="text-sm text-slate-700 leading-relaxed">
          The live website and public demo are available. Private member sign-in, registration,
          and password recovery are temporarily paused while backend services are unavailable.
        </p>
      </section>

      <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <ProjectScreenshot src="/work/violets-and-vibes/homepage.jpg" alt="Violets & Vibes homepage with celestial portrait, violet botanicals, and public demo button" wide />
        <figcaption className="p-4 sm:p-5 space-y-1">
          <h2 className="font-bold text-slate-950">Custom botanical and celestial branding</h2>
          <p className="text-sm text-slate-600 leading-relaxed">The updated public homepage brings together illuminated artwork, violet florals, blended edge patterns, and a consistent visual identity.</p>
        </figcaption>
      </figure>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-gray-900">The Goal</h2>
        <p className="text-gray-600 leading-relaxed">
          I wanted to create a more intentional, welcoming space for women, inclusive of transgender
          women and non-binary people who align with a women-centered community. Friendship,
          dating, and community are all part of the experience, with safety-first design as a goal.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-gray-900">What I Built</h2>
        <p className="text-gray-600 leading-relaxed">As independent founder and designer/developer, I took the original product concept through branding, UI/UX, development, backend integration, and deployment.</p>
        <ul className="space-y-2.5">
          {created.map((item) => (
            <li key={item} className="flex items-start gap-3 text-gray-600">
              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-6">
        <h2 className="text-xl font-bold text-gray-900">Product Features &amp; Interactive Workflows</h2>
        <p className="text-gray-600 leading-relaxed">
          These are actual captures of the redesigned public pages and fictional demo,
          not product mockups. Select any screenshot to enlarge it.
        </p>
        <div className="grid sm:grid-cols-2 gap-6 items-start">
          {proofCards.map((card) => (
            <figure key={card.label} className="rounded-2xl border border-gray-100 overflow-hidden hover:border-indigo-200 hover:shadow-sm transition-all">
              <ProjectScreenshot src={`/work/violets-and-vibes/${card.image}`} alt={card.label} />
              <figcaption className="p-5 space-y-2">
                <h3 className="font-bold text-slate-950">{card.label}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{card.text}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-gray-900">Tools &amp; Skills</h2>
        <div className="flex flex-wrap gap-2">
          {tools.map((tool) => (
            <span key={tool} className="px-3 py-1 text-sm rounded-full bg-indigo-50 text-indigo-700 font-medium">{tool}</span>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-gray-900">What This Project Shows</h2>
        <p className="text-gray-600 leading-relaxed">
          Violets &amp; Vibes demonstrates my ability to turn an original product idea into a
          deployed interactive application, create a cohesive design system, build complex
          user workflows, and adapt the public experience when a backend dependency is unavailable.
        </p>
      </section>

      <section className="space-y-3 pb-4">
        <h2 className="text-xl font-bold text-gray-900">What&apos;s Next</h2>
        <p className="text-gray-600 leading-relaxed">
          Restore and verify authenticated member services when the backend is available,
          continue accessibility and device testing, and gather feedback from the intended community.
        </p>
      </section>
    </CaseStudyLayout>
  );
}
