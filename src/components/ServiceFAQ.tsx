import Link from "next/link";

const questions = [
  ["Do I need a whole new website?", "Not always. If your current site only needs a small repair, a Quick Website Fix may be enough. Tell me what is not working and I can suggest a starting point."],
  ["What does the starting price include?", "Each package lists its starting scope. I confirm your actual deliverables, revision rounds and price before work begins. Hosting, domain names and paid third-party services are separate."],
  ["What if I do not have my own website yet?", "A one-page site can be a practical first step. Share your business name, what you offer and how customers can contact you. We can discuss the content you already have."],
  ["Do I have to pay to ask for a quote?", "No. Sending an inquiry does not commit you to a project. I typically reply within one to two business days to discuss the next step."],
];

export default function ServiceFAQ() {
  return <section aria-labelledby="service-faq" className="border-t border-slate-200 py-8 sm:py-12">
    <div className="grid gap-6 md:grid-cols-[1fr_1.5fr]">
      <div className="space-y-3"><h2 id="service-faq" className="text-3xl font-bold tracking-tight">Have a question?</h2><p className="text-slate-600">You do not have to know all the technical details to get started.</p><Link href="/contact?service=Not%20sure%20yet" className="inline-flex text-indigo-700 font-semibold hover:underline">Tell me what you need →</Link></div>
      <div className="divide-y divide-slate-200 border-y border-slate-200">{questions.map(([question, answer]) => <details key={question} className="py-4"><summary className="cursor-pointer font-semibold text-slate-900">{question}</summary><p className="mt-3 text-slate-600 leading-relaxed">{answer}</p></details>)}</div>
    </div>
  </section>;
}
