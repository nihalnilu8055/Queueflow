/**
 * ARCHIVED section — only used by unused Landing.tsx; not on production "/".
 * Production storytelling lives under `src/components/site`.
 */
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Bell, Check, QrCode } from "lucide-react";
import { useMotionTier } from "@/hooks/use-motion-tier";

/* 3D journey scene — lazy + client-only so three.js stays out of the initial bundle. */
const JourneyCanvas = lazy(() => import("@/components/three/JourneyCanvas"));

const steps = [
  {
    k: "Arrive",
    t: "A QR code at the door",
    d: "The customer walks in and sees your branch QR code. No app to install, no kiosk to queue at.",
  },
  {
    k: "Scan",
    t: "Scan and choose a service",
    d: "They scan from the phone browser, pick a service and, where the branch allows, a staff member.",
  },
  {
    k: "Token",
    t: "A digital token, instantly",
    d: "A token is issued on their phone, with their position and an estimated wait.",
  },
  {
    k: "Position",
    t: "Watch the line move",
    d: "Their position updates live as staff call tokens at the counter.",
  },
  {
    k: "Wait",
    t: "Wait anywhere",
    d: "The estimated wait updates too, so they can sit, shop or step out.",
  },
  {
    k: "Alert",
    t: "Called back on time",
    d: "A browser, SMS or WhatsApp alert tells them it is their turn.",
  },
  {
    k: "Served",
    t: "Straight to the counter",
    d: "They head to the named counter, get served, and see a thank-you and review prompt.",
  },
];
const ahead = [6, 6, 6, 4, 2, 0, 0];
const wait = ["", "", "~18 min", "~12 min", "~6 min", "Now", "Done"];

function Screen({ s }: { s: number }) {
  if (s <= 1)
    return (
      <div className="jr-screen jr-center">
        <div className={`jr-qr ${s === 1 ? "jr-qr-scan" : ""}`}>
          <QrCode size={96} strokeWidth={1.2} />
          {s === 1 && <span className="jr-scanline" />}
        </div>
        <p className="jr-small">{s === 0 ? "City Clinic · Branch 1" : "Scanning branch code…"}</p>
        {s === 1 && (
          <div className="jr-chips">
            <span className="jr-chip-on">Consultation</span>
            <span>Lab tests</span>
            <span>Pharmacy</span>
          </div>
        )}
      </div>
    );
  if (s === 6)
    return (
      <div className="jr-screen jr-center">
        <span className="jr-done">
          <Check size={34} />
        </span>
        <p className="jr-big">Counter 2</p>
        <p className="jr-small">Please proceed. Thank you for waiting!</p>
        <p className="jr-review">How was your visit? ★★★★★</p>
      </div>
    );
  return (
    <div className="jr-screen">
      <p className="jr-small">Consultation · City Clinic</p>
      <div className="jr-token">
        <p>YOUR TOKEN</p>
        <strong>A‑042</strong>
      </div>
      <div className="jr-stats">
        <div>
          <p>People ahead</p>
          <strong>{ahead[s]}</strong>
        </div>
        <div>
          <p>Est. wait</p>
          <strong>{wait[s]}</strong>
        </div>
      </div>
      <div className="jr-bar">
        <span style={{ width: `${((6 - (ahead[s] ?? 6)) / 6) * 100}%` }} />
      </div>
      {s === 5 && (
        <div className="jr-alert">
          <Bell size={16} />
          <div>
            <b>It’s your turn</b>
            <p>A‑042 · Counter 2</p>
          </div>
        </div>
      )}
    </div>
  );
}

/* Static CSS phone — SSR / reduced-motion fallback and the 3D Suspense fallback. */
function PhoneFallback({ s }: { s: number }) {
  return (
    <div className="jr-phone" aria-live="polite">
      <div className="jr-notch" />
      <Screen s={s} />
    </div>
  );
}

export function Journey() {
  const root = useRef<HTMLElement>(null);
  const [s, setS] = useState(0);
  const { mounted, tier } = useMotionTier();
  const use3D = mounted && tier !== "off";
  /* Continuous scroll progress (0..1) shared with the 3D scene for smooth rotation/camera. */
  const progress = useRef(0);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const st = ScrollTrigger.create({
        trigger: ".jr-stage",
        start: "top 88px",
        end: "+=240%",
        pin: true,
        scrub: true,
        onUpdate: (self) => {
          progress.current = self.progress;
          setS(Math.min(6, Math.floor(self.progress * 7)));
        },
      });
      return () => st.kill();
    });
    return () => mm.revert();
  }, []);
  const cur = steps[s] ?? steps[0]!;
  return (
    <section id="product" ref={root} className="jr">
      <div className="jr-intro">
        <p className="jr-eyebrow">01 — THE CUSTOMER JOURNEY</p>
        <h2>
          The line moves
          <br />
          to their pocket.
        </h2>
        <p>
          From the first scan to the counter, QueueFlow runs the whole visit in the customer’s phone
          browser.
        </p>
      </div>
      <div id="how" className="jr-stage">
        <div className="jr-copy">
          <p className="jr-count">
            {String(s + 1).padStart(2, "0")} / 07 · {cur.k.toUpperCase()}
          </p>
          <h3 key={s} className="jr-title">
            {cur.t}
          </h3>
          <p className="jr-desc">{cur.d}</p>
          <ol className="jr-steps" aria-label="Journey steps">
            {steps.map((x, i) => (
              <li key={x.k}>
                <button
                  type="button"
                  aria-current={i === s ? "step" : undefined}
                  onClick={() => setS(i)}
                >
                  {x.k}
                </button>
              </li>
            ))}
          </ol>
        </div>
        <div className="jr-ambient" aria-hidden="true" />
        {use3D ? (
          <div className="jr-canvas" aria-hidden="true">
            <Suspense fallback={<PhoneFallback s={s} />}>
              <JourneyCanvas progressRef={progress} step={s} tier={tier} />
            </Suspense>
          </div>
        ) : (
          <PhoneFallback s={s} />
        )}
      </div>
    </section>
  );
}
