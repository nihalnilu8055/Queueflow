import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const pairs = [
  ["Paper tickets", "QR joining"],
  ["Standing in line", "Digital tickets on their phone"],
  ["Manual counter calls", "Real-time queue tracking"],
  ["No idea how long", "Notifications when it’s their turn"],
];

export function Transformation() {
  const root = useRef<HTMLElement>(null);
  const [p, setP] = useState(1);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      setP(0);
      const st = ScrollTrigger.create({
        trigger: root.current,
        start: "top 60%",
        end: "bottom 70%",
        scrub: true,
        onUpdate: (self) => setP(self.progress),
      });
      return () => st.kill();
    });
    return () => mm.revert();
  }, []);
  const digital = p > 0.5;
  return (
    <section ref={root} className="tf">
      <div className="tf-head">
        <p className="jr-eyebrow">02 — BEFORE & AFTER</p>
        <h2>
          Same visit.
          <br />
          <span>A calmer room.</span>
        </h2>
        <div className="tf-toggle" role="group" aria-label="Compare queues">
          <button aria-pressed={!digital} onClick={() => setP(0)}>
            Traditional queue
          </button>
          <button aria-pressed={digital} onClick={() => setP(1)}>
            QueueFlow
          </button>
        </div>
      </div>
      <div className="tf-scene" aria-hidden="true">
        <div className="tf-counter">{digital ? "COUNTER 2 · A‑039" : "COUNTER"}</div>
        {Array.from({ length: 10 }).map((_, i) => {
          const x = (1 - p) * (8 + i * 6.5) + p * [12, 28, 47, 66, 84, 20, 38, 58, 76, 91][i]!;
          const y = (1 - p) * 0 + p * [58, 12, 50, 18, 46, 78, 70, 82, 74, 20][i]!;
          return (
            <span
              key={i}
              className="tf-person"
              style={{ left: `${x}%`, bottom: `${10 + y * 0.7}%` }}
            >
              <i className={digital ? "tf-phone" : "tf-paper"}>
                {digital ? `A‑0${43 + i}` : `${17 + i}`}
              </i>
            </span>
          );
        })}
      </div>
      <ul className="tf-list">
        {pairs.map(([a, b]) => (
          <li key={a}>
            <s style={{ opacity: 1 - p }}>{a}</s>
            <b style={{ opacity: p }}>{b}</b>
          </li>
        ))}
      </ul>
    </section>
  );
}
