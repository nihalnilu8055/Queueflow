import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, registerScroll } from "./gsap-setup";

/**
 * Lenis smooth-scroll for SiteHome ("/"). It drives the native scroll and feeds
 * ScrollTrigger — one engine, no hijacking:
 *   - disabled on touch / coarse pointers → natural mobile scrolling
 *   - disabled under prefers-reduced-motion
 *   - in-page #anchor links scroll smoothly through Lenis
 *   - gsap.ticker runs Lenis' RAF; ScrollTrigger.update on every scroll
 */
export function useSmoothScroll() {
  useEffect(() => {
    registerScroll();
    let cancelled = false;

    const refreshWhenFontsReady = () => {
      const fonts = document.fonts;
      if (!fonts?.ready) {
        ScrollTrigger.refresh();
        return;
      }
      void fonts.ready.then(() => {
        if (!cancelled) ScrollTrigger.refresh();
      });
    };

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (reduce || !fine) {
      refreshWhenFontsReady();
      return () => {
        cancelled = true;
      };
    }

    const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, smoothWheel: true });
    const onLenisScroll = () => ScrollTrigger.update();

    lenis.on("scroll", onLenisScroll);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const navOffset = () => {
      const nav = document.querySelector(".site-nav");
      const h = nav?.getBoundingClientRect().height;
      return -(Math.ceil(h && h > 0 ? h : 72));
    };

    // smooth in-page anchor navigation
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href");
      if (!id || id === "#") return;
      const el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el as HTMLElement, { offset: navOffset() });
    };
    document.addEventListener("click", onClick);

    refreshWhenFontsReady();

    return () => {
      cancelled = true;
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(raf);
      /* Restore GSAP default lag smoothing for other pages after Lenis teardown. */
      gsap.ticker.lagSmoothing(500);
      lenis.off("scroll", onLenisScroll);
      lenis.destroy();
      ScrollTrigger.refresh();
    };
  }, []);
}
