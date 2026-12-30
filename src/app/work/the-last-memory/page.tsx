import type { Metadata } from "next";
import Image from "next/image";
import CaseStudyLayout from "@/components/CaseStudyLayout";
import ProjectScreenshot from "@/components/ProjectScreenshot";
import FilmPlayer from "@/components/FilmPlayer";
import { pageMetadata } from "@/lib/seo";

const base = "/work/the-last-memory";
const meta = pageMetadata("/work/the-last-memory", {
  title: "The Last Memory — AI-Assisted Short Film | ChavaCodes4U",
  description: "An original three-minute science-fiction drama, developed from a twelve-scene storyboard into a finished AI-assisted cinematic short film.",
});
export const metadata: Metadata = {
  ...meta,
  openGraph: { ...meta.openGraph, images: [{ url: base + "/cover.jpg", width: 1600, height: 1200, alt: "The Last Memory film artwork" }] },
  twitter: { ...meta.twitter, card: "summary_large_image", images: [base + "/cover.jpg"] },
};

const references = [
  { file: "city.jpg", name: "The world above", caption: "Neon-lit cityscapes set the film's distant, technologically dependent future." },
  { file: "archive.jpg", name: "The Archive", caption: "A monumental underground space contrasts the intimacy of the father-daughter story." },
  { file: "maya.jpg", name: "Maya Reyes", caption: "Character reference for the engineer at the center of the story." },
  { file: "daniel.jpg", name: "Daniel Reyes", caption: "Character reference for Maya's father, whose memory anchors the film's emotional arc." },
];

export default function TheLastMemory() {
  return (
    <CaseStudyLayout
      title="The Last Memory"
      label="Independent Creative Project · AI-Assisted Filmmaking"
      summary="An original science-fiction drama about a world that has outsourced its memories — and a daughter who must confront the cost of remembering."
    >
      <section aria-labelledby="watch-film" className="overflow-hidden rounded-3xl bg-slate-950 text-white shadow-lg">
        <div className="p-5 sm:p-7 space-y-2">
          <p className="text-sm font-medium text-cyan-200">Finished short film · 3:07</p>
          <h2 id="watch-film" className="text-2xl font-bold">Watch the film</h2>
          <p className="text-sm text-slate-300">Sound on for the dialogue and cinematic sound design.</p>
        </div>
        <FilmPlayer src={base + "/stream/index.m3u8"} poster={base + "/cover.jpg"} title="The Last Memory, finished AI-assisted science-fiction short film" />
        <p className="px-5 py-4 text-sm text-slate-300">HD web playback edition · Original 1080p master completed</p>
      </section>

      <section className="grid gap-7 sm:grid-cols-[1fr_1.6fr] items-center">
        <Image src={base + "/poster.jpg"} alt="The Last Memory official film poster" width={1024} height={1536} className="w-full h-auto rounded-2xl shadow-sm" />
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-950">The story</h2>
          <p className="text-slate-600 leading-relaxed">In a future where people rely on an artificial intelligence called the Archive to preserve their memories, engineer Maya Reyes discovers a connection between the system and her late father. She must confront an impossible choice between preserving what she has lost and giving humanity the freedom to remember for itself.</p>
          <h3 className="font-bold text-slate-950">My role</h3>
          <p className="text-slate-600 leading-relaxed">Independent creative direction, concept development, storyboarding, AI-assisted scene generation, character consistency, editing, audio review and post-production. The film is an original independent project rather than commissioned client work.</p>
        </div>
      </section>

      <section className="space-y-5">
        <h2 className="text-2xl font-bold text-slate-950">From storyboard to screen</h2>
        <p className="text-slate-600 leading-relaxed">The initial concept became a twelve-scene production plan, with recurring character references and deliberate changes in lighting, atmosphere and pacing. Every shot was reviewed as part of a continuous story rather than as isolated generated clips.</p>
        <figure className="overflow-hidden rounded-2xl border border-slate-200">
          <ProjectScreenshot src={base + "/storyboard.png"} alt="Original twelve-scene production storyboard for The Last Memory" wide />
          <figcaption className="p-4 text-sm text-slate-600">Original concept-stage storyboard used to plan the completed film.</figcaption>
        </figure>
        <div className="grid sm:grid-cols-2 gap-5">
          {references.map(shot => (
            <figure key={shot.file} className="overflow-hidden rounded-2xl border border-slate-200">
              <div className="relative aspect-[4/3] bg-slate-950">
                <Image src={base + "/" + shot.file} alt={shot.name} fill sizes="(min-width: 640px) 420px, 90vw" className="object-contain" />
              </div>
              <figcaption className="p-4 space-y-1"><h3 className="font-bold text-slate-950">{shot.name}</h3><p className="text-sm text-slate-600">{shot.caption}</p></figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-950">Post-production &amp; quality control</h2>
        <ul className="list-disc pl-5 space-y-2 text-slate-600">
          <li>Refined shot timing and transitions to support the emotional reveal.</li>
          <li>Reviewed character continuity, futuristic signage and on-screen interface labels.</li>
          <li>Reworked dialogue placement, voice consistency and unwanted background sound.</li>
          <li>Delivered a finished cinematic master and an optimized web playback edition.</li>
        </ul>
        <p className="text-sm leading-relaxed text-slate-600">AI-assisted visuals and dialogue were shaped through creative direction, iteration and editorial review. Characters and narrative are fictional.</p>
      </section>
    </CaseStudyLayout>
  );
}
