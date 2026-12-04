import { useEffect, useRef, useState } from "react";

/**
 * Adds `.in` once the element scrolls into view (one-shot). SSR-safe: renders
 * without the class, enhances on mount. Respects reduced-motion by resolving
 * immediately so content is never hidden.
 *
 * Above-the-fold: any element that intersects the real viewport on mount (or on
 * the next animation frame after layout) is revealed immediately — so hero CTAs
 * are never stuck at opacity 0 while a stricter rootMargin waits for scroll.
 * Below-the-fold sections still use rootMargin (default bottom -12%) so they
 * do not animate prematurely from a tiny peek at the fold.
 */
export function useInView<T extends HTMLElement>(options?: {
  rootMargin?: string;
  threshold?: number;
  once?: boolean;
  /**
   * Reveal on mount without waiting for intersection. Use for hero / first-screen
   * content that must never stay at opacity 0 on short viewports where layout
   * places CTAs a few pixels below the fold.
   */
  eager?: boolean;
}) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(() => Boolean(options?.eager));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      options?.eager ||
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setInView(true);
      return;
    }

    const once = options?.once ?? true;
    let io: IntersectionObserver | null = null;
    let raf = 0;
    let cancelled = false;

    const isInInitialViewport = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      return rect.top < vh && rect.bottom > 0;
    };

    const reveal = () => {
      if (cancelled) return;
      setInView(true);
      if (once) io?.disconnect();
    };

    const observe = () => {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              reveal();
              if (once) io?.unobserve(e.target);
            } else if (!once) {
              setInView(false);
            }
          });
        },
        {
          /* Stricter bottom margin only for scroll-triggered (below-fold) reveals. */
          rootMargin: options?.rootMargin ?? "0px 0px -12% 0px",
          threshold: options?.threshold ?? 0,
        },
      );
      io.observe(el);
    };

    if (isInInitialViewport()) {
      reveal();
      if (once) return () => {
        cancelled = true;
      };
      observe();
    } else {
      /* One rAF pass catches late layout (fonts/nav) for true above-the-fold nodes. */
      raf = requestAnimationFrame(() => {
        if (cancelled) return;
        if (isInInitialViewport()) {
          reveal();
          if (once) return;
        }
        observe();
      });
    }

    return () => {
      cancelled = true;
      if (raf) cancelAnimationFrame(raf);
      io?.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { ref, inView };
}
