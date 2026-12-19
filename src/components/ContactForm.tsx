"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useForm, ValidationError } from "@formspree/react";
import { trackEvent } from "@/lib/analytics";
import { projectTypes } from "@/data/services";

const budgetOptions = [
  "Under $100",
  "$100–$349",
  "$350–$599",
  "$600–$999",
  "$1,000+",
  "Not sure yet",
];

const timelineOptions = [
  "ASAP (within 1 week)",
  "2–4 weeks",
  "1–2 months",
  "Flexible",
];

export default function ContactForm({ initialService = "" }: { initialService?: string }) {
  const [state, handleSubmit] = useForm("mnjrkjll");
  const [networkError, setNetworkError] = useState(false);
  const started = useRef(false);
  const accepted = useRef(false);
  function markStarted() {
    if (!started.current) {
      started.current = true;
      trackEvent("form_start");
    }
  }
  useEffect(() => {
    if (state.succeeded && !accepted.current) {
      accepted.current = true;
      trackEvent("form_accepted");
    }
  }, [state.succeeded]);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state.submitting || state.succeeded) return;
    markStarted();
    trackEvent("form_submit_attempt");
    setNetworkError(false);
    try {
      await handleSubmit(event);
    } catch {
      setNetworkError(true);
    }
  }

  const fieldClass =
    "w-full px-4 py-2.5 rounded-xl border border-gray-300 text-base text-gray-900 sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition bg-white";

  if (state.succeeded) {
    return (
      <div className="text-center py-12 space-y-3" role="status" aria-live="polite">
        <p className="text-2xl font-bold text-gray-900">Inquiry submitted!</p>
        <p className="text-gray-500 text-sm">Your request was accepted by the form service. I typically reply within 1–2 business days. If you do not hear back, please reach out through one of my social links.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} onChange={markStarted} className="space-y-5">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
          Name
        </label>
        <input id="name" name="name" type="text" required placeholder="Your name" className={fieldClass} />
        <ValidationError field="name" prefix="Name" errors={state.errors} className="text-xs text-red-700 mt-1" />
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
          Email
        </label>
        <input id="email" name="email" type="email" required placeholder="you@example.com" className={fieldClass} />
        <ValidationError field="email" prefix="Email" errors={state.errors} className="text-xs text-red-700 mt-1" />
      </div>

      <div>
        <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-1">What service do you need?</label>
        <select id="service" name="service" className={fieldClass} required defaultValue={initialService}>
          <option value="" disabled>Choose a service</option>
          {projectTypes.map((type) => <option key={type} value={type}>{type}</option>)}
        </select>
        <ValidationError field="service" prefix="Service" errors={state.errors} className="text-xs text-red-700 mt-1" />
      </div>
      <div>
        <label htmlFor="website" className="block text-sm font-medium text-gray-700 mb-1">Existing website (optional)</label>
        <input id="website" name="website" type="text" placeholder="Your current website address" className={fieldClass} />
      </div>
      <div>
        <label htmlFor="need" className="block text-sm font-medium text-gray-700 mb-1">
          Tell me about your project
        </label>
        <textarea
          id="need"
          name="need"
          rows={4}
          required
          placeholder="Tell me about your project, idea, or what you're trying to create..."
          className={`${fieldClass} resize-none`}
        />
        <ValidationError field="need" prefix="Message" errors={state.errors} className="text-xs text-red-700 mt-1" />
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="budget" className="block text-sm font-medium text-gray-700 mb-1">
            Budget range (optional)
          </label>
          <select id="budget" name="budget" className={fieldClass}>
            <option value="">Select a range</option>
            {budgetOptions.map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="timeline" className="block text-sm font-medium text-gray-700 mb-1">
            Timeline (optional)
          </label>
          <select id="timeline" name="timeline" className={fieldClass}>
            <option value="">Select a timeline</option>
            {timelineOptions.map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
        </div>
      </div>

      <div role="alert">{networkError && <p className="text-sm text-red-700">Could not confirm submission. Please check your connection and try again, or reach out using a social link.</p>}<ValidationError errors={state.errors} className="text-sm text-red-700" /></div>
      <p className="text-xs text-gray-600">No payment or commitment is required to request a quote. Please do not include passwords or sensitive information.</p>
      <button
        type="submit"
        disabled={state.submitting}
        className="w-full py-3 rounded-xl bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {state.submitting ? "Sending…" : "Request a quote"}
      </button>
    </form>
  );
}
