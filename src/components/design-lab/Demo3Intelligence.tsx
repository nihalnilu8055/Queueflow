import { lazy, Suspense, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMotionTier } from "@/hooks/use-motion-tier";
import { DemoFrame } from "./DemoFrame";

const IntelScene = lazy(() => import("./three/IntelScene"));

/* Illustrative token flow for the interactive counter — a mock control, not live data. */
const TOKENS = ["A‑039", "A‑040", "A‑041", "A‑042", "B‑116", "B‑117"];
const BARS = [48, 72, 56, 90, 64, 82, 70, 88, 60];

function StageFallback() {
  return (
    <div className="d3-fallback" aria-hidden="true">
      <div className="d3-fallback-card" />
    </div>
  );
}

export function Demo3Intelligence() {
  const root = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const { mounted, tier, pointerFine } = useMotionTier();
  const use3D = mounted && tier !== "off";

  const [idx, setIdx] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const callNext = () => {
    const next = (idx + 1) % TOKENS.length;
    setIdx(next);
    setToast(`Now serving ${TOKENS[next]} · Counter 2`);
    window.setTimeout(() => setToast(null), 2600);
  };

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const st = ScrollTrigger.create({
        trigger: root.current,
        start: "top top",
        end: "60% bottom",
        scrub: true,
        onUpdate: (self) => {
          progress.current = self.progress;
        },
      });
      const els = root.current?.querySelectorAll<HTMLElement>(".dl-rise") ?? [];
      const trs = [...els].map((el) =>
        ScrollTrigger.create({
          trigger: el,
          start: "top 86%",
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
    <DemoFrame current={3} className="d3">
      <div ref={root} className="d3-scroll">
        <section className="d3-hero">
          <div className="d3-stage" aria-hidden="true">
            {use3D ? (
              <Suspense fallback={<StageFallback />}>
                <IntelScene progressRef={progress} tier={tier} pointerFine={pointerFine} />
              </Suspense>
            ) : (
              <StageFallback />
            )}
          </div>
          <div className="d3-hero-copy">
            <p className="d3-eyebrow">QueueFlow · Digital Intelligence</p>
            <h1>
              The counter,
              <br />
              <span>in a browser.</span>
            </h1>
            <p className="d3-sub">
              A premium control surface for live queues — accurate QueueFlow screens, floating
              analytics and real-time counters, all in the browser.
            </p>
          </div>
        </section>

        <section className="d3-control dl-rise">
          <div className="d3-glass d3-board">
            <header>
              <p>Live counter</p>
              <span className="d3-live">
                <i /> Live
              </span>
            </header>
            <div className="d3-now">
              <span>Now serving</span>
              <strong key={idx}>{TOKENS[idx]}</strong>
              <em>Counter 2</em>
            </div>
            <ul className="d3-queue">
              {TOKENS.slice(0, 4).map((t, i) => (
                <li key={t} className={i === 0 ? "is-serving" : ""}>
                  <span>{t}</span>
                  <em>{i === 0 ? "Serving" : "Waiting"}</em>
                </li>
              ))}
            </ul>
            <button type="button" className="d3-callnext" onClick={callNext}>
              Call next →
            </button>
            <p className="d3-note">Illustrative control — not live data</p>
          </div>

          <div className="d3-glass d3-analytics">
            <header>
              <p>Queue rhythm</p>
              <span className="d3-tag">by service</span>
            </header>
            <div className="d3-bars">
              {BARS.map((h, i) => (
                <span key={i} style={{ ["--h" as string]: `${h}%`, ["--i" as string]: i }} />
              ))}
            </div>
            <div className="d3-kpis">
              {["Waiting", "Served", "Avg. wait"].map((k) => (
                <div key={k}>
                  <span>{k}</span>
                  <strong>—</strong>
                </div>
              ))}
            </div>
            <p className="d3-note">Shape is illustrative — figures shown as —</p>
          </div>
        </section>

        <section className="d3-strip dl-rise">
          {[
            ["Appointments", "Book ahead, reschedule, one deposit."],
            ["Branch management", "Every location from one account."],
            ["Notifications", "WhatsApp, SMS, email, browser alerts."],
            ["Lobby displays", "A live board on any screen."],
          ].map(([t, d]) => (
            <div key={t} className="d3-strip-card">
              <strong>{t}</strong>
              <span>{d}</span>
            </div>
          ))}
        </section>
      </div>

      <div className={`d3-toast ${toast ? "is-on" : ""}`} aria-live="polite">
        {toast}
      </div>
    </DemoFrame>
  );
}
