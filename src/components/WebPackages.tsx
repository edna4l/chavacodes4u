import Link from "next/link";
import { webPackages, webTerms, quoteHref } from "@/data/services";

export default function WebPackages() {
  return (
    <div>
      <div className="grid lg:grid-cols-3 gap-5 items-stretch">
        {webPackages.map((p, i) => (
          <article key={p.name} className={`flex flex-col rounded-3xl border p-6 sm:p-8 bg-white ${i === 1 ? "border-indigo-500 shadow-lg shadow-indigo-100" : "border-slate-200"}`}>
            <h3 className="text-lg font-bold text-slate-900">{p.name}</h3>
            <p className="mt-4 text-sm text-slate-600">Starting at</p>
            <p className="text-4xl font-bold tracking-tight text-indigo-700">{p.price}</p>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">{p.description}</p>
            <ul className="my-6 space-y-3 text-sm text-slate-700">
              {p.includes.map((item) => <li key={item} className="flex gap-3"><span aria-hidden="true" className="text-indigo-600 font-bold">✓</span>{item}</li>)}
            </ul>
            <p className="mt-auto pt-4 border-t border-slate-100 text-sm text-slate-600">{p.best}</p>
            <Link href={quoteHref(p.name)} className="mt-6 rounded-xl bg-indigo-700 px-4 py-3 text-center text-sm font-semibold text-white hover:bg-indigo-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600">Request a quote</Link>
          </article>
        ))}
      </div>
      <p className="mt-5 text-sm leading-relaxed text-slate-600 max-w-3xl">{webTerms}</p>
    </div>
  );
}
