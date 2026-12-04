import { lazy, Suspense, useEffect, useRef, useState, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMotionTier } from "@/hooks/use-motion-tier";

/* 3D before→after scene — lazy + client-only so three.js stays out of the initial bundle. */
const TransformCanvas = lazy(() => import("@/components/three/TransformCanvas"));

const pairs = [
  ["Paper tickets", "QR joining"],
  ["Standing in line", "Digital tickets on their phone"],
  ["Manual counter calls", "Real-time queue tracking"],
  ["No idea how long", "Notifications when it’s their turn"],
];

/* Ten people: packed single-file queue (before) → calm, spread-out room (after). */
const beforeX = [8, 15, 22, 29, 36, 43, 50, 57, 64, 71];
const afterX = [10, 26, 42, 58, 74, 18, 36, 54, 70, 86];
const afterB = [16, 46, 22, 50, 14, 66, 58, 74, 40, 30];
const BEFORE_B = 6;

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

/* 2D CSS before→after scene — SSR / reduced-motion fallback and 3D Suspense fallback. */
function Scene2D({ p, digital }: { p: number; digital: boolean }) {
  return (
    <div className="tf-scene" aria-hidden="true">
      <span className="tf-floor" />
      <span className="tf-rope" style={{ opacity: 1 - p }} />

      <div className="tf-desk">
        <span className="tf-desk-glow" style={{ opacity: p }} />
        <div className="tf-desk-screen">
          <p>{digital ? "NOW SERVING" : "COUNTER"}</p>
          <strong>{digital ? "A‑039" : "—"}</strong>
          <span className="tf-desk-live" style={{ opacity: p }}>
            <i /> Counter 2 · live
          </span>
        </div>
      </div>

      {Array.from({ length: 10 }).map((_, i) => {
        const x = lerp(beforeX[i]!, afterX[i]!, p);
        const b = lerp(BEFORE_B, afterB[i]!, p);
        const depth = 1 - (b / 100) * 0.32 * p;
        const style = {
          left: `${x}%`,
          bottom: `${8 + b * 0.62}%`,
          "--d": depth.toFixed(3),
          "--delay": `${i * 0.03}s`,
        } as CSSProperties;
        return (
          <span key={i} className="tf-person" style={style}>
            <span className="tf-tag">{digital ? `A‑0${43 + i}` : `${17 + i}`}</span>
            <span className="tf-fig">
              <span className="tf-head-dot" />
              <span className="tf-torso" />
            </span>
          </span>
        );
      })}
    </div>
  );
}

/** ARCHIVED section — only used by unused Landing.tsx; not on production "/". */
export function Transformation() {
  const root = useRef<HTMLElement>(null);
  const [p, setP] = useState(1);
  const { mounted, tier } = useMotionTier();
  const use3D = mounted && tier !== "off";
  /* Continuous before→after progress shared with the 3D scene (read each frame, no re-render). */
  const pRef = useRef(1);
  const set = (v: number) => {
    pRef.current = v;
    setP(v);
  };
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      set(0);
      const st = ScrollTrigger.create({
        trigger: root.current,
        start: "top 60%",
        end: "bottom 70%",
        scrub: true,
        onUpdate: (self) => set(self.progress),
      });
      return () => st.kill();
    });
    return () => mm.revert();
  }, []);
  const digital = p > 0.5;
  return (
    <section ref={root} className="tf" data-mode={digital ? "after" : "before"}>
      <div className="tf-head">
        <p className="jr-eyebrow">02 — BEFORE &amp; AFTER</p>
        <h2>
          Same visit.
          <br />
          <span>A calmer room.</span>
        </h2>
        <div className="tf-toggle" role="group" aria-label="Compare queues">
          <span className="tf-toggle-ind" style={{ transform: `translateX(${p * 100}%)` }} />
          <button type="button" aria-pressed={!digital} onClick={() => set(0)}>
            Traditional queue
          </button>
          <button type="button" aria-pressed={digital} onClick={() => set(1)}>
            QueueFlow
          </button>
        </div>
      </div>

      {use3D ? (
        <div className="tf-canvas" aria-hidden="true">
          <Suspense fallback={<Scene2D p={p} digital={digital} />}>
            <TransformCanvas pRef={pRef} tier={tier} />
          </Suspense>
        </div>
      ) : (
        <Scene2D p={p} digital={digital} />
      )}

      <ul className="tf-list">
        {pairs.map(([a, b]) => (
          <li key={a}>
            <s>{a}</s>
            <b>{b}</b>
          </li>
        ))}
      </ul>
    </section>
  );
}
