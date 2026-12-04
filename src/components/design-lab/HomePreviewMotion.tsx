import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMotionTier } from "@/hooks/use-motion-tier";
import "./lab.css";
import { LINKS } from "./content";

/**
 * HOME PREVIEW — a DARK, 3D, fully-animated Motion Culture re-skin of the real
 * QueueFlow homepage. Every section carries production landing copy, retold with
 * live Three.js objects, scroll-scrubbed motion, a pinned horizontal slider and
 * kinetic type. PREVIEW route only — the live homepage ("/" → Landing.tsx) is
 * left untouched. No raster images: all visuals are 3D or animated SVG/CSS.
 *
 * Honesty from the real site is preserved — the product scene is captioned
 * "Illustrative preview — not live data" and no invented stats/testimonials or
 * integrations appear anywhere.
 */

/* Lazy, client-only 3D scenes (three.js stays out of the initial/SSR bundle). */
const FutureScene = lazy(() => import("./three/FutureScene"));
const IntelScene = lazy(() => import("./three/IntelScene"));
const UniverseScene = lazy(() => import("./three/UniverseScene"));

/* Character-by-character reveal. */
function Split({ text, className }: { text: string; className?: string }) {
  return (
    <span className={className} aria-label={text}>
      {text.split("").map((c, i) => (
        <span key={i} className="d2-ch" style={{ ["--i" as string]: i }} aria-hidden="true">
          {c === " " ? " " : c}
        </span>
      ))}
    </span>
  );
}

