"use client";

import Image from "next/image";
import { useRef } from "react";

export default function ProjectScreenshot({ src, alt, wide = false, portrait = false }: { src: string; alt: string; wide?: boolean; portrait?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <>
      <button ref={trigger} type="button" onClick={() => dialog.current?.showModal()} aria-label={`Enlarge ${alt}`} className="group relative block w-full text-left bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-indigo-700">
        <div className={`relative ${portrait ? "aspect-[3/4] max-h-[460px]" : wide ? "aspect-[4/3]" : "aspect-[16/10]"}`}>
          <Image src={src} alt={alt} fill sizes={portrait ? "(min-width: 640px) 30vw, 100vw" : wide ? "(min-width: 900px) 850px, 100vw" : "(min-width: 640px) 45vw, 100vw"} className="object-contain p-2" />
        </div>
        <span className="absolute bottom-2 right-2 rounded-lg bg-slate-950 px-3 py-2 text-xs font-semibold text-white shadow">Enlarge ↗</span>
      </button>
      <dialog ref={dialog} aria-label={alt} onClose={() => trigger.current?.focus()} className="m-auto max-h-[94dvh] w-[min(96vw,1100px)] max-w-none rounded-2xl bg-white p-3 sm:p-5 shadow-2xl backdrop:bg-slate-950/80">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-semibold text-slate-900">{alt}</p>
          <button type="button" onClick={() => dialog.current?.close()} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-900">Close ✕</button>
        </div>
        <div className="relative h-[min(70dvh,740px)] w-full bg-slate-100 rounded-xl overflow-hidden">
          <Image src={src} alt={alt} fill sizes="96vw" className="object-contain" />
        </div>
        <a href={src} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm font-semibold text-indigo-700 underline">Open original image ↗</a>
      </dialog>
    </>
  );
}
