"use client";

import { useEffect } from "react";

export default function SiteEffects() {
  useEffect(() => {
    document.documentElement.classList.add("js");
    const onKey = (event) => {
      if (event.key === "Tab" || event.key.startsWith("Arrow")) {
        document.documentElement.classList.add("using-keyboard");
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

  return null;
}
