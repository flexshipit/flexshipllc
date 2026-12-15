"use client";

import { useEffect, useState } from "react";
import { teamPhotos, video } from "@/lib/site";
import Icon from "./Icon";
import Reveal from "./Reveal";

export default function About() {
  const [open, setOpen] = useState(false);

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

  return (
    <>
      <section
        id="about"
        className="mx-auto max-w-(--container-page) px-5 pt-10 pb-16 md:px-10 lg:pt-[3.75rem] lg:pb-[5.625rem] xl:px-20"
      >
        <Reveal className="grid gap-6 lg:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_34.75rem]">
          <h2 className="heading mb-0 text-[clamp(2.25rem,1.5rem+2vw,3.125rem)] leading-[1.24]">
            Ads, search, and the website, run as one plan
          </h2>
          <p className="mb-0 text-base leading-[1.8] text-subtle">
            FlexShip IT is a digital agency from Gopalganj, working with brands across Bangladesh that want leads and
            sales. Marketing and development sit in one team. Dropshipping ops, LLC-ready brand work, and campaigns are
            scoped to a specific offer — so traffic has a page that can convert it.
          </p>
        </Reveal>

        <Reveal
          id="how-we-work"
          className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-[3.875rem] lg:grid-cols-[27.3125rem_minmax(0,1fr)]"
        >
          <div className="panel-dark flex min-h-[23.8125rem] flex-col rounded-[1.75rem] bg-[url(/images/bg-2.png)] p-10">
            <p className="display mb-0 text-[5.5rem] leading-[0.8] tracking-[-0.06em]">
              120<span className="text-primary">+</span>
            </p>
            <p className="mt-6 mb-0 text-lg tracking-[-0.02em] text-white/70">
              Projects across ads, SEO, web, and stores
            </p>
            <div className="avatar-group mt-auto ps-3 pt-10" role="group" aria-label="Our team">
              {teamPhotos.map((photo) => (
                <span key={photo} className="avatar border-ink [--avatar-size:3.5rem] lg:[--avatar-size:4.5rem]">
                  <img src={photo} alt="" width={144} height={144} className="size-full object-cover" />
                </span>
              ))}
              <span className="avatar border-ink [--avatar-size:3.5rem] lg:[--avatar-size:4.5rem]">
                <span className="avatar-name bg-primary text-ink" title="and more of the studio">
                  <Icon name="plus" size={28} strokeWidth={3} />
                  <span className="sr-only">and more</span>
                </span>
              </span>
            </div>
          </div>

          <div className="relative min-h-[18rem] lg:min-h-0">
            <div className="absolute inset-0 overflow-hidden rounded-[1.75rem]">
              <img src="/photos/how-we-work.jpg" alt="" className="size-full object-cover" />
              <span className="absolute inset-0 bg-ink/45" />
            </div>
            <p className="relative z-1 mb-0 grid h-full content-start justify-center pt-14 text-center text-[clamp(1.75rem,1rem+2.5vw,3.25rem)] leading-none font-medium tracking-[0.3em] text-white uppercase sm:content-center sm:pt-0 md:content-start md:pt-14 lg:content-center lg:pt-0">
              How we work
            </p>
            <button
              type="button"
              className="group absolute -right-[1.25rem] -bottom-[1rem] z-2 grid size-[10.25rem] cursor-pointer place-items-center rounded-full bg-default bg-[url(/images/noise.jpg)] bg-size-[18.75rem] max-lg:-right-2 max-lg:-bottom-2 max-lg:scale-75"
              aria-label="Play the How we work video"
              onClick={() => setOpen(true)}
            >
              <span className="grid size-[8.75rem] place-items-center rounded-full bg-primary text-ink transition-transform duration-300 group-hover:scale-105">
                <Icon name="play" size={44} fill strokeWidth={1.5} className="ms-1.5" />
              </span>
            </button>
          </div>
        </Reveal>
      </section>

      {open && (
        <div className="modal fade show" role="dialog" aria-label="How we work video" aria-modal="true">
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
              <div className="aspect-video">
                <iframe
                  src={video}
                  title="How we work"
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  className="size-full"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
