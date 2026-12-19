export function motionPaused() {
  if (typeof document === "undefined") return false;
  return document.documentElement.dataset.motionPaused === "true";
}

export function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function shouldSkipMotion() {
  return prefersReducedMotion() || motionPaused();
}
