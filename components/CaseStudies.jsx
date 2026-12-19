"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { defaultContent } from "@/lib/defaults";
import { cx } from "@/lib/cx";
import Reveal from "./Reveal";

export default function CaseStudies({
  cases = defaultContent.cases,
  categories = defaultContent.categories,
  heading = defaultContent.workPage.homeHeading,
}) {
  const counted = categories.map((category) => ({
    ...category,
    count:
      category.id === "all"
        ? cases.length
        : cases.filter((item) => item.category === category.id).length,
  }));
  const [filter, setFilter] = useState(counted.find((item) => item.id === "dropshipping")?.id || "all");
  const trackRef = useRef(null);
  const dragged = useRef(false);

  const visible = cases.filter((item) => filter === "all" || item.category === filter);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({ left: 0, behavior: "smooth" });
  }, [filter]);

  function onPointerDown(event) {
    const track = trackRef.current;
    if (!track || event.pointerType !== "mouse" || event.button !== 0) return;
    const startX = event.clientX;
    const startScroll = track.scrollLeft;
    dragged.current = false;
    const move = (e) => {
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 5 && !dragged.current) {
        dragged.current = true;
        track.style.scrollSnapType = "none";
        track.style.cursor = "grabbing";
      }
      if (dragged.current) track.scrollLeft = startScroll - dx;
    };
    const up = () => {
      window.removeEventListener("pointermove", move);
      track.style.removeProperty("scroll-snap-type");
      track.style.removeProperty("cursor");
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up, { once: true });
  }

  function onPointerMove(event) {
    if (event.pointerType !== "mouse") return;
    const link = event.target.closest?.("[data-featured] [data-case-link]");
    const cursor = link?.querySelector("[data-case-cursor]");
    if (!link || !cursor) return;
    const box = link.getBoundingClientRect();
    cursor.style.left = `${event.clientX - box.left}px`;
    cursor.style.top = `${event.clientY - box.top}px`;
  }

  return (
    <section id="work" className="px-2 py-2 sm:px-4 sm:py-4">
      <div className="panel-dark mx-auto max-w-(--container-panel) overflow-hidden rounded-[2rem] bg-[url(/images/bg-2.png)] bg-size-[100%_100%] py-16 lg:pt-[4.25rem] lg:pb-[6.375rem]">
        <Reveal className="px-4 text-center">
          <h2 className="heading mx-auto mb-0 max-w-[80rem] text-[clamp(2rem,1.4rem+2vw,3.4375rem)] text-white">
            {heading}
          </h2>
          <div className="mt-10 flex flex-wrap justify-center gap-3 lg:mt-12 lg:gap-6" role="group" aria-label="Filter case studies">
            {counted.map((category) => (
              <button
                key={category.id}
                type="button"
                className={cx(
                  "btn btn-sm btn-outline-light font-medium lg:w-[14.6875rem]",
                  filter === category.id && "active",
                )}
                aria-pressed={filter === category.id}
                onClick={() => setFilter(category.id)}
              >
                {category.label} [{category.count}]
              </button>
            ))}
          </div>
        </Reveal>

        <ul
          ref={trackRef}
          className="mt-14 mb-0 flex list-none snap-x snap-mandatory gap-8 overflow-x-auto scroll-ps-4 px-4 py-3 [scrollbar-width:none] sm:scroll-ps-16 sm:px-16 lg:mt-[3.75rem] lg:gap-14 [&::-webkit-scrollbar]:hidden"
          aria-live="polite"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onClick={(event) => dragged.current && event.preventDefault()}
          onDragStart={(event) => event.preventDefault()}
        >
          {visible.map((item, index) => (
            <li
              key={item.slug}
              className="group/case w-[min(28.75rem,80vw)] shrink-0 snap-start"
              data-featured={index === 0 ? "" : undefined}
            >
              <Link
                href={`/work/${item.slug}`}
                className="relative block aspect-square overflow-hidden rounded-3xl text-white no-underline ring-[0.625rem] ring-white/30 transition-[border-radius] duration-500 group-data-featured/case:rounded-full group-data-featured/case:ring-white/40"
                data-case-link
              >
                <img
                  src={item.image}
                  alt=""
                  className="size-full object-cover transition-transform duration-700 group-hover/case:scale-105"
                />
                <span className="absolute inset-0 bg-linear-to-b from-ink/55 via-transparent to-ink/75 transition-opacity group-data-featured/case:opacity-0" />
                <span className="absolute inset-x-8 top-8 flex items-center gap-4 text-base tracking-[-0.02em] group-data-featured/case:hidden">
                  <span className="h-px w-[3.25rem] bg-white" />
                  {item.client}. {item.year}
                </span>
                <span className="absolute inset-x-8 bottom-8 text-[1.625rem] leading-tight font-medium tracking-[-0.04em] group-data-featured/case:hidden">
                  {item.title}
                </span>
                <span
                  className="absolute top-1/2 left-1/2 hidden size-[10.1875rem] -translate-1/2 place-items-center rounded-full bg-primary text-lg font-semibold tracking-[-0.03em] text-white transition-[top,left] duration-300 ease-out group-data-featured/case:grid"
                  data-case-cursor
                >
                  See Details
                </span>
                <span className="sr-only">
                  {item.title}, {item.client} {item.year}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