/* ---- animated SVG artwork (currentColor + --d2-accent/cyan) ---- */
function ArtScan() {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true">
      {[
        [6, 6],
        [84, 6],
        [6, 84],
      ].map(([x, y]) => (
        <rect
          key={`${x}-${y}`}
          x={x}
          y={y}
          width="30"
          height="30"
          rx="4"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
        />
      ))}
      <rect x="16" y="16" width="10" height="10" fill="currentColor" />
      <rect x="94" y="16" width="10" height="10" fill="currentColor" />
      <rect x="16" y="94" width="10" height="10" fill="currentColor" />
      {[48, 60, 72, 84, 96].map((y) =>
        [48, 60, 72, 84, 96].map((x) =>
          (x + y) % 24 === 0 ? (
            <rect key={`${x}-${y}`} x={x} y={y} width="8" height="8" fill="currentColor" />
          ) : null,
        ),
      )}
      <rect
        x="84"
        y="84"
        width="30"
        height="30"
        rx="4"
        fill="none"
        stroke="var(--d2-accent)"
        strokeWidth="4"
      />
      <line
        className="d2-scanline"
        x1="6"
        y1="60"
        x2="114"
        y2="60"
        stroke="var(--d2-accent)"
        strokeWidth="3"
      />
    </svg>
  );
}
function ArtTicket() {
  return (
    <svg viewBox="0 0 160 110" aria-hidden="true">
      <rect
        x="6"
        y="14"
        width="148"
        height="82"
        rx="12"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
      />
      <line
        x1="104"
        y1="14"
        x2="104"
        y2="96"
        stroke="currentColor"
        strokeWidth="2"
        strokeDasharray="5 5"
      />
      <text
        x="20"
        y="50"
        fontFamily="Manrope, sans-serif"
        fontWeight="800"
        fontSize="34"
        fill="var(--d2-accent)"
      >
        A&#8209;042
      </text>
      <rect x="20" y="64" width="64" height="7" rx="3" fill="currentColor" opacity="0.5" />
      <rect x="20" y="76" width="44" height="7" rx="3" fill="currentColor" opacity="0.3" />
      <circle cx="128" cy="55" r="18" fill="none" stroke="var(--d2-accent)" strokeWidth="4" />
      <path
        d="M121 55l5 5 10-11"
        fill="none"
        stroke="var(--d2-accent)"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}
function ArtBoard() {
  return (
    <svg viewBox="0 0 160 110" aria-hidden="true">
      <rect
        x="6"
        y="8"
        width="148"
        height="78"
        rx="10"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
      />
      <text
        x="18"
        y="34"
        fontFamily="JetBrains Mono, monospace"
        fontSize="11"
        fill="currentColor"
        opacity="0.6"
      >
        NOW SERVING
      </text>
      <text
        x="18"
        y="68"
        fontFamily="Manrope, sans-serif"
        fontWeight="800"
        fontSize="34"
        fill="var(--d2-accent)"
      >
        A&#8209;039
      </text>
      <rect x="104" y="24" width="40" height="18" rx="4" fill="currentColor" opacity="0.18" />
      <rect x="104" y="48" width="40" height="18" rx="4" fill="currentColor" opacity="0.1" />
      <line x1="30" y1="94" x2="130" y2="94" stroke="currentColor" strokeWidth="4" />
      <rect x="74" y="86" width="12" height="16" rx="2" fill="currentColor" />
    </svg>
  );
}

/* ---- real homepage content (mirrors Landing.tsx; nothing invented) ---- */
const STEPS = [
  {
    tag: "QR JOINING",
    h: "Scan",
    d: "A QR on the counter, or embedded on any site. The customer joins from their own browser.",
    art: <ArtScan />,
  },
  {
    tag: "DIGITAL TICKETS",
    h: "Hold a token",
    d: "The paper ticket becomes a live digital token — position and wait, always current.",
    art: <ArtTicket />,
  },
  {
    tag: "COUNTERS · LOBBY",
    h: "Get called",
    d: "Staff call the next token in the browser; the lobby board announces it on any screen.",
    art: <ArtBoard />,
  },
] as const;

const ROLES = [
  {
    n: "01",
    tag: "CUSTOMERS",
    h: "Scan & join, no app",
    d: "Scan a branch QR code and join from the phone browser — nothing to install, and the same link embeds on any website.",
    rest: [
      ["Live token tracking", "Position updates in real time"],
      ["Appointments & deposits", "Book ahead and pay a single deposit"],
      ["Cancel & reschedule", "Change plans whenever they shift"],
      ["28 languages, incl. RTL Arabic", "Including full right-to-left Arabic"],
    ],
    art: <ArtTicket />,
  },
  {
    n: "02",
    tag: "STAFF & LOBBY",
    h: "One-tap call next",
    d: "Staff call the next token with a single tap at the counter — no special hardware, just a browser on any screen.",
    rest: [
      ["Audio token calling", "Tokens announced aloud in the lobby"],
      ["Live lobby token board", "Runs on any screen with a browser"],
      ["Thank-you & review prompt", "Shown to the customer after serving"],
    ],
    art: <ArtBoard />,
  },
  {
    n: "03",
    tag: "BACK OFFICE",
    h: "Every branch, one account",
    d: "Run every location from one account with full data isolation, role-based access and per-branch settings.",
    rest: [
      ["Role-based access", "Scoped permissions for staff and managers"],
      ["Per-branch settings", "Services, counters and rules per location"],
      ["Built-in or your own gateway", "Use ours, or connect your provider"],
      ["WhatsApp, SMS & email templates", "Editable, on your own channels"],
    ],
    art: <ArtScan />,
  },
] as const;

const BOOKING = [
  [
    "Select one or more services",
    "Book several services at the same start time, with an optional party size.",
  ],
  [
    "Pick a time, change it later",
    "Choose a slot, then cancel or reschedule whenever plans change.",
  ],
  ["Pay a single deposit", "One deposit covers the whole booking, online and up front."],
  ["Get a reminder before the visit", "An automatic reminder lands before the appointment."],
] as const;

const CHANNELS = [
  ["WhatsApp", "Your own channel"],
  ["SMS & email", "Editable templates"],
  ["Audio calling", "Tokens announced aloud"],
] as const;

const STATIONS = [
  ["Overview", "The whole QueueFlow floor at a glance."],
  ["Reception", "Where customers scan the QR and join."],
  ["Counters", "Staff call the next token from the browser."],
  ["Waiting", "Customers wait anywhere; tokens float live."],
  ["Lobby", "The display board announces who's up."],
] as const;

const INDUSTRIES = [
  ["Clinics & healthcare", "Doctor → lab → pharmacy in one visit."],
  ["Banks & finance", "Route by service type and priority."],
  ["Government & public", "Appointments, walk-ins and 28 languages."],
  ["Salons & spas", "Book a stylist, lock the slot with a deposit."],
  ["Retail & shops", "Service desks, click-and-collect, returns."],
  ["Telecom & service centres", "Transfer between agents without re-queuing."],
  ["Pharmacies", "Orderly prescription pickup."],
  ["Embassies & visa centres", "Booked slots, receipts where required."],
] as const;

const FAQS = [
  [
    "Do customers need to install an app?",
    "No. Customers scan a branch QR code and join from their phone browser. The join link can also be embedded on any website.",
  ],
  [
    "Do we need special hardware?",
    "No. Staff run counters in the browser, and the lobby display runs on any screen with a browser.",
  ],
  [
    "How are customers notified?",
    "Through browser alerts, SMS, WhatsApp and email, with editable templates. Tokens can also be announced aloud on the lobby display.",
  ],
  [
    "Can we manage several branches?",
    "Yes. Every location runs from one account with data isolation, role-based access and per-branch settings.",
  ],
  [
    "Which languages are supported?",
    "The interface is available in 28 languages, including right-to-left Arabic.",
  ],
  [
    "Can we use our own payment gateway?",
    "Yes. Use the built-in payments, or connect your existing provider.",
  ],
] as const;

const TICKER = ["SCAN", "JOIN", "TRACK", "BOOK", "CALL", "ARRIVE"];

function Eyebrow({ n, children }: { n: string; children: ReactNode }) {
  return (
    <p className="hpm-eyebrow">
      <b>{n}</b>
      {children}
    </p>
  );
}

export function HomePreviewMotion({ preview = true }: { preview?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const intelRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const railBar = useRef<HTMLDivElement>(null);

  const heroProgress = useRef(0);
  const intelProgress = useRef(0);
  const branchSel = useRef(0);
  const [station, setStation] = useState(0);

  const { mounted, tier, pointerFine } = useMotionTier();
  const use3D = mounted && tier !== "off";

  const flyTo = (i: number) => {
    branchSel.current = i;
    setStation(i);
  };

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    // Reduced motion: just reveal everything, no scrubbing.
    mm.add("(prefers-reduced-motion: reduce)", () => {
      root.current
        ?.querySelectorAll<HTMLElement>(".dl-rise, .hpm-mask")
        .forEach((el) => el.classList.add("in"));
    });

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const triggers: ScrollTrigger[] = [];

      // scroll-scrubbed hero 3D object ("video model scrolling")
      if (heroRef.current) {
        triggers.push(
          ScrollTrigger.create({
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
            onUpdate: (self) => {
              heroProgress.current = self.progress;
            },
          }),
        );
      }

      // scroll-scrubbed product scene
      if (intelRef.current) {
        triggers.push(
          ScrollTrigger.create({
            trigger: intelRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
            onUpdate: (self) => {
              intelProgress.current = self.progress;
            },
          }),
        );
      }

      // vertical reveals + clip-path masks
      root.current?.querySelectorAll<HTMLElement>(".dl-rise, .hpm-mask").forEach((el) => {
        triggers.push(
          ScrollTrigger.create({
            trigger: el,
            start: "top 86%",
            onEnter: () => el.classList.add("in"),
          }),
        );
      });

      return () => triggers.forEach((t) => t.kill());
    });

    // pinned horizontal slider (desktop + motion allowed)
    mm.add({ rail: "(min-width: 768px) and (prefers-reduced-motion: no-preference)" }, (ctx) => {
      if (!ctx.conditions?.["rail"] || !trackRef.current || !railRef.current) return;
      const t = trackRef.current;
      const scrollLen = t.scrollWidth - window.innerWidth;

      const horiz = gsap.to(t, {
        x: -scrollLen,
        ease: "none",
        scrollTrigger: {
          trigger: railRef.current,
          start: "top top",
          end: () => `+=${scrollLen}`,
          scrub: 0.6,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (railBar.current) railBar.current.style.setProperty("--p", String(self.progress));
          },
        },
      });

      const masks = t.querySelectorAll<HTMLElement>(".hpm-rmask");
      const reveals = [...masks].map((m) =>
        gsap.fromTo(
          m,
          { clipPath: "inset(0 0 100% 0)" },
          {
            clipPath: "inset(0 0 0% 0)",
            ease: "power2.out",
            scrollTrigger: {
              trigger: m,
              containerAnimation: horiz,
              start: "left 80%",
              end: "left 42%",
              scrub: true,
            },
          },
        ),
      );
      const ghosts = t.querySelectorAll<HTMLElement>(".hpm-slide-bg");
      const pars = [...ghosts].map((g) =>
        gsap.fromTo(
          g,
          { xPercent: 14 },
          {
            xPercent: -14,
            ease: "none",
            scrollTrigger: {
              trigger: g,
              containerAnimation: horiz,
              start: "left right",
              end: "right left",
              scrub: true,
            },
          },
        ),
      );

      return () => {
        horiz.scrollTrigger?.kill();
        horiz.kill();
        reveals.forEach((r) => {
          r.scrollTrigger?.kill();
          r.kill();
        });
        pars.forEach((p) => {
          p.scrollTrigger?.kill();
          p.kill();
        });
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={root} className={`dlab-root hpm ${preview ? "dlab-demo" : ""}`}>
      {/* top bar — design-lab chrome in preview, production header when live */}
      {preview ? (
        <div className="dlab-demo-top">
          <Link to="/design-lab" className="dlab-logo" aria-label="QueueFlow Design Lab — home">
            <span className="dlab-logo-mark">Q</span>
            <span className="dlab-logo-text is-dark">
              QueueFlow<span>Home preview</span>
            </span>
          </Link>
          <a className="dlab-cta is-ghost" href={LINKS.demo} target="_blank" rel="noreferrer">
            Try the live demo ↗
          </a>
        </div>
      ) : (
        <header className="hpm-nav">
          <a href="#top" className="hpm-nav-logo" aria-label="QueueFlow home">
            <span className="hpm-nav-mark">Q</span>
            QueueFlow
          </a>
          <nav className="hpm-nav-links" aria-label="Main navigation">
            <a href="#how">How it works</a>
            <a href="#features">Features</a>
            <a href="#industries">Industries</a>
            <a href="#faq">FAQ</a>
          </nav>
          <div className="hpm-nav-actions">
            <a className="hpm-nav-signin" href={LINKS.signin} target="_blank" rel="noreferrer">
              Sign in
            </a>
            <a
              className="hpm-btn hpm-nav-cta"
              href={LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              Request a Demo →
            </a>
          </div>
        </header>
      )}

      {/* hero with scroll-scrubbed 3D object */}
      <section id="top" ref={heroRef} className="hpm-hero">
        <div className="hpm-stage" aria-hidden="true">
          {use3D ? (
            <Suspense
              fallback={
                <div className="hpm-stage-fallback">
                  <span>Q</span>
                </div>
              }
            >
              <FutureScene progressRef={heroProgress} tier={tier} pointerFine={pointerFine} />
            </Suspense>
          ) : (
            <div className="hpm-stage-fallback">
              <span>Q</span>
            </div>
          )}
        </div>
        <div className="hpm-hero-meta">
          <span>{preview ? "PREVIEW" : "NO APP · NO HARDWARE"}</span>
          <span>MOTION / CULTURE</span>
          <span>QUEUEFLOW™</span>
        </div>
        <p className="hpm-kicker">The virtual queue, rendered in motion</p>
        <h1 className="hpm-title">
          <Split text="QUEUE" className="hpm-line is-outline" />
          <Split text="FLOW" className="hpm-line is-fill" />
        </h1>
        <div className="hpm-hero-foot">
          <p>
            The virtual queue for clinics, shops and offices. Scan a code, hold a living ticket, and
            wait wherever you like — no app, no hardware.
          </p>
          <span className="hpm-hint">scroll to orbit ↓</span>
        </div>
      </section>

      {/* kinetic ticker */}
      <div className="hpm-ticker" aria-hidden="true">
        <div className="hpm-ticker-row">
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k} style={{ display: "inline-flex" }}>
              {TICKER.map((w) => (
                <em key={w}>
                  {w}
                  <i>✳</i>
                </em>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* 01 — how it works */}
      <section id="how" className="hpm-sec">
        <div className="dl-rise">
          <Eyebrow n="01">How it works</Eyebrow>
          <h2 className="hpm-h">
            Three moves,
            <br />
            <span className="a">no waiting room.</span>
          </h2>
        </div>
        <div className="hpm-grid cols-3">
          {STEPS.map((s) => (
            <article key={s.h} className="hpm-card dl-rise">
              <span className="hpm-tag">{s.tag}</span>
              <h3>{s.h}</h3>
              <p>{s.d}</p>
              <div className="hpm-arttile hpm-mask" style={{ marginTop: 22 }}>
                {s.art}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 02 — built for every role: pinned horizontal slider */}
      <section id="features" ref={railRef} className="hpm-rail">
        <div ref={railBar} className="hpm-rail-head" aria-hidden="true">
          <b>02</b>
          <span>BUILT FOR EVERY ROLE</span>
          <span className="hpm-rail-bar">
            <i />
          </span>
          <span>03</span>
        </div>
        <div ref={trackRef} className="hpm-track">
          {ROLES.map((r) => (
            <article key={r.n} className="hpm-slide">
              <div className="hpm-slide-main">
                <span className="hpm-tag">{r.tag}</span>
                <h3>{r.h}</h3>
                <p>{r.d}</p>
                <ul className="hpm-list">
                  {r.rest.map(([t, d]) => (
                    <li key={t}>
                      <div>
                        <b>{t}</b>
                        <em>{d}</em>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="hpm-slide-visual">
                <div className="hpm-arttile hpm-rmask">{r.art}</div>
              </div>
              <span className="hpm-slide-bg" aria-hidden="true">
                {r.n}
              </span>
            </article>
          ))}
        </div>
      </section>

      {/* 03 — the counter in a browser: scroll-scrubbed 3D product scene */}
      <section ref={intelRef} className="hpm-sec">
        <div className="hpm-grid is-wide">
          <div className="dl-rise">
            <Eyebrow n="03">The counter, in a browser</Eyebrow>
            <h2 className="hpm-h">
              Run the floor
              <br />
              <span className="a">from any screen.</span>
            </h2>
            <p className="hpm-lead">
              Staff call tokens and managers watch every queue in the browser — no installs, no
              dedicated terminals. The product rotates with your scroll.
            </p>
            <p className="hpm-note" style={{ textAlign: "left", marginTop: 24 }}>
              Illustrative preview — not live data
            </p>
          </div>
          <div className="hpm-scene dl-rise" aria-hidden="true">
            {use3D ? (
              <Suspense fallback={<div className="hpm-scene-fallback">Q</div>}>
                <IntelScene progressRef={intelProgress} tier={tier} pointerFine={pointerFine} />
              </Suspense>
            ) : (
              <div className="hpm-scene-fallback">Q</div>
            )}
          </div>
        </div>
      </section>

      {/* 04 — every branch: explorable 3D world */}
      <section className="hpm-sec">
        <div className="hpm-grid is-wide">
          <div className="dl-rise">
            <Eyebrow n="04">One account, every branch</Eyebrow>
            <h2 className="hpm-h">
              Every location,
              <br />
              <span className="o">one account.</span>
            </h2>
            <p className="hpm-lead">
              Run every branch from a single account with full data isolation, role-based access and
              per-branch settings. Pick a station to fly the camera there.
            </p>
            <ul className="hpm-list" style={{ maxWidth: 520 }}>
              {STATIONS.map(([t, d], i) => (
                <li key={t}>
                  <span>{String(i).padStart(2, "0")}</span>
                  <div>
                    <b
                      style={{
                        cursor: "pointer",
                        color: i === station ? "var(--hpm-cyan)" : undefined,
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => flyTo(i)}
                        style={{
                          all: "unset",
                          cursor: "pointer",
                          color: "inherit",
                          font: "inherit",
                        }}
                      >
                        {t}
                      </button>
                    </b>
                    <em>{d}</em>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="hpm-scene is-wideframe dl-rise" aria-hidden="true">
            {use3D ? (
              <Suspense fallback={<div className="hpm-scene-fallback">Q</div>}>
                <UniverseScene selectedRef={branchSel} tier={tier} pointerFine={pointerFine} />
              </Suspense>
            ) : (
              <div className="hpm-scene-fallback">Q</div>
            )}
          </div>
        </div>
      </section>

      {/* 05 — appointments & payments */}
      <section className="hpm-sec">
        <div className="dl-rise">
          <Eyebrow n="05">Appointments & payments</Eyebrow>
          <h2 className="hpm-h">
            Book ahead,
            <br />
            <span className="a">pay once.</span>
          </h2>
          <p className="hpm-lead">
            Book several services at the same start time, set a party size and pay a single deposit
            for the whole booking — with built-in payments or your own gateway.
          </p>
        </div>
        <div className="hpm-grid">
          {BOOKING.map(([t, d], k) => (
            <article key={t} className="hpm-card dl-rise">
              <span className="hpm-tag">STEP 0{k + 1}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 06 — notifications & lobby */}
      <section className="hpm-sec">
        <div className="dl-rise">
          <Eyebrow n="06">Notifications & lobby</Eyebrow>
          <h2 className="hpm-h">
            Called back,
            <br />
            <span className="a">on every channel.</span>
          </h2>
        </div>
        <div className="hpm-grid is-wide dl-rise">
          <ul className="hpm-list">
            {CHANNELS.map(([t, d]) => (
              <li key={t}>
                <div>
                  <b>{t}</b>
                  <em>{d}</em>
                </div>
              </li>
            ))}
          </ul>
          <div className="hpm-board" aria-hidden="true">
            <span className="hpm-live">
              <i />
              LOBBY DISPLAY · LIVE
            </span>
            <div className="hpm-board-now" style={{ marginTop: 14 }}>
              <p>Now serving · Counter 2</p>
              <b>A‑039</b>
            </div>
            <div className="hpm-board-row">
              {[
                ["A‑038", "Counter 1"],
                ["B‑116", "Counter 3"],
              ].map(([a, c]) => (
                <div key={a}>
                  <b>{a}</b>
                  <p>{c}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 07 — industries */}
      <section id="industries" className="hpm-sec">
        <div className="dl-rise">
          <Eyebrow n="07">Industries</Eyebrow>
          <h2 className="hpm-h">
            Wherever
            <br />
            <span className="o">people wait.</span>
          </h2>
        </div>
        <ul className="hpm-ind dl-rise">
          {INDUSTRIES.map(([t, d], k) => (
            <li key={t}>
              <span>{String(k + 1).padStart(2, "0")}</span>
              <b>{t}</b>
              <em>{d}</em>
            </li>
          ))}
        </ul>
      </section>

      {/* 08 — FAQ */}
      <section id="faq" className="hpm-sec">
        <div className="dl-rise">
          <Eyebrow n="08">FAQ</Eyebrow>
          <h2 className="hpm-h">Questions, answered.</h2>
        </div>
        <div className="hpm-faq dl-rise">
          {FAQS.map(([q, a], k) => (
            <details key={q} open={k === 0}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="hpm-cta">
        <div className="dl-rise">
          <h2>
            See your queue <span className="a">disappear.</span>
          </h2>
          <p>
            Request a walkthrough with the Techlogica team, or start a 15-day free trial — no credit
            card needed.
          </p>
          <div className="hpm-ctas">
            <a className="hpm-btn" href={LINKS.whatsapp} target="_blank" rel="noopener noreferrer">
              Request a Demo →
            </a>
            <a className="hpm-btn is-ghost" href={LINKS.signin} target="_blank" rel="noreferrer">
              Start free trial
            </a>
          </div>
        </div>
      </section>

      {/* outro marquee */}
      <div className="hpm-outro">
        <div className="hpm-outro-marq" aria-hidden="true">
          <span>WAIT ANYWHERE · WAIT ANYWHERE · WAIT ANYWHERE · WAIT ANYWHERE ·&nbsp;</span>
          <span>WAIT ANYWHERE · WAIT ANYWHERE · WAIT ANYWHERE · WAIT ANYWHERE ·&nbsp;</span>
        </div>
      </div>

      {/* footer */}
      <footer className="hpm-footer">
        <div className="hpm-footer-in">
          <p>© {new Date().getFullYear()} Techlogica — a product by Techlogica.</p>
          <nav>
            <a href={LINKS.product} target="_blank" rel="noreferrer">
              Product ↗
            </a>
            <a href={LINKS.signin} target="_blank" rel="noreferrer">
              Sign in ↗
            </a>
            <a href={LINKS.whatsapp} target="_blank" rel="noopener noreferrer">
              WhatsApp ↗
            </a>
          </nav>
        </div>
      </footer>

      {/* preview marker — only on the design-lab preview route */}
      {preview && (
        <div className="hpm-banner">
          <i />
          Preview · production homepage untouched
        </div>
      )}
    </div>
  );
}
