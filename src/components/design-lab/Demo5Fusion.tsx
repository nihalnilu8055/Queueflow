import { lazy, Suspense, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMotionTier } from "@/hooks/use-motion-tier";
import { DemoFrame } from "./DemoFrame";

const FusionScene = lazy(() => import("./three/FusionScene"));

const CHAPTERS = [
  {
    tag: "SCAN",
    h: "Join without an app",
    d: "A QR on the counter or embedded anywhere online. The customer joins from their own phone browser in one tap.",
    grad: "linear-gradient(135deg, #079ddb, #53d9f5)",
  },
  {
    tag: "HOLD",
    h: "A ticket that thinks",
    d: "The slip becomes a live token — position, estimated wait, and a nudge when the turn is close.",
    grad: "linear-gradient(135deg, #247bff, #53d9f5)",
  },
  {
    tag: "ARRIVE",
    h: "Called on every channel",
    d: "WhatsApp, SMS, email and browser alerts reach the customer, while the lobby board calls the token aloud.",
    grad: "linear-gradient(135deg, #071b32, #247bff)",
  },
];

function SceneFallback() {
  return (
    <div className="d5-fallback" aria-hidden="true">
      A‑042
    </div>
  );
}

export function Demo5Fusion() {
  const root = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const { mounted, tier } = useMotionTier();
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
      const els = root.current?.querySelectorAll<HTMLElement>(".dl-rise, .d5-reveal") ?? [];
      const trs = [...els].map((el) =>
        ScrollTrigger.create({
          trigger: el,
          start: "top 84%",
          onEnter: () => el.classList.add("in"),
        }),
      );
      return () => {
        st.kill();
        trs.forEach((t) => t.kill());
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <DemoFrame current={5} className="d5">
      <div className="d5-stage" aria-hidden="true">
        {use3D ? (
          <Suspense fallback={<SceneFallback />}>
            <FusionScene progressRef={progress} tier={tier} />
          </Suspense>
        ) : (
          <SceneFallback />
        )}
      </div>

      <div ref={root} className="d5-scroll">
        <section className="d5-hero">
          <p className="d5-eyebrow">QueueFlow · Creative Fusion</p>
          <h1 className="d5-title">
            <span className="d5-l1">THE QUEUE,</span>
            <span className="d5-l2">RE-COMPOSED</span>
          </h1>
          <p className="d5-sub">
            Product design and creative development in one piece — a 3D token at the centre, kinetic
            type around it, and the QueueFlow story told as you scroll.
          </p>
        </section>

        {CHAPTERS.map((c, i) => (
          <section key={c.tag} className={`d5-chapter ${i % 2 ? "is-rev" : ""}`}>
            <div className="d5-reveal" style={{ ["--g" as string]: c.grad }}>
              <span className="d5-reveal-tag">{c.tag}</span>
              <span className="d5-reveal-num">{String(i + 1).padStart(2, "0")}</span>
            </div>
            <div className="d5-copy dl-rise">
              <h2>{c.h}</h2>
              <p>{c.d}</p>
            </div>
          </section>
        ))}

        <section className="d5-cards dl-rise">
          <h2 className="d5-cards-h">Everything, floating in one surface</h2>
          <div className="d5-cards-grid">
            {[
              ["Appointments", "Book ahead · one deposit"],
              ["Branches", "Every location · one account"],
              ["Counters", "Call next in the browser"],
              ["Lobby", "Live board on any screen"],
              ["Analytics", "How queues really move"],
              ["Notifications", "WhatsApp · SMS · email"],
            ].map(([t, d], i) => (
              <div key={t} className="d5-card" style={{ ["--d" as string]: `${i * 0.05}s` }}>
                <strong>{t}</strong>
                <span>{d}</span>
              </div>
            ))}
          </div>
          <a className="dlab-cta" href="https://q-flow.app/" target="_blank" rel="noreferrer">
            Explore QueueFlow ↗
          </a>
        </section>
      </div>
    </DemoFrame>
  );
}
