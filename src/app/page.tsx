import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import Image from "next/image";
import { work } from "@/data/work";
import WebPackages from "@/components/WebPackages";
import ProjectCard from "@/components/ProjectCard";
import FounderProfile from "@/components/FounderProfile";
import ServiceFAQ from "@/components/ServiceFAQ";

export const metadata: Metadata = pageMetadata("/", {
  title: "ChavaCodes4U — Web Design & Development for Small Businesses",
  description: "Independent website design, development, and website fixes for small businesses, creators, and founders. Request a quote from Edna.",
});

const featured = work.filter((w) => w.featured && w.slug !== "got-junk-website");

export default function Home() {
  return (
    <div>
      <section className="overflow-hidden bg-gradient-to-br from-indigo-950 via-indigo-900 to-violet-800 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-20 lg:py-24 grid lg:grid-cols-2 gap-9 lg:gap-16 items-center">
          <div className="space-y-7">
            <p className="text-sm font-semibold tracking-wide text-indigo-200">Independent web design &amp; development</p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight text-white">
              Your business deserves a <span className="text-violet-200">website that works.</span>
            </h1>
            <p className="text-lg leading-relaxed text-indigo-100 max-w-xl">I help small businesses get found, look professional, and give customers an easy way to get in touch. Need a new website or just a fix? You can work directly with me, Edna.</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact" className="rounded-xl bg-white px-6 py-3.5 font-semibold text-indigo-950 hover:bg-indigo-100">Get a quote</Link>
              <Link href="/work" className="rounded-xl border border-indigo-300 bg-white/10 px-6 py-3.5 font-semibold text-white hover:bg-white/20">See my work</Link>
            </div>
            <p className="text-sm text-indigo-100">Website fixes from $99 · New websites from $349 · No-obligation quotes</p>
          </div>
          <Link href="/work/got-junk-website" className="block rounded-3xl bg-white p-3 shadow-xl shadow-indigo-950/40 border border-indigo-100 group">
            <div className="rounded-2xl overflow-hidden bg-slate-100">
              <Image src="/work/got-junk-hero.png" alt="Screenshot of the Got Junk business website" width={1200} height={750} className="w-full h-auto" priority />
            </div>
            <div className="flex items-center justify-between gap-3 p-4">
              <div><p className="text-xs text-slate-500">Featured website project</p><p className="font-semibold text-slate-900">Got Junk</p></div>
              <span className="text-sm font-semibold text-indigo-700 group-hover:underline">Case study →</span>
            </div>
          </Link>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <section className="py-12 sm:py-20 space-y-8">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">Find the right starting point.</h2>
            <p className="text-slate-600 leading-relaxed">From a quick repair to a complete small business site, choose the help you actually need.</p>
          </div>
          <WebPackages />
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3"><Link href="/services" className="inline-block text-sm font-semibold text-indigo-700 hover:underline">See all services, including creative support →</Link><Link href="/contact?service=Not%20sure%20yet" className="text-sm font-semibold text-indigo-700 hover:underline">Not sure what you need? Ask Edna →</Link></div>
        </section>

        <section className="py-12 sm:py-16 border-t border-slate-200 grid lg:grid-cols-2 gap-10 items-center">
          <div className="rounded-3xl overflow-hidden bg-slate-100 border border-slate-200">
            <Image src="/work/got-junk-services.png" alt="Got Junk website services section" width={1200} height={750} className="w-full h-auto" />
          </div>
          <div className="space-y-5">
            <p className="text-sm font-semibold text-indigo-700">Featured case study</p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-950">Built for a real local business.</h2>
            <p className="leading-relaxed text-slate-600">I designed and built Got Junk’s custom Next.js website from scratch, launching it in approximately 12 hours of development after the client approved the design. The live site features a working contact-form backend, SEO, and uptime monitoring.</p>
            <Link href="/work/got-junk-website" className="inline-block font-semibold text-indigo-700 hover:underline">Explore the Got Junk project →</Link>
          </div>
        </section>

        <section className="py-12 sm:py-16 border-t border-slate-200 space-y-8">
          <div className="flex flex-wrap items-baseline justify-between gap-4"><h2 className="text-3xl font-bold tracking-tight">More of my work</h2><Link href="/work" className="font-semibold text-sm text-indigo-700 hover:underline">View full portfolio →</Link></div>
          <div className="grid sm:grid-cols-2 gap-5">
            {featured.map(item => <ProjectCard key={item.slug} item={item} />)}
          </div>
        </section>

        <section className="border-t border-slate-200 py-12 sm:py-16 space-y-8">
          <h2 className="text-3xl font-bold tracking-tight">How we work together</h2>
          <ol className="grid sm:grid-cols-3 gap-8">
            {[["Tell me what you need", "Share your goals, current website, budget, and timeline."], ["Agree on the details", "We confirm the scope, deliverables, and price before work starts."], ["Build, review, and deliver", "I build or update your site, share it for review, and help you get it ready to launch."]].map(([title, body]) => <li key={title}><h3 className="font-semibold text-lg">{title}</h3><p className="mt-2 text-slate-600 leading-relaxed text-sm">{body}</p></li>)}
          </ol>
        </section>

        <section className="mb-12"><FounderProfile /></section>
        <section className="mb-12"><ServiceFAQ /></section>
      </div>
    </div>
  );
}
