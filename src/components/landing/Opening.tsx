/**
 * ARCHIVED section — only used by unused Landing.tsx; not on production "/".
 * Production hero lives in `src/components/site/HeroCinematic`.
 */
import {
  lazy,
  Suspense,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import {
  ArrowDown,
  ArrowRight,
  Bell,
  CalendarCheck,
  Check,
  Menu,
  Play,
  QrCode,
  Ticket,
  Users,
  Volume2,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { Button } from "@/components/ui/button";
import { useMotionTier } from "@/hooks/use-motion-tier";

/* The 3D hero scene pulls in three.js / R3F — lazy + client-only so it stays out of
   the initial bundle and never runs during SSR. */
const HeroCanvas = lazy(() => import("@/components/three/HeroCanvas"));

const contact = "https://wa.me/918089007774";
const links = [
  ["Product", "#product"],
  ["How it works", "#how"],
  ["Features", "#features"],
  ["Industries", "#industries"],
  ["FAQ", "#faq"],
] as const;

/* Split a string into per-character spans for the masked GSAP reveal. */
function SplitChars({ text, className }: { text: string; className?: string }) {
  return (
    <span className={className}>
      {text.split("").map((ch, i) => (
        <span key={i} className="hero-char" aria-hidden="true">
          {ch === " " ? " " : ch}
        </span>
      ))}
    </span>
  );
}

/* Subtle magnetic pull toward the cursor for a premium CTA. */
function Magnetic({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    )
      return;
    const strength = 0.3;
    const move = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) * strength;
      const y = (e.clientY - (r.top + r.height / 2)) * strength;
      el.style.transform = `translate(${x}px, ${y}px)`;
    };
    const reset = () => {
      el.style.transform = "translate(0,0)";
    };
    el.addEventListener("mousemove", move);
    el.addEventListener("mouseleave", reset);
    return () => {
      el.removeEventListener("mousemove", move);
      el.removeEventListener("mouseleave", reset);
    };
  }, []);
  return (
    <span ref={ref} className={`magnetic ${className ?? ""}`}>
      {children}
    </span>
  );
}

/* Static CSS phone — rendered during SSR, as the 3D Suspense fallback, and whenever
   the 3D tier is off (reduced-motion). Keeps meaningful hero content with zero WebGL. */
function CssPhone() {
  return (
    <div className="hero-phone" style={{ ["--z" as string]: 0 }}>
      <span className="hero-phone-notch" />
      <div className="hero-screen">
        <div className="hero-screen-top">
          <span>9:41</span>
          <span className="hero-screen-dot" />
        </div>
        <p className="hero-screen-label">Consultation · City Clinic</p>
        <div className="hero-token">
          <p>YOUR TOKEN</p>
          <strong>A-042</strong>
          <div className="hero-token-stats">
            <div>
              <span>People ahead</span>
              <b>3</b>
            </div>
            <div>
              <span>Est. wait</span>
              <b>~9 min</b>
            </div>
          </div>
        </div>
        <div className="hero-serving">
          <span>Now serving</span>
          <b>A-039</b>
        </div>
        <div className="hero-progress">
          <span style={{ width: "75%" }} />
        </div>
        <p className="hero-screen-hint">Almost there — head to Counter 2.</p>
      </div>
    </div>
  );
}

