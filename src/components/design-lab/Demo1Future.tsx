import { lazy, Suspense, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMotionTier } from "@/hooks/use-motion-tier";
import { DemoFrame } from "./DemoFrame";
import { CAPABILITIES } from "./content";

const FutureScene = lazy(() => import("./three/FutureScene"));

const HEADLINE = "WAIT ANYWHERE";

/* 2D fallback shown under reduced-motion / SSR / while the WebGL scene loads. */
function StageFallback() {
  return (
    <div className="d1-fallback" aria-hidden="true">
      <div className="d1-fallback-phone">
        <span>A‑042</span>
        <em>You're next · Counter 2</em>
      </div>
    </div>
  );
}

const STORY = [
  {
    k: "01",
    t: "Scan to join",
    d: "A customer scans the branch QR code and joins the queue straight from their phone browser — no app to install.",
  },
  {
    k: "02",
    t: "A living ticket",
    d: "The paper slip becomes a digital token that tracks position and estimated wait in real time.",
  },
  {
    k: "03",
    t: "Called back",
    d: "When their turn is near, QueueFlow reaches them over WhatsApp, SMS, email or a browser alert.",
  },
];

export function Demo1Future() {
  const root = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const { mounted, tier, pointerFine } = useMotionTier();
  const use3D = mounted && tier !== "off";

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const st = ScrollTrigger.create({
        trigger: root.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          progress.current = self.progress;
        },
      });
      // scroll-reveal for story panels
      const els = root.current?.querySelectorAll<HTMLElement>(".dl-rise") ?? [];
      els.forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 85%",
          onEnter: () => el.classList.add("in"),
        });
      });
      return () => st.kill();
    });
    return () => mm.revert();
  }, []);

  return (
    <DemoFrame current={1} className="d1">
      <div className="d1-stage" aria-hidden="true">
        {use3D ? (
          <Suspense fallback={<StageFallback />}>
            <FutureScene progressRef={progress} tier={tier} pointerFine={pointerFine} />
          </Suspense>
        ) : (
          <StageFallback />
        )}
      </div>

      <div ref={root} className="d1-scroll">
        <section className="d1-hero">
          <p className="d1-eyebrow">QueueFlow · Future Dimension</p>
          <h1 className="d1-headline" aria-label="Wait anywhere">
            {HEADLINE.split("").map((c, i) => (
              <span
                key={i}
                className={c === " " ? "d1-space" : "d1-char"}
                style={{ ["--i" as string]: i }}
              >
                {c === " " ? " " : c}
              </span>
            ))}
          </h1>
          <p className="d1-sub">
            The virtual queue, rendered as a cinematic object. Scan a QR, carry a live ticket, and
            leave the line behind.
          </p>
          <span className="d1-scrollcue">Scroll to orbit ↓</span>
        </section>

        {STORY.map((s) => (
          <section key={s.k} className="d1-panel dl-rise">
            <span className="d1-panel-k">{s.k}</span>
            <h2>{s.t}</h2>
            <p>{s.d}</p>
          </section>
        ))}

        <section className="d1-grid dl-rise">
          <h2 className="d1-grid-title">One product, end to end</h2>
          <ul>
            {CAPABILITIES.map((c) => (
              <li key={c.key}>
                <strong>{c.title}</strong>
                <span>{c.blurb}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </DemoFrame>
  );
}
