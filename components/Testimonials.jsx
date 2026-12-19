"use client";

import { useState } from "react";
import { defaultContent } from "@/lib/defaults";
import Icon from "./Icon";

const pad = (n) => String(n).padStart(2, "0");

export default function Testimonials({ testimonials = defaultContent.testimonials }) {
  const [index, setIndex] = useState(0);

  function show(next) {
    setIndex((next + testimonials.length) % testimonials.length);
  }

  if (!testimonials.length) return null;

  return (
    <section
      id="testimonials"
      className="mx-auto max-w-(--container-page) px-5 py-16 md:px-10 lg:pt-[6.25rem] lg:pb-24 xl:px-20"
      aria-roledescription="carousel"
      aria-label="What our clients say"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") show(index - 1);
        if (event.key === "ArrowRight") show(index + 1);
      }}
    >
      <div className="grid" aria-live="polite">
        {testimonials.map((t, i) => (
          <figure
            key={`${t.name}-${i}`}
            className="col-start-1 row-start-1 mb-0 transition-opacity duration-500 data-hidden:pointer-events-none data-hidden:opacity-0"
            data-hidden={i !== index ? "" : undefined}
            aria-hidden={i !== index}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${testimonials.length}`}
          >
            <blockquote className="mb-0 text-[clamp(1.5rem,1rem+1.65vw,2.5rem)] leading-[1.45] font-medium tracking-[-0.06em]">
              “ {t.quote}”
            </blockquote>
            <figcaption className="mt-10 flex items-center gap-6 lg:mt-[3.25rem]">
              <img src={t.avatar} alt="" width={140} height={140} className="size-[4.375rem] rounded-full object-cover" />
              <span>
                <span className="block text-lg font-semibold tracking-[-0.02em]">{t.name}</span>
                <span className="mt-1.5 block text-base text-subtle">{t.role}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-center gap-8 sm:-mt-[3.875rem] sm:justify-end sm:ps-80 lg:gap-[3.25rem]">
        <button type="button" className="btn btn-arrow btn-outline-neutral" aria-label="Previous testimonial" onClick={() => show(index - 1)}>
          <Icon name="arrow-left" size={24} />
        </button>
        <p className="mb-0 text-base text-subtle tabular-nums">
          <span className="text-default underline underline-offset-4">{pad(index + 1)}</span>/{pad(testimonials.length)}
        </p>
        <button type="button" className="btn btn-arrow btn-neutral" aria-label="Next testimonial" onClick={() => show(index + 1)}>
          <Icon name="arrow-right" size={24} />
        </button>
      </div>
    </section>
  );
}
