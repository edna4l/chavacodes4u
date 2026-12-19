import Image from "next/image";
import Link from "next/link";
import type { WorkItem } from "@/data/work";

export default function ProjectCard({ item }: { item: WorkItem }) {
  return (
    <Link href={`/work/${item.slug}`} className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:border-indigo-400 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600">
      {item.image && (
        <div className={`relative aspect-[16/10] overflow-hidden bg-indigo-50 ${item.slug === "my-stax-planner" ? "bg-gradient-to-br from-indigo-100 to-violet-50" : ""}`}>
          <Image src={item.image} alt={item.imageAlt ?? item.title} fill sizes="(min-width: 1024px) 560px, (min-width: 640px) 50vw, 100vw" className={`transition motion-safe:group-hover:scale-[1.025] ${item.slug === "my-stax-planner" ? "object-contain p-12" : "object-cover object-top"}`} />
        </div>
      )}
      <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
        {item.status && <p className="text-xs font-semibold text-indigo-700">{item.status}</p>}
        <h3 className="text-xl font-bold tracking-tight text-slate-950 group-hover:text-indigo-700">{item.title}</h3>
        <p className="text-sm leading-relaxed text-slate-600">{item.summary}</p>
        <div className="flex flex-wrap gap-2">{item.tags.map(tag => <span key={tag} className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs text-indigo-800">{tag}</span>)}</div>
        <p className="mt-auto pt-2 text-sm font-semibold text-indigo-700">View case study →</p>
      </div>
    </Link>
  );
}
