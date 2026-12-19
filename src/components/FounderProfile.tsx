import Link from "next/link";

export default function FounderProfile({ showAboutLink = true }: { showAboutLink?: boolean }) {
  return (
    <div className="rounded-3xl overflow-hidden grid md:grid-cols-[1fr_1.5fr] bg-indigo-950 text-white">
      <div className="bg-gradient-to-br from-indigo-800 to-violet-700 flex flex-col items-start justify-center gap-5 p-7 sm:p-10">
        <div aria-hidden="true" className="flex size-20 items-center justify-center rounded-2xl border border-white/30 bg-white/10 text-3xl font-bold tracking-tight">E</div>
        <div><p className="text-2xl font-bold">Edna</p><p className="mt-1 text-indigo-100">Founder &amp; independent developer</p></div>
      </div>
      <div className="p-7 sm:p-10 space-y-5">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">A real person behind your project.</h2>
        <p className="leading-relaxed text-indigo-100">I started building digital products to solve everyday frustrations. Now I bring that same practical approach to small businesses and creators: clear communication, thoughtful design, and a website that works for you.</p>
        <div className="flex flex-wrap gap-3"><Link href="/contact" className="rounded-xl bg-white px-5 py-3 font-semibold text-indigo-950 hover:bg-indigo-100">Request a quote</Link>{showAboutLink && <Link href="/about" className="rounded-xl border border-indigo-300 px-5 py-3 font-semibold text-white hover:bg-white/10">Meet Edna</Link>}</div>
      </div>
    </div>
  );
}
