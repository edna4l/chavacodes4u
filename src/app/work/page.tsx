import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { work } from "@/data/work";
import ProjectCard from "@/components/ProjectCard";

export const metadata: Metadata = pageMetadata("/work", { title: "Work | chavacodes4u", description: "Website projects, founder products, and creative samples." });

export default function Work() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-20 space-y-12 sm:space-y-16">
      <header className="max-w-3xl space-y-4">
        <p className="text-sm font-semibold text-indigo-700">Portfolio</p>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-950">Real ideas. Real digital experiences.</h1>
        <p className="text-lg leading-relaxed text-slate-600">Explore client work, products I have built as a founder, and creative examples. Each project tells the story behind the design.</p>
      </header>
      <section className="space-y-6" aria-labelledby="projects"><h2 id="projects" className="text-2xl font-bold text-slate-950">Featured projects</h2><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">{work.filter(w => w.featured).map(item => <ProjectCard key={item.slug} item={item} />)}</div></section>
      <section className="space-y-6" aria-labelledby="samples"><h2 id="samples" className="text-2xl font-bold text-slate-950">More creative samples</h2><div className="grid sm:grid-cols-2 gap-5">{work.filter(w => !w.featured).map(item => <ProjectCard key={item.slug} item={item} />)}</div></section>
      <section className="rounded-3xl bg-indigo-950 p-7 sm:p-10 text-white flex flex-wrap items-center justify-between gap-5"><h2 className="text-2xl font-bold">Let&apos;s build something for your business.</h2><Link href="/contact" className="rounded-xl bg-white px-5 py-3 font-semibold text-indigo-950">Request a quote</Link></section>
    </div>
  );
}
