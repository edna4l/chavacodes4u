import Link from "next/link";
import Image from "next/image";
import { work } from "@/data/work";
import WebPackages from "@/components/WebPackages";

const featured = work.filter((w) => w.featured && w.slug !== "got-junk-website");

export default function Home() {
  return (
    <div>
      <section className="overflow-hidden bg-gradient-to-br from-violet-50 via-white to-indigo-100">
        <div className="max-w-6xl mx-auto px-6 py-16 lg:py-24 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-7">
            <p className="text-sm font-semibold tracking-wide text-indigo-700">Independent web design &amp; development</p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight text-slate-950">
              Your business deserves a <span className="text-indigo-700">website that works.</span>
            </h1>
            <p className="text-lg leading-relaxed text-slate-600 max-w-xl">I build and improve mobile-friendly websites for small businesses, independent creators, and founders. Straightforward pricing, thoughtful design, and real help getting online.</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact" className="rounded-xl bg-indigo-700 px-6 py-3.5 font-semibold text-white hover:bg-indigo-800">Get a quote</Link>
              <Link href="/work" className="rounded-xl border border-indigo-200 bg-white px-6 py-3.5 font-semibold text-indigo-800 hover:border-indigo-500">See my work</Link>
            </div>
            <p className="text-sm text-slate-600">Website fixes from $99 · New websites from $349</p>
          </div>
          <Link href="/work/got-junk-website" className="block rounded-3xl bg-white p-3 shadow-xl shadow-indigo-200/60 border border-indigo-100 group">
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

      <div className="max-w-6xl mx-auto px-6">
        <section className="py-16 sm:py-20 space-y-8">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">Find the right starting point.</h2>
            <p className="text-slate-600 leading-relaxed">From a quick repair to a complete small business site, choose the help you actually need.</p>
          </div>
          <WebPackages />
          <Link href="/services" className="inline-block text-sm font-semibold text-indigo-700 hover:underline">See all services, including creative support →</Link>
        </section>

        <section className="py-16 border-t border-slate-200 grid lg:grid-cols-2 gap-10 items-center">
          <div className="rounded-3xl overflow-hidden bg-slate-100 border border-slate-200">
            <Image src="/work/got-junk-services.png" alt="Got Junk website services section" width={1200} height={750} className="w-full h-auto" />
          </div>
          <div className="space-y-5">
            <p className="text-sm font-semibold text-indigo-700">Featured case study</p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-950">Built for a real local business.</h2>
            <p className="leading-relaxed text-slate-600">Got Junk is a local junk-removal website I rebuilt into a Next.js application with a working contact-form backend, search metadata, and uptime monitoring.</p>
            <Link href="/work/got-junk-website" className="inline-block font-semibold text-indigo-700 hover:underline">Explore the Got Junk project →</Link>
          </div>
        </section>

        <section className="py-16 border-t border-slate-200 space-y-8">
          <div className="flex flex-wrap items-baseline justify-between gap-4"><h2 className="text-3xl font-bold tracking-tight">More of my work</h2><Link href="/work" className="font-semibold text-sm text-indigo-700 hover:underline">View full portfolio →</Link></div>
          <div className="grid sm:grid-cols-3 gap-5">
            {featured.map((item) => (
              <Link key={item.slug} href={`/work/${item.slug}`} className="group rounded-2xl border border-slate-200 p-6 hover:border-indigo-400">
                <p className="text-xs font-medium text-indigo-700 mb-3">{item.label}</p><h3 className="font-bold text-lg group-hover:text-indigo-700">{item.title}</h3>
                <p className="text-sm leading-relaxed mt-3 text-slate-600">{item.summary}</p>
                <p className="mt-5 text-sm font-semibold text-indigo-700">View case study →</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="border-t border-slate-200 py-16 space-y-8">
          <h2 className="text-3xl font-bold tracking-tight">How we work together</h2>
          <ol className="grid sm:grid-cols-3 gap-8">
            {[["Tell me what you need", "Share your goals, current website, budget, and timeline."], ["Agree on the details", "We confirm the scope, deliverables, and price before work starts."], ["Build, review, and deliver", "I build or update your site, share it for review, and help you get it ready to launch."]].map(([title, body]) => <li key={title}><h3 className="font-semibold text-lg">{title}</h3><p className="mt-2 text-slate-600 leading-relaxed text-sm">{body}</p></li>)}
          </ol>
        </section>

        <section className="mb-12 bg-indigo-950 text-white rounded-3xl p-8 sm:p-12 grid md:grid-cols-2 items-center gap-8">
          <div className="space-y-4"><h2 className="text-3xl font-bold">Hi, I&apos;m Edna.</h2><p className="text-indigo-100 leading-relaxed">I&apos;m the founder behind ChavaCodes4U. I build websites and digital products, and I believe getting your business online should feel approachable, not overwhelming.</p><Link href="/about" className="text-indigo-100 underline underline-offset-4">More about me</Link></div>
          <div className="md:justify-self-end space-y-4"><p className="text-xl font-semibold">Ready to talk about your website?</p><Link href="/contact" className="inline-block rounded-xl bg-white px-6 py-3.5 text-indigo-950 font-semibold hover:bg-indigo-100">Request a quote</Link></div>
        </section>
      </div>
    </div>
  );
}
