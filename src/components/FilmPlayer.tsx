"use client";

import { useEffect, useRef, useState } from "react";

export default function FilmPlayer({ src, poster, title }: { src: string; poster: string; title: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [error, setError] = useState(false);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    let disposed = false;
    let cleanup = () => {};
    const onError = () => setError(true);
    video.addEventListener("error", onError);
    // Safari plays HLS directly. Other modern browsers use Media Source Extensions.
    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = src;
    } else {
      void import("hls.js").then(({ default: Hls }) => {
        if (disposed) return;
        if (!Hls.isSupported()) { setError(true); return; }
        const hls = new Hls({ maxBufferLength: 16, maxMaxBufferLength: 30 });
        hls.on(Hls.Events.ERROR, (_event, data) => {
          if (data.fatal) setError(true);
        });
        hls.attachMedia(video);
        hls.loadSource(src);
        cleanup = () => hls.destroy();
      }).catch(() => { if (!disposed) setError(true); });
    }
    return () => {
      disposed = true;
      cleanup();
      video.removeEventListener("error", onError);
      video.removeAttribute("src");
      video.load();
    };
  }, [src]);

  return (
    <div>
      <video ref={ref} controls playsInline preload="metadata" poster={poster} className="block w-full aspect-video bg-black" aria-label={title}>
        Your browser does not support inline video playback.
      </video>
      {error && <p role="alert" className="px-5 py-4 text-sm text-slate-200">The film could not load in this browser. Please try a current version of Safari, Chrome, Edge, or Firefox.</p>}
    </div>
  );
}
