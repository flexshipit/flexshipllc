"use client";

import { useEffect, useRef } from "react";
import { defaultContent } from "@/lib/defaults";
import { videoKind } from "@/lib/video";
import Reveal from "./Reveal";
import VideoPlayer from "./VideoPlayer";

export default function Walkthrough({ about = defaultContent.about }) {
  const videoRef = useRef(null);
  const src = about.video;
  const kind = videoKind(src);

  useEffect(() => {
    const node = videoRef.current?.querySelector("video");
    if (!node) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) node.play().catch(() => {});
        else node.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(node);
    return () => io.disconnect();
  }, [src]);

  if (!src) return null;

  return (
    <section id="walkthrough" className="mx-auto max-w-(--container-page) px-5 py-10 md:px-10 xl:px-20">
      <Reveal className="panel-dark grid gap-10 overflow-hidden rounded-[2rem] bg-[url(/images/bg-1.png)] bg-left p-8 lg:grid-cols-12 lg:p-12">
        <div className="lg:col-span-5">
          <p className="mb-4 inline-flex rounded-full bg-primary px-3 py-1 text-xs font-semibold tracking-[0.16em] text-white uppercase">
            {about.videoCaption || "Studio film"}
          </p>
          <h2 className="heading mb-0 text-[clamp(2rem,1.4rem+2vw,3.25rem)] text-white">
            {about.videoLabel || about.howWeWorkLabel || "How we work"}
          </h2>
          <p className="mt-5 mb-0 max-w-[28rem] text-base leading-[1.8] text-white/70">{about.text}</p>
        </div>
        <div ref={videoRef} className="group/video relative aspect-video overflow-hidden rounded-[1.5rem] bg-ink lg:col-span-7">
          <span className="absolute top-3.5 left-3.5 z-1 inline-flex items-center gap-1.5 bg-white px-2.5 py-1 text-[0.65rem] font-semibold tracking-[0.14em] text-ink uppercase">
            <span className="inline-block size-1.5 bg-ink" />
            {about.videoCaption || "Studio film"}
          </span>
          {kind === "file" ? (
            <VideoPlayer
              src={src}
              poster={about.videoPoster || about.howWeWorkImage}
              title={about.videoLabel || "Studio film"}
              mode="ambient"
              className="size-full object-cover transition-transform duration-700 group-hover/video:scale-[1.02]"
            />
          ) : (
            <VideoPlayer src={src} title={about.videoLabel || "Studio film"} className="size-full" />
          )}
        </div>
      </Reveal>
    </section>
  );
}
