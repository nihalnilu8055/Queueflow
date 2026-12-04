import { useEffect, useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DemoFrame } from "./DemoFrame";

/* Split a word into animated characters. */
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

/* ---- original per-act SVG artwork (inherits currentColor + accent) ---- */
function ArtScan() {
  return (
    <svg viewBox="0 0 120 120" className="d2-art" aria-hidden="true">
      <rect
        x="6"
        y="6"
        width="30"
        height="30"
        rx="4"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
      />
      <rect
        x="84"
        y="6"
        width="30"
        height="30"
        rx="4"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
      />
      <rect
        x="6"
        y="84"
        width="30"
        height="30"
        rx="4"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
      />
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
    <svg viewBox="0 0 160 110" className="d2-art" aria-hidden="true">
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
        A‑042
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
function ArtCalendar() {
  return (
    <svg viewBox="0 0 120 120" className="d2-art" aria-hidden="true">
      <rect
        x="10"
        y="18"
        width="100"
        height="90"
        rx="10"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
      />
      <line x1="10" y1="40" x2="110" y2="40" stroke="currentColor" strokeWidth="4" />
      <line
        x1="34"
        y1="10"
        x2="34"
        y2="26"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <line
        x1="86"
        y1="10"
        x2="86"
        y2="26"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2, 3].map((c) => (
          <rect
            key={`${r}-${c}`}
            x={22 + c * 22}
            y={50 + r * 14}
            width="12"
            height="8"
            rx="2"
            fill="currentColor"
            opacity="0.28"
          />
        )),
      )}
      <rect x="66" y="64" width="12" height="8" rx="2" fill="var(--d2-accent)" opacity="1" />
      <rect
        x="62"
        y="60"
        width="20"
        height="16"
        rx="4"
        fill="none"
        stroke="var(--d2-accent)"
        strokeWidth="3"
      />
    </svg>
  );
}
function ArtBoard() {
  return (
    <svg viewBox="0 0 160 110" className="d2-art" aria-hidden="true">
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
        A‑039
      </text>
      <rect x="104" y="24" width="40" height="18" rx="4" fill="currentColor" opacity="0.18" />
      <rect x="104" y="48" width="40" height="18" rx="4" fill="currentColor" opacity="0.1" />
      <line x1="30" y1="94" x2="130" y2="94" stroke="currentColor" strokeWidth="4" />
      <rect x="74" y="86" width="12" height="16" rx="2" fill="currentColor" />
    </svg>
  );
}
/* Precomputed, rounded node positions (5 points on a ring) — kept as literals so
   server and client render identical strings (no runtime Math → no SSR mismatch). */
const BRANCH_NODES = [
  { x: 102, y: 60 },
  { x: 72.98, y: 99.94 },
  { x: 26.02, y: 84.69 },
  { x: 26.02, y: 35.31 },
  { x: 72.98, y: 20.06 },
] as const;
function ArtBranches() {
  return (
    <svg viewBox="0 0 120 120" className="d2-art" aria-hidden="true">
      <circle cx="60" cy="60" r="14" fill="none" stroke="var(--d2-accent)" strokeWidth="4" />
      <circle cx="60" cy="60" r="5" fill="var(--d2-accent)" />
      {BRANCH_NODES.map((p, i) => (
        <g key={i}>
          <line
            x1="60"
            y1="60"
            x2={p.x}
            y2={p.y}
            stroke="currentColor"
            strokeWidth="3"
            opacity="0.5"
          />
          <rect
            x={p.x - 8}
            y={p.y - 8}
            width="16"
            height="16"
            rx="4"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
          />
        </g>
      ))}
    </svg>
  );
}

interface Act {
  n: string;
  h: string;
  s: string;
  tag: string;
  art: ReactNode;
}
const ACTS: Act[] = [
  {
    n: "01",
    h: "Scan",
    s: "A QR on the counter, or embedded on any site. The customer joins from their own browser.",
    tag: "QR JOINING",
    art: <ArtScan />,
  },
  {
    n: "02",
    h: "Hold a token",
    s: "The paper ticket becomes a live digital token — position and wait, always current.",
    tag: "DIGITAL TICKETS",
    art: <ArtTicket />,
  },
  {
    n: "03",
    h: "Book ahead",
    s: "Reserve a slot, pick services, reschedule, pay one deposit. The queue bends around the day.",
    tag: "APPOINTMENTS",
    art: <ArtCalendar />,
  },
  {
    n: "04",
    h: "Run the floor",
    s: "Staff call the next token in the browser; the lobby board announces it on any screen.",
    tag: "COUNTERS · LOBBY",
    art: <ArtBoard />,
  },
  {
    n: "05",
    h: "Every branch",
    s: "One account spans every location, with isolation, roles and per-branch settings.",
    tag: "BRANCH MANAGEMENT",
    art: <ArtBranches />,
  },
];