export function Opening() {
  const root = useRef<HTMLElement>(null);
  const { mounted, tier, pointerFine } = useMotionTier();
  const use3D = mounted && tier !== "off";
  const deck = useRef<HTMLDivElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 40);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    const ids = links.map(([, href]) => href.slice(1));
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  /* Cinematic entrance + masked headline reveal. */
  useEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from(".hero-char", { yPercent: 115, duration: 0.9, stagger: 0.022, ease: "power4.out" })
          .from(".opening-copy", { y: 18, opacity: 0, duration: 0.6, stagger: 0.1 }, 0.35)
          .from(".hero-phone", { scale: 0.9, rotateY: -18, opacity: 0, duration: 1.1 }, 0.25)
          .from(
            ".hero-float-in",
            { opacity: 0, scale: 0.85, y: 16, duration: 0.7, stagger: 0.12 },
            0.6,
          );
      }, root);
      return () => ctx.revert();
    });
    return () => media.revert();
  }, []);

  /* Desktop pointer parallax: drives CSS vars on the 3D deck. */
  useEffect(() => {
    const el = deck.current;
    const section = root.current;
    if (!el || !section) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    )
      return;
    let frame = 0;
    const onMove = (e: MouseEvent) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const r = section.getBoundingClientRect();
        const mx = ((e.clientX - r.left) / r.width - 0.5) * 2;
        const my = ((e.clientY - r.top) / r.height - 0.5) * 2;
        el.style.setProperty("--mx", mx.toFixed(3));
        el.style.setProperty("--my", my.toFixed(3));
      });
    };
    const reset = () => {
      el.style.setProperty("--mx", "0");
      el.style.setProperty("--my", "0");
    };
    section.addEventListener("mousemove", onMove);
    section.addEventListener("mouseleave", reset);
    return () => {
      section.removeEventListener("mousemove", onMove);
      section.removeEventListener("mouseleave", reset);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
      if (e.key === "Tab") {
        const focusables = root.current?.querySelectorAll<HTMLElement>(
          '#opening-menu a, button[aria-controls="opening-menu"]',
        );
        if (!focusables?.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        }
        if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <section id="top" ref={root} className="opening">
      <header className={`opening-nav ${scrolled ? "opening-nav-solid" : ""}`}>
        <div className="opening-nav-inner">
          <a href="#top" className="opening-wordmark" aria-label="QueueFlow home">
            QueueFlow<span className="opening-maker">BY TECHLOGICA</span>
          </a>
          <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
            {links.map(([label, href]) => {
              const id = href.slice(1);
              return (
                <a
                  key={href}
                  href={href}
                  aria-current={active === id ? "page" : undefined}
                  className={`opening-nav-link${active === id ? " is-active" : ""}`}
                >
                  {label}
                </a>
              );
            })}
          </nav>
          <div className="hidden items-center gap-5 lg:flex">
            <a href="https://q-flow.app/auth" className="opening-nav-link">
              Sign in
            </a>
            <Button asChild className="opening-nav-cta">
              <a href={contact} target="_blank" rel="noopener noreferrer">
                Request a Demo <ArrowRight />
              </a>
            </Button>
          </div>
          <Button
            ref={menuButton}
            variant="ghost"
            size="icon"
            aria-label={open ? "Close menu" : "Menu"}
            aria-expanded={open}
            aria-controls="opening-menu"
            onClick={() => setOpen(!open)}
            className="opening-menu-toggle lg:hidden"
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
        <AnimatePresence>
          {open && (
            <motion.nav
              id="opening-menu"
              aria-label="Mobile navigation"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="opening-menu"
            >
              {links.map(([label, href]) => (
                <a key={href} href={href} onClick={() => setOpen(false)}>
                  {label}
                  <ArrowRight size={18} />
                </a>
              ))}
              <a href="https://q-flow.app/auth">
                Sign in <ArrowRight size={18} />
              </a>
              <a href={contact} target="_blank" rel="noopener noreferrer">
                Request a Demo <ArrowRight size={18} />
              </a>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <div className="opening-aura" aria-hidden="true" />

      <div className="opening-content">
        <div className="opening-copy-col">
          <p className="opening-copy opening-kicker">
            <span /> THE VIRTUAL QUEUE, REIMAGINED
          </p>
          <h1 className="hero-title">
            <span className="hero-line">
              <SplitChars text="Waiting," />
            </span>
            <span className="hero-line">
              <SplitChars text="Reimagined." className="opening-accent" />
            </span>
            <span className="sr-only">Waiting, Reimagined.</span>
          </h1>
          <p className="opening-copy opening-description">
            Smarter queues. Seamless appointments.
            <br className="hidden sm:block" /> Better customer experiences.
          </p>
          <div className="opening-copy opening-actions">
            <Magnetic>
              <Button asChild className="opening-primary">
                <a href="#product">
                  Explore QueueFlow <ArrowDown />
                </a>
              </Button>
            </Magnetic>
            <Button asChild variant="outline" className="opening-secondary">
              <a href={contact} target="_blank" rel="noopener noreferrer">
                Request a Demo <ArrowRight />
              </a>
            </Button>
          </div>
          <a className="opening-copy opening-live" href="https://q-flow.app/auth?demo=1">
            <Play size={13} /> Try the live demo <ArrowRight size={14} />
          </a>
        </div>

        <div className="hero-scene" aria-hidden="true">
          <div className="hero-deck" ref={deck}>
            {/* Phone — real 3D scene on capable clients; CSS phone for SSR / reduced-motion. */}
            {use3D ? (
              <div className="hero-canvas">
                <Suspense fallback={<CssPhone />}>
                  <HeroCanvas tier={tier} pointerFine={pointerFine} />
                </Suspense>
              </div>
            ) : (
              <CssPhone />
            )}

            {/* Floating product elements */}
            <div className="hero-float" style={floatVars(-206, 30, 150)}>
              <div className="hero-float-in hero-qr">
                <QrCode size={30} />
                <p>Scan to join</p>
              </div>
            </div>
            <div className="hero-float" style={floatVars(206, -150, 170)}>
              <div className="hero-float-in hero-notify">
                <span className="hero-float-ic hero-ic-cyan">
                  <Bell size={16} />
                </span>
                <div>
                  <b>It's your turn!</b>
                  <p>A-042 · Counter 2</p>
                </div>
              </div>
            </div>
            <div className="hero-float" style={floatVars(-212, -132, 120)}>
              <div className="hero-float-in hero-position">
                <span className="hero-float-ic">
                  <Users size={15} />
                </span>
                <div>
                  <b>You're 3rd in line</b>
                  <p>Moving fast</p>
                </div>
              </div>
            </div>
            <div className="hero-float" style={floatVars(196, 150, 120)}>
              <div className="hero-float-in hero-ticket">
                <p className="hero-ticket-k">
                  <Ticket size={12} /> DIGITAL TICKET
                </p>
                <strong>B-117</strong>
                <p className="hero-ticket-s">Lab tests · Branch 2</p>
              </div>
            </div>
            <div className="hero-float" style={floatVars(-198, 160, 150)}>
              <div className="hero-float-in hero-appt">
                <span className="hero-float-ic hero-ic-ok">
                  <CalendarCheck size={15} />
                </span>
                <div>
                  <b>Appointment confirmed</b>
                  <p>Today · 10:30</p>
                </div>
              </div>
            </div>
            <div className="hero-float" style={floatVars(214, 18, 190)}>
              <div className="hero-float-in hero-counter">
                <span className="hero-float-ic hero-ic-cyan">
                  <Volume2 size={15} />
                </span>
                <div>
                  <b>Counter 2 calling</b>
                  <p>A-042</p>
                </div>
                <span className="hero-ping" />
              </div>
            </div>
            <div className="hero-check" style={floatVars(0, -246, 90)}>
              <Check size={14} /> No app needed
            </div>
          </div>
        </div>
      </div>

      <div className="opening-bottom">
        <p>NO APP. NO HARDWARE. JUST FLOW.</p>
        <a href="#product">
          Meet QueueFlow <ArrowDown size={15} />
        </a>
        <span>01 / THE CUSTOMER EXPERIENCE</span>
      </div>
    </section>
  );
}

/* depth helper: x/y parallax strength (px) and z-depth (px) as CSS custom props */
function floatVars(dx: number, dy: number, z: number): CSSProperties {
  return {
    ["--dx" as string]: dx,
    ["--dy" as string]: dy,
    ["--z" as string]: z,
  };
}
