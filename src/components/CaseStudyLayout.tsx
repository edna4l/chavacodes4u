import Link from "next/link";

interface Props {
  title: string;
  label: string;
  summary: string;
  liveUrl?: string;
  children: React.ReactNode;
}

export default function CaseStudyLayout({
  title,
  label,
  summary,
  liveUrl,
  children,
}: Props) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
      <Link
        href="/work"
        className="text-sm text-indigo-600 font-medium hover:underline mb-6 inline-block"
      >
        ← Back to Work
      </Link>

      <div className="mt-4 mb-8 sm:mb-12 space-y-3">
        <p className="text-xs font-semibold tracking-widest text-indigo-700 uppercase">
          {label}
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 leading-tight">
          {title}
        </h1>
        <p className="text-lg sm:text-xl text-gray-600 leading-relaxed max-w-2xl">{summary}</p>
        {liveUrl && (
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex text-sm font-semibold text-indigo-700 hover:text-indigo-900 transition-colors"
          >
            View live site →
          </a>
        )}
      </div>

      <div className="space-y-9 sm:space-y-12">{children}</div>
      <div className="mt-12 rounded-2xl bg-indigo-50 p-6 sm:p-8 flex flex-wrap justify-between items-center gap-4"><p className="text-lg font-bold text-indigo-950">Need help with your own project?</p><Link href="/contact" className="rounded-xl bg-indigo-700 px-5 py-3 font-semibold text-white hover:bg-indigo-800">Request a quote</Link></div>
    </div>
  );
}
