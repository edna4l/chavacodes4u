import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";

export const metadata: Metadata = pageMetadata("/privacy", { title: "Website privacy | ChavaCodes4U", description: "How ChavaCodes4U handles inquiries and website activity." });

export default function Privacy() {
  return <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-6">
    <h1 className="text-4xl font-bold tracking-tight">Website privacy</h1>
    <section className="space-y-2"><h2 className="text-xl font-bold">Project inquiries</h2><p className="text-slate-600 leading-relaxed">If you send an inquiry, Formspree processes the information you enter and forwards it to ChavaCodes4U so I can respond and discuss your project. Please do not submit passwords, payment details or other sensitive information. See <a className="underline text-indigo-700" href="https://formspree.io/legal/privacy-policy/" rel="noopener noreferrer" target="_blank">Formspree&apos;s privacy policy</a>.</p></section>
    <section className="space-y-2"><h2 className="text-xl font-bold">Website activity</h2><p className="text-slate-600 leading-relaxed">When enabled, the site sends page activity notifications via Resend and uses Umami to understand visits and actions such as clicking a quote link, starting a form or submitting an inquiry. The conversion events do not include your form responses. Umami may process approximate location, browser and device information to report website activity. The site does not enable session replay. See <a className="underline text-indigo-700" href="https://umami.is/privacy" rel="noopener noreferrer" target="_blank">Umami&apos;s privacy information</a>.</p><p className="text-slate-600">The site checks browser Do Not Track and Global Privacy Control signals before starting these optional activity tools. Hosting and form providers may still process requests and technical logs.</p></section>
    <section className="space-y-2"><h2 className="text-xl font-bold">Questions</h2><p className="text-slate-600">For a question about your information or an inquiry, <Link href="/contact" className="text-indigo-700 underline">contact me here</Link>.</p></section>
  </div>;
}
