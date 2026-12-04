import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Single place that registers GSAP plugins for the redesign. ScrollTrigger is
 * the one scroll-driven engine for the whole site; Lenis (see useSmoothScroll)
 * only smooths the native scroll that ScrollTrigger reads — they do not compete.
 * registerPlugin is idempotent, so calling this from several modules is safe.
 */
let done = false;
export function registerScroll() {
  if (done || typeof window === "undefined") return;
  gsap.registerPlugin(ScrollTrigger);
  done = true;
}

export { gsap, ScrollTrigger };
