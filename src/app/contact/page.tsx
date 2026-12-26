import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { validService } from "@/data/services";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = pageMetadata("/contact", {
  title: "Contact | chavacodes4u",
  description: "Request a website or creative service quote from ChavaCodes4U.",
});

const socials = [
  { label: "TikTok", href: "https://www.tiktok.com/@chavacodes4u" },
  { label: "Instagram", href: "https://www.instagram.com/chavacodes4u/" },
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61590537547235" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/edna-chavarria-chavacodes4u/" },
];

export default async function Contact({ searchParams }: { searchParams: Promise<{ service?: string | string[] }> }) {
  const initialService = validService((await searchParams).service);
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
      <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-start">
        {/* Left: text */}
        <div className="space-y-8">
          <div className="space-y-3">
            <p className="text-xs font-semibold tracking-widest text-indigo-700 uppercase">
              Let&apos;s Talk
            </p>
            <h1 className="text-4xl font-bold text-gray-900">Let&apos;s talk about your project.</h1>
            <p className="text-gray-600 text-lg leading-relaxed">
              Tell me what you want your website to do, or what is not working. I&apos;ll help you choose a starting point. You don&apos;t need a technical brief or a fixed budget to reach out.
            </p>
          </div>

          <div className="space-y-2"><h2 className="font-semibold text-slate-900">What happens next?</h2><p className="text-slate-600 leading-relaxed">I review your message, ask any questions, and send you a clear scope and quote if the project is a fit. No obligation.</p><Link href="/services" className="text-sm font-semibold text-indigo-700 hover:underline">Compare service packages →</Link></div>
          <div className="space-y-3">
            <p className="text-sm font-semibold text-gray-700">Find me on</p>
            <div className="flex flex-wrap gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-4 py-2 rounded-full border border-gray-200 text-sm text-gray-600 hover:border-indigo-300 hover:text-indigo-600 transition-colors"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-indigo-50 space-y-1">
            <p className="text-sm font-semibold text-indigo-800">Response time</p>
            <p className="text-sm text-indigo-700">
              I typically reply within 1–2 business days.
            </p>
          </div>
        </div>

        {/* Right: form */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-5 sm:p-8">
          <ContactForm key={initialService} initialService={initialService} />
        </div>
      </div>
    </div>
  );
}
