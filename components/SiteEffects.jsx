"use client";

import { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/lib/motion";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function SiteEffects() {
  const [paused, setPaused] = useState(false);
  const [grid, setGrid] = useState(false);

  useEffect(() => {
    document.documentElement.classList.add("js");
    const onKey = (event) => {
      if (event.key === "Tab" || event.key.startsWith("Arrow")) {
        document.documentElement.classList.add("using-keyboard");
      }
      if (event.altKey && (event.key === "g" || event.key === "G")) {
        event.preventDefault();
        setGrid((current) => !current);
      }
    };
    const onPointer = () => document.documentElement.classList.remove("using-keyboard");
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, []);

  useEffect(() => {
    document.documentElement.dataset.motionPaused = paused ? "true" : "false";
    if (paused || prefersReducedMotion()) {
      gsap.globalTimeline.pause();
      ScrollTrigger.getAll().forEach((trigger) => trigger.disable(false));
    } else {
      gsap.globalTimeline.resume();
      ScrollTrigger.getAll().forEach((trigger) => trigger.enable());
      ScrollTrigger.refresh();
    }
    window.dispatchEvent(new Event("flexship-motion"));
  }, [paused]);

  useEffect(() => {
    if (prefersReducedMotion() || paused) return undefined;
    const ctx = gsap.context(() => {
      gsap.from("header", {
        y: -18,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
      gsap.from("footer", {
        y: 24,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: "footer", start: "top 92%", once: true },
      });
    });
    return () => ctx.revert();
  }, [paused]);

  return (
    <>
      {grid && <div className="site-grid" aria-hidden="true" />}
      <div className="site-tools">
        <button type="button" onClick={() => setGrid((current) => !current)}>
          {grid ? "Hide grid" : "Alt+G grid"}
        </button>
        <button type="button" onClick={() => setPaused((current) => !current)}>
          {paused ? "Play motion" : "Pause motion"}
        </button>
      </div>
    </>
  );
}
