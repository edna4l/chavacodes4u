"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Request a quote", href: "/contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="border-b border-gray-100 bg-white/90 backdrop-blur-sm sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        <Link
          href="/"
          className="font-bold text-lg sm:text-xl tracking-tight text-gray-900 hover:text-indigo-600 transition-colors"
        >
          chava<span className="text-indigo-600">codes4u</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden sm:flex items-center gap-6">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={l.href === "/contact" ? "text-sm font-semibold bg-indigo-700 text-white rounded-xl px-4 py-2.5 hover:bg-indigo-800" : "text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors"}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Mobile hamburger */}
        <div className="flex items-center gap-2 sm:hidden"><Link href="/contact" onClick={() => setOpen(false)} className="rounded-lg bg-indigo-700 px-3 py-2.5 text-xs whitespace-nowrap font-semibold text-white">Get a quote</Link><button
          type="button"
          className="sm:hidden flex flex-col gap-1.5 p-2 -mr-2"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          <span className={`block w-6 h-0.5 bg-gray-700 transition-transform origin-center ${open ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-6 h-0.5 bg-gray-700 transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-0.5 bg-gray-700 transition-transform origin-center ${open ? "-rotate-45 -translate-y-2" : ""}`} />
        </button></div>
      </div>

      {/* Mobile menu drawer */}
      {open && (
        <nav id="mobile-navigation" className="sm:hidden border-t border-gray-100 bg-white px-6 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-base font-medium text-gray-700 hover:text-indigo-600 transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
