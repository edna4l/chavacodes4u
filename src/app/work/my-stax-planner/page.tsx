import type { Metadata } from "next";
import Image from "next/image";
import CaseStudyLayout from "@/components/CaseStudyLayout";

export const metadata: Metadata = { title: "My Stax Planner | chavacodes4u", description: "An original offline-first digital planner, built by Edna and undergoing release candidate testing." };

export default function MyStaxPlanner() {
  return (
    <CaseStudyLayout title="My Stax Planner" label="Founder Project · Progressive Web App · Product Design" summary="An original digital planner built to make everyday organization flexible, personal, and dependable.">
      <section className="rounded-3xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-white p-6 sm:p-8 flex flex-wrap items-center gap-6">
        <Image src="/work/my-stax-icon.png" alt="My Stax Planner app icon" width={120} height={120} className="rounded-2xl" />
        <div className="flex-1 min-w-44 space-y-2"><p className="text-sm font-semibold text-indigo-700">Private release candidate · V4.6f RC6</p><h2 className="text-2xl font-bold text-slate-950">Designed around real life.</h2><p className="text-slate-600 leading-relaxed">A founder-built product in device and staging acceptance testing. Private staging access is not shared here.</p></div>
      </section>
      <section className="space-y-3"><h2 className="text-xl font-bold">The problem</h2><p className="leading-relaxed text-slate-600">After frustrating experiences with planners I had paid for, I wanted an alternative that worked with the way I organize my life rather than making me adapt to someone else&apos;s system.</p></section>
      <section className="space-y-5"><h2 className="text-xl font-bold">What I built</h2><div className="grid sm:grid-cols-2 gap-4">
        {[["Flexible organization","Today, board, planner and calendar views, reusable cards, stacks, and categories."],["Creative personalization","Themes, decorative elements and adaptive navigation for desktop and touch devices."],["Data recovery","Downloaded backups, automatic and manual recovery points, and safety copies around imports and updates."],["Offline-first installation","An installable progressive web app with local device storage, service-worker caching, and explicitly approved updates."]].map(([title,body]) => <article key={title} className="rounded-2xl border border-slate-200 p-5"><h3 className="font-bold text-slate-900">{title}</h3><p className="mt-2 text-sm leading-relaxed text-slate-600">{body}</p></article>)}
      </div></section>
      <section className="space-y-3"><h2 className="text-xl font-bold">Testing and release discipline</h2><p className="leading-relaxed text-slate-600">I tested on Mac, iPad, and iPhone, including the installed app experience, local storage recovery, and the RC5-to-RC6 upgrade. The RC6 test run reported 26 passing automated tests, and 30 mobile upgrade checks were completed successfully. Natural authentication expiration remains a final staging verification step before release.</p><p className="text-slate-600 leading-relaxed">The planner stores data separately on each device. It is not a cloud-sync service, and independent backups remain important.</p></section>
      <section className="space-y-3"><h2 className="text-xl font-bold">Tools &amp; skills</h2><div className="flex flex-wrap gap-2">{["React","JavaScript","Service workers","PWA","Cloudflare Workers","Git","Responsive UX","Release testing"].map(t => <span key={t} className="rounded-full bg-indigo-50 px-3 py-1 text-sm font-medium text-indigo-800">{t}</span>)}</div></section>
      <section className="space-y-3"><h2 className="text-xl font-bold">What this project shows</h2><p className="leading-relaxed text-slate-600">I can turn an original idea into an evolving product, test real workflows on different devices, and prioritize recovery and honest update feedback alongside the visual experience.</p></section>
    </CaseStudyLayout>
  );
}
