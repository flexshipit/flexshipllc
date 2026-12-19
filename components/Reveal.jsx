"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cx } from "@/lib/cx";
import { shouldSkipMotion } from "@/lib/motion";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Reveal({ as: Tag = "div", className, children, delay = 0, y = 28, ...props }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const show = () => {
      gsap.set(el, { opacity: 1, y: 0, clearProps: "transform" });
      el.classList.add("is-visible");
    };

    if (shouldSkipMotion()) {
      show();
      return undefined;
    }

    const rect = el.getBoundingClientRect();
    const inView = rect.top < window.innerHeight * 0.96 && rect.bottom > 0;

    const ctx = gsap.context(() => {
      if (inView) {
        gsap.fromTo(
          el,
          { opacity: 0, y },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            delay,
            ease: "power3.out",
            onComplete: () => {
              el.classList.add("is-visible");
              gsap.set(el, { clearProps: "transform" });
            },
          },
        );
        return;
      }

      gsap.set(el, { opacity: 0, y });
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        delay,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 92%",
          once: true,
        },
        onComplete: () => {
          el.classList.add("is-visible");
          gsap.set(el, { clearProps: "transform" });
        },
      });
    }, el);

    const onMotion = () => {
      if (shouldSkipMotion()) {
        ctx.revert();
        show();
      }
    };
    window.addEventListener("flexship-motion", onMotion);
    return () => {
      window.removeEventListener("flexship-motion", onMotion);
      ctx.revert();
    };
  }, [delay, y]);

  return (
    <Tag ref={ref} data-reveal className={cx(className)} {...props}>
      {children}
    </Tag>
  );
}
