"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { defaultContent } from "@/lib/defaults";
import { videoKind } from "@/lib/video";
import Icon from "./Icon";
import Reveal from "./Reveal";
import VideoPlayer from "./VideoPlayer";

export default function About({
  about = defaultContent.about,
  team = defaultContent.team,
}) {
  const [open, setOpen] = useState(false);
  const photos = team.slice(0, 4).map((person) => person.image);
  const kind = videoKind(about.video);

  useEffect(() => {
    if (!open) return;
    document.body.classList.add("modal-open");
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("modal-open");
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const modal =
    open && typeof document !== "undefined"
      ? createPortal(
          <div
            className="modal fade show video-modal"
            role="dialog"
            aria-label={`${about.videoLabel || "How we work"} video`}
            aria-modal="true"
          >
            <div className="modal-backdrop fade show" onClick={() => setOpen(false)} />
            <div className="modal-dialog modal-dialog-centered modal-xl">
              <div className="modal-content relative overflow-hidden">
                <button
                  type="button"
                  className="btn btn-circle btn-light absolute top-4 right-4 z-1"
                  aria-label="Close video"
                  onClick={() => setOpen(false)}
                >
                  <Icon name="x" size={20} />
                </button>
                <div className="aspect-video bg-ink">
                  <VideoPlayer
                    src={about.video}
                    poster={about.videoPoster || about.howWeWorkImage}
                    title={about.videoLabel || "How we work"}
                    className="size-full"
                    autoPlay
                  />
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <>
      <section
        id="about"
        className="mx-auto max-w-(--container-page) px-5 pt-10 pb-16 md:px-10 lg:pt-[3.75rem] lg:pb-[5.625rem] xl:px-20"
      >
        <Reveal className="grid gap-6 lg:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_34.75rem]">
          <h2 className="heading mb-0 text-[clamp(2.25rem,1.5rem+2vw,3.125rem)] leading-[1.24]">{about.heading}</h2>
          <p className="mb-0 text-base leading-[1.8] text-subtle">{about.text}</p>
        </Reveal>

        <Reveal
          id="how-we-work"
          className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-[3.875rem] lg:grid-cols-[27.3125rem_minmax(0,1fr)]"
        >
          <div className="panel-dark flex min-h-[23.8125rem] flex-col rounded-[1.75rem] bg-[url(/images/bg-2.png)] p-10">
            <p className="display mb-0 text-[5.5rem] leading-[0.8] tracking-[-0.06em]">
              {about.stat}
              <span className="text-primary">{about.statSuffix}</span>
            </p>
            <p className="mt-6 mb-0 text-lg tracking-[-0.02em] text-white/70">{about.statText}</p>
            <div className="avatar-group mt-auto ps-3 pt-10" role="group" aria-label="Our team">
              {photos.map((photo) => (
                <span key={photo} className="avatar border-ink [--avatar-size:3.5rem] lg:[--avatar-size:4.5rem]">
                  <img src={photo} alt="" width={144} height={144} className="size-full object-cover" />
                </span>
              ))}
              <span className="avatar border-ink [--avatar-size:3.5rem] lg:[--avatar-size:4.5rem]">
                <span className="avatar-name bg-primary text-white" title="and more of the studio">
                  <Icon name="plus" size={28} strokeWidth={3} />
                  <span className="sr-only">and more</span>
                </span>
              </span>
            </div>
          </div>

          <div className="relative min-h-[18rem] lg:min-h-0">
            <div className="absolute inset-0 overflow-hidden rounded-[1.75rem]">
              {kind === "file" ? (
                <VideoPlayer
                  src={about.video}
                  poster={about.videoPoster || about.howWeWorkImage}
                  title={about.videoLabel || "How we work"}
                  mode="ambient"
                  className="size-full object-cover"
                />
              ) : (
                <img src={about.howWeWorkImage} alt="" className="size-full object-cover" />
              )}
              <span className="absolute inset-0 bg-ink/45" />
            </div>
            <p className="relative z-1 mb-0 grid h-full content-start justify-center pt-14 text-center text-[clamp(1.75rem,1rem+2.5vw,3.25rem)] leading-none font-medium tracking-[0.3em] text-white uppercase sm:content-center sm:pt-0 md:content-start md:pt-14 lg:content-center lg:pt-0">
              {about.howWeWorkLabel || "How we work"}
            </p>
            <button
              type="button"
              className="group absolute -right-[1.25rem] -bottom-[1rem] z-2 grid size-[10.25rem] cursor-pointer place-items-center rounded-full bg-default bg-[url(/images/noise.jpg)] bg-size-[18.75rem] max-lg:-right-2 max-lg:-bottom-2 max-lg:scale-75"
              aria-label={`Play the ${about.videoLabel || about.howWeWorkLabel || "How we work"} video`}
              onClick={() => setOpen(true)}
            >
              <span className="grid size-[8.75rem] place-items-center rounded-full bg-primary text-white transition-transform duration-300 group-hover:scale-105">
                <Icon name="play" size={44} fill strokeWidth={1.5} className="ms-1.5" />
              </span>
            </button>
          </div>
        </Reveal>
      </section>
      {modal}
    </>
  );
}
