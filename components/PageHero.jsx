"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { shouldSkipMotion } from "@/lib/motion";

export default function PageHero({ eyebrow, title, text }) {
  const root = useRef(null);
  const words = String(title || "")
    .split(/\s+/)
    .filter(Boolean);

  useEffect(() => {
    const el = root.current;
    if (!el || shouldSkipMotion()) return undefined;
    const ctx = gsap.context(() => {
      gsap.from("[data-hero-line]", { y: 28, opacity: 0, stagger: 0.06, duration: 0.75, ease: "power3.out" });
      gsap.from("[data-hero-item]", { y: 18, opacity: 0, stagger: 0.08, delay: 0.12, duration: 0.7, ease: "power3.out" });
    }, el);
    return () => ctx.revert();
  }, [title]);

  return (
    <section ref={root} className="mx-auto max-w-(--container-page) px-5 pt-4 pb-10 md:px-10 xl:px-20">
      {eyebrow && (
        <p data-hero-item className="mb-4 flex items-center gap-3 text-[0.9375rem] font-medium tracking-[-0.03em]">
          <span className="h-px w-[3.3125rem] bg-ink" />
          {eyebrow}
        </p>
      )}
      <h1 className="display mb-0 max-w-[18ch] text-[clamp(2.75rem,0.25rem+5.1vw,4.75rem)] leading-[1.05]">
        {words.map((word, index) => (
          <span key={`${word}-${index}`} data-hero-line className="mr-[0.28em] inline-block">
            {word}
            {index < words.length - 1 ? " " : ""}
          </span>
        ))}
      </h1>
      {text && (
        <p data-hero-item className="mt-6 mb-0 max-w-[36rem] text-base leading-[1.8] text-subtle">
          {text}
        </p>
      )}
    </section>
  );
}
