import { lazy, Suspense, useEffect, useRef, type RefObject } from "react";
import { useMotionTier } from "@/hooks/use-motion-tier";
import { gsap, ScrollTrigger, registerScroll } from "./gsap-setup";
import { MaskedHeading, SectionTransition } from "./primitives";

/* Reuse the production 3D dashboard scene — lazy + client-only so three.js
   stays out of the initial bundle. Its bars grow with a scroll-scrubbed
   progress value (kRef), so the scene is driven by the reader, not a timer. */
const DashboardCanvas = lazy(() => import("@/components/three/DashboardCanvas"));

/** Honest analytics capabilities — what the dashboard actually surfaces. */
const POINTS = [
  {
    k: "01",
    h: "Queues across the board",
    d: "See how queues move across services, counters and branches — in one view.",
  },
  {
    k: "02",
    h: "Counters in the browser",
    d: "Staff call the next token with a tap; nothing to install, no queue hardware.",
  },
  {
    k: "03",
    h: "One account, every branch",
    d: "Switch between locations with isolation and per-branch settings intact.",
  },
];

/* 2D fallback bar chart — SSR, reduced-motion and 3D-Suspense fallback.
   Abstract rhythm, deliberately unlabelled: illustrative, not live figures.
   Heights are driven by applyProgress → direct DOM writes (no React re-renders). */
const HEIGHTS = [38, 62, 48, 84, 58, 96, 70, 80, 52];
function Scene2D({ barsRef }: { barsRef: RefObject<HTMLDivElement | null> }) {
  return (
    <div ref={barsRef} className="ps-bars" aria-hidden="true">
      {HEIGHTS.map((h, i) => (
        <span key={i} className="ps-bar" style={{ height: `${h}%` }} />
      ))}
    </div>
  );
}

export function ProductShowcase() {
  const root = useRef<HTMLElement>(null);
  const barsRef = useRef<HTMLDivElement>(null);
  const { mounted, tier } = useMotionTier();
  const use3D = mounted && tier !== "off";

  /* Continuous growth progress shared with the 3D scene (read each frame, no re-render). */
  const kRef = useRef(1);

  const applyProgress = (v: number) => {
    kRef.current = v;
    const el = barsRef.current;
    if (!el) return;
    const kids = el.children;
    for (let i = 0; i < kids.length; i++) {
      (kids[i] as HTMLElement).style.height = `${Math.max(6, HEIGHTS[i]! * v)}%`;
    }
  };

  useEffect(() => {
    registerScroll();
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      barsRef.current?.classList.add("is-live");
      applyProgress(0);
      const st = ScrollTrigger.create({
        trigger: root.current,
        start: "top 70%",
        end: "bottom 75%",
        scrub: true,
        onUpdate: (self) => applyProgress(self.progress),
      });
      return () => {
        barsRef.current?.classList.remove("is-live");
        st.kill();
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} id="product" className="site-section is-dark ps">
      <div className="site-container is-wide ps-grid">
        <div className="ps-copy">
          <p className="site-eyebrow">Live operations</p>
          <MaskedHeading
            as="h2"
            className="site-h2"
            lines={["The whole floor,", "on one screen."]}
            lineClassName={(i) => (i === 1 ? "site-grad-text" : undefined)}
          />
          <SectionTransition variant="rise" delay={0.08}>
            <p className="site-lead" style={{ marginTop: 18 }}>
              Watch queues, counters and branches move together. Scroll to bring the view to life.
            </p>
          </SectionTransition>

          <SectionTransition as="ul" variant="stagger" className="ps-points">
            {POINTS.map((pt) => (
              <li key={pt.k}>
                <span className="ps-k">{pt.k}</span>
                <div>
                  <h3 className="site-h3">{pt.h}</h3>
                  <p>{pt.d}</p>
                </div>
              </li>
            ))}
          </SectionTransition>
        </div>

        <div className="ps-stage">
          {use3D ? (
            <div className="ps-canvas" aria-hidden="true">
              <Suspense fallback={<Scene2D barsRef={barsRef} />}>
                <DashboardCanvas kRef={kRef} tier={tier} />
              </Suspense>
            </div>
          ) : (
            <Scene2D barsRef={barsRef} />
          )}
          <p className="ps-note">Illustrative preview — not live data.</p>
        </div>
      </div>
    </section>
  );
}