const TICKER = ["SCAN", "JOIN", "TRACK", "BOOK", "CALL", "ARRIVE"];

export function Demo2Motion() {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    // Horizontal act — wider screens, motion allowed.
    mm.add(
      { horizontal: "(min-width: 768px) and (prefers-reduced-motion: no-preference)" },
      (ctx) => {
        if (!ctx.conditions?.["horizontal"] || !track.current) return;
        const t = track.current;
        const scrollLen = t.scrollWidth - window.innerWidth;

        const horiz = gsap.to(t, {
          x: -scrollLen,
          ease: "none",
          scrollTrigger: {
            trigger: t.parentElement,
            start: "top top",
            end: () => `+=${scrollLen}`,
            scrub: 0.6,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (navRef.current) navRef.current.style.setProperty("--p", String(self.progress));
              setActive(Math.round(self.progress * (ACTS.length - 1)));
            },
          },
        });

        // Animated image masks: reveal each slide visual as it reaches centre.
        const masks = t.querySelectorAll<HTMLElement>(".d2-mask");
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
                start: "left 78%",
                end: "left 42%",
                scrub: true,
              },
            },
          ),
        );
        // Parallax the oversized ghost number the other way.
        const ghosts = t.querySelectorAll<HTMLElement>(".d2-slide-bg");
        const pars = [...ghosts].map((gEl) =>
          gsap.fromTo(
            gEl,
            { xPercent: 12 },
            {
              xPercent: -12,
              ease: "none",
              scrollTrigger: {
                trigger: gEl,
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
      },
    );

    // reveal headings
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const els = root.current?.querySelectorAll<HTMLElement>(".dl-rise") ?? [];
      const triggers = [...els].map((el) =>
        ScrollTrigger.create({
          trigger: el,
          start: "top 86%",
          onEnter: () => el.classList.add("in"),
        }),
      );
      return () => triggers.forEach((t) => t.kill());
    });

    return () => mm.revert();
  }, []);

  return (
    <DemoFrame current={2} className="d2">
      <section className="d2-hero">
        <div className="d2-hero-meta">
          <span>ISSUE 02</span>
          <span>MOTION / CULTURE</span>
          <span>QUEUEFLOW™</span>
        </div>
        <p className="d2-kicker">An editorial cut of the virtual queue</p>
        <h1 className="d2-title">
          <Split text="QUEUE" className="d2-line is-outline" />
          <Split text="FLOW" className="d2-line is-fill" />
        </h1>
        <div className="d2-hero-foot">
          <p>
            Scan a code, hold a living ticket, and wait wherever you like — the QueueFlow story,
            told as motion and type.
          </p>
          <span className="d2-hint">scroll to read →</span>
        </div>
      </section>

      {/* kinetic ticker band */}
      <div className="d2-ticker" aria-hidden="true">
        <div className="d2-ticker-row">
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k}>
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

      <div className="d2-h">
        {/* creative scroll-progress nav */}
        <div ref={navRef} className="d2-nav" aria-hidden="true">
          <span className="d2-nav-idx">{ACTS[active]!.n}</span>
          <span className="d2-nav-label">{ACTS[active]!.tag}</span>
          <span className="d2-nav-bar">
            <i />
          </span>
          <span className="d2-nav-total">05</span>
        </div>

        <div ref={track} className="d2-track">
          {ACTS.map((a) => (
            <article key={a.n} className="d2-slide">
              <div className="d2-slide-main">
                <span className="d2-slide-tag">{a.tag}</span>
                <h2>{a.h}</h2>
                <p>{a.s}</p>
                <span className="d2-slide-n">{a.n} / 05</span>
              </div>
              <div className="d2-slide-visual">
                <div className="d2-mask">{a.art}</div>
              </div>
              <span className="d2-slide-bg" aria-hidden="true">
                {a.n}
              </span>
            </article>
          ))}
        </div>
      </div>

      <div ref={root} className="d2-outro">
        <div className="d2-outro-marq" aria-hidden="true">
          <span>WAIT ANYWHERE · WAIT ANYWHERE · WAIT ANYWHERE · WAIT ANYWHERE ·&nbsp;</span>
          <span>WAIT ANYWHERE · WAIT ANYWHERE · WAIT ANYWHERE · WAIT ANYWHERE ·&nbsp;</span>
        </div>
        <p className="dl-rise">Same product. Told as motion.</p>
        <a className="dlab-cta dl-rise" href="https://q-flow.app/" target="_blank" rel="noreferrer">
          See QueueFlow ↗
        </a>
      </div>
    </DemoFrame>
  );
}
