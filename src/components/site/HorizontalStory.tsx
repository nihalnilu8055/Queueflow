import { useEffect, useRef, useState, type ReactNode } from "react";
import { gsap, registerScroll } from "./gsap-setup";

interface Props {
  eyebrow?: string;
  title?: ReactNode;
  children: ReactNode; // the slides
}

/**
 * Reusable horizontal-storytelling scaffold — the one place that owns the
 * pin/scrub logic so every horizontal section behaves identically.
 *
 *  - Desktop + motion allowed → GSAP pins the section and scrubs the track
 *    sideways with vertical scroll; progress bar tracks it. No scroll hijacking
 *    beyond the pin, length is bounded to the track width.
 *  - Touch / small / reduced-motion → native horizontal scroll-snap row
 *    (trackpad + swipe friendly, keyboard-scrollable). SSR renders this mode,
 *    so the content is usable before/without JS.
 */
export function HorizontalStory({ eyebrow, title, children }: Props) {
  const section = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    registerScroll();
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      const t = track.current;
      const sec = section.current;
      if (!t || !sec) return;
      setPinned(true);
      const distance = () => t.scrollWidth - window.innerWidth + window.innerWidth * 0.08;

      const navOffset = () => {
        const nav = document.querySelector(".site-nav");
        const h = nav?.getBoundingClientRect().height;
        return Math.ceil(h && h > 0 ? h : 72);
      };

      const tween = gsap.to(t, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: sec,
          /* Pin below the live fixed SiteNav height (not a hard-coded guess). */
          start: () => `top ${navOffset()}px`,
          end: () => `+=${distance()}`,
          scrub: 0.6,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => bar.current?.style.setProperty("--p", String(self.progress)),
        },
      });
      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
        setPinned(false);
      };
    });
    return () => mm.revert();
  }, []);

  // native-mode progress (touch / reduced-motion)
  const onNativeScroll = () => {
    if (pinned) return;
    const t = track.current;
    if (!t) return;
    const max = t.scrollWidth - t.clientWidth;
    bar.current?.style.setProperty("--p", String(max > 0 ? t.scrollLeft / max : 0));
  };

  return (
    <section ref={section} className={`site-hrail ${pinned ? "is-pinned" : "is-native"}`}>
      {(eyebrow || title) && (
        <div className="site-hrail-head">
          {eyebrow && <span className="site-eyebrow">{eyebrow}</span>}
          {title && <h2 className="site-h3 site-hrail-title">{title}</h2>}
          <span className="site-hrail-bar">
            <span ref={bar}>
              <i />
            </span>
          </span>
        </div>
      )}
      <div
        ref={track}
        className="site-hrail-track"
        onScroll={onNativeScroll}
        tabIndex={pinned ? -1 : 0}
        role="group"
        aria-label="Horizontal story — scroll or swipe"
      >
        {children}
      </div>
    </section>
  );
}
