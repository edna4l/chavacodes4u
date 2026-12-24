import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import FounderProfile from "@/components/FounderProfile";

export const metadata: Metadata = pageMetadata("/about", {
  title: "About | chavacodes4u",
  description: "Meet Edna, founder of ChavaCodes4U and independent website developer.",
});

const credentials = [
  "Web development with React and Next.js",
  "Got Junk business website project",
  "Creator of My Stax Planner",
  "Founder of Violets & Vibes",
  "Creator of MyFormsVault",
  "AI prompts, content planning, and visual direction",
  "Website copy, product messaging, and launch strategy",
];

export default function About() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
      <div className="space-y-2 mb-8 sm:mb-12">
        <p className="text-xs font-semibold tracking-widest text-indigo-700 uppercase">
          About Me
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-gray-900">Hi, I&apos;m Edna.</h1>
      </div>

      <div className="mb-12"><FounderProfile showAboutLink={false} /></div>
      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
        {/* Left: text */}
        <div className="space-y-8">
          <div className="space-y-4">
            <h2 className="font-semibold text-gray-900">Who I am</h2>
            <p className="text-gray-600 leading-relaxed">
              I&apos;m an independent website developer and the founder of ChavaCodes4U. I build websites and digital products that turn everyday ideas into practical tools and online experiences.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="font-semibold text-gray-900">What I do</h2>
            <p className="text-gray-600 leading-relaxed">
              I build mobile-friendly websites, improve existing sites, and help businesses communicate what they do. I also offer content, prompts, and launch materials when a project needs creative support.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="font-semibold text-gray-900">Why this matters to me</h2>
            <p className="text-gray-600 leading-relaxed">
              I care about helping people explain their ideas clearly — especially
              people who feel overwhelmed by tech, content, or getting started online.
              The internet doesn&apos;t need more noise. It needs better explanations.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="font-semibold text-gray-900">Projects & skills</h2>
            <ul className="space-y-2.5">
              {credentials.map((c) => (
                <li key={c} className="flex items-start gap-2.5 text-sm text-gray-600">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rounded-3xl bg-indigo-50 border border-indigo-100 p-8 space-y-4">
          <h2 className="text-xl font-bold text-indigo-950">See what I build</h2>
          <p className="text-slate-700 leading-relaxed">Explore my business website project, founder projects, and creative samples to get a feel for my approach.</p>
          <Link href="/work" className="inline-block text-indigo-700 font-semibold hover:underline">Explore my portfolio →</Link>
        </div>
      </div>

      {/* CTA */}
      <div className="mt-12 pt-10 border-t border-gray-100 text-center space-y-4">
        <p className="text-xl font-semibold text-gray-900">
          Want to work together?
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center px-6 py-3 rounded-full bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition-colors"
        >
          Get in Touch
        </Link>
      </div>
    </div>
  );
}
