/**
 * ARCHIVED — not imported by any route or production component.
 *
 * Previous marketing homepage composition (Opening + Journey + Transformation).
 * Production "/" renders `src/components/site/SiteHome`. Kept for reference only;
 * do not re-wire into "/" without an explicit product decision.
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
import { Opening } from "./Opening";
import { Journey } from "./Journey";
import { Transformation } from "./Transformation";
import { useMotionTier } from "@/hooks/use-motion-tier";
import { useTilt } from "@/hooks/use-tilt";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  Building2,
  CalendarClock,
  Check,
  CreditCard,
  Play,
  Globe2,
  Landmark,
  LayoutDashboard,
  MessageCircle,
  Monitor,
  Pill,
  QrCode,
  Scissors,
  ShoppingBag,
  Smartphone,
  Stethoscope,
  Ticket,
  Users,
  Volume2,
  Plane,
  Network,
} from "lucide-react";

/* 3D layers — lazy + client-only so three.js stays out of the initial bundle. */
const DashboardCanvas = lazy(() => import("@/components/three/DashboardCanvas"));
const BranchCanvas = lazy(() => import("@/components/three/BranchCanvas"));

function useReveal() {
  useEffect(() => {
    let frame = 0;
    // Re-query the live DOM each pass rather than caching the node list: some
    // sections (e.g. the dashboard) re-render on scroll and replace their
    // `.reveal` nodes, so a cached reference would be stale and never become
    // visible. Reveal anything in or above the viewport — this also covers
    // elements a deep link scrolls past instantly (which an IntersectionObserver
    // never sees cross).
    const check = () => {
      frame = 0;
      const line = window.innerHeight * 0.88;
      const els = document.querySelectorAll<HTMLElement>(".reveal:not(.in)");
      els.forEach((el) => {
        if (el.getBoundingClientRect().top < line) el.classList.add("in");
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    requestAnimationFrame(check);
    // Late re-checks catch deep-link hash scrolling / scroll restoration that
    // lands after mount without reliably firing a scroll event.
    const timers = [120, 400, 800].map((t) => window.setTimeout(check, t));
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      timers.forEach(clearTimeout);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
}

/* Small 3D-tilt card: rotates toward the cursor with a soft glare, flat on
   touch / reduced-motion. Used for the per-role feature cards. */
function TiltCard({
  className,
  style,
  children,
}: {
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const ref = useTilt<HTMLDivElement>(7);
  return (
    <div ref={ref} className={`tilt ${className ?? ""}`} style={style}>
      <span className="tilt-glare" aria-hidden="true" />
      {children}
    </div>
  );
}

function Logo({ light }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <span className="grad-anim relative grid size-9 place-items-center rounded-xl bg-linear-to-br from-primary to-cyan shadow-glow">
        <span className="font-display text-lg font-bold text-primary-foreground">Q</span>
      </span>
      <span
        className={`font-display text-lg font-semibold tracking-tight ${light ? "text-navy-foreground" : "text-foreground"}`}
      >
        QueueFlow
      </span>
    </span>
  );
}

/* ---------------- Feature showcase ---------------- */
const featureRoles = {
  Customers: {
    lead: {
      t: "Scan & join, no app",
      i: QrCode,
      d: "Scan a branch QR code and join from the phone browser — nothing to install, and the same link embeds on any website.",
    },
    rest: [
      ["Live token tracking", Smartphone, "Position updates in real time"],
      ["Appointments & deposits", CalendarClock, "Book ahead and pay a single deposit"],
      ["Cancel & reschedule", CalendarClock, "Change plans whenever they shift"],
      ["Receipts where enabled", Ticket, "Issued where the branch turns them on"],
      ["28 languages, incl. RTL Arabic", Globe2, "Including full right-to-left Arabic"],
    ] as const,
  },
  "Staff & lobby": {
    lead: {
      t: "One-tap call next",
      i: Users,
      d: "Staff call the next token with a single tap at the counter — no special hardware, just a browser on any screen.",
    },
    rest: [
      ["Audio token calling", Volume2, "Tokens announced aloud in the lobby"],
      ["Live lobby token board", Monitor, "Runs on any screen with a browser"],
      ["Thank-you & review prompt", Check, "Shown to the customer after serving"],
    ] as const,
  },
  "Back office": {
    lead: {
      t: "Every branch, one account",
      i: Building2,
      d: "Run every location from one account with full data isolation, role-based access and per-branch settings.",
    },
    rest: [
      ["Role-based access", Users, "Scoped permissions for staff and managers"],
      ["Per-branch settings", LayoutDashboard, "Services, counters and rules per location"],
      ["Built-in or your own gateway", CreditCard, "Use ours, or connect your provider"],
      ["WhatsApp, SMS & email templates", MessageCircle, "Editable, on your own channels"],
    ] as const,
  },
} as const;

function Features() {
  const roles = Object.keys(featureRoles) as (keyof typeof featureRoles)[];
  return (
    <section id="features" className="bg-background py-28 md:py-36">
      <div className="mx-auto max-w-[1440px] px-[5%]">
        <p className="reveal font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
          03 — BUILT FOR EVERY ROLE
        </p>
        <div className="reveal mt-4 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="max-w-xl font-display text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
            One platform,
            <br />
            every role.
          </h2>
          <p className="max-w-sm text-lg text-muted-foreground">
            Customers, counter staff and the back office each get exactly the tools they need — in
            the same browser.
          </p>
        </div>

        <Tabs defaultValue="Customers" className="mt-14">
          <TabsList className="h-auto flex-wrap justify-start gap-1 rounded-full border border-border bg-card p-1.5">
            {roles.map((r) => (
              <TabsTrigger
                key={r}
                value={r}
                className="rounded-full px-5 py-2.5 text-sm font-medium text-muted-foreground data-[state=active]:bg-navy data-[state=active]:text-navy-foreground data-[state=active]:shadow-none"
              >
                {r}
              </TabsTrigger>
            ))}
          </TabsList>

          {roles.map((r) => {
            const { lead, rest } = featureRoles[r];
            const Lead = lead.i;
            return (
              <TabsContent key={r} value={r} className="mt-8 focus-visible:ring-0">
                <div className="grid gap-3 lg:grid-cols-3">
                  <article
                    className="feat-rise relative flex flex-col justify-between overflow-hidden rounded-2xl bg-navy p-8 text-navy-foreground lg:col-span-1 lg:p-9"
                    style={{ animationDelay: "0ms" }}
                  >
                    <div className="bg-grid absolute inset-0 opacity-50" />
                    <div className="pointer-events-none absolute -right-12 -top-12 size-44 rounded-full bg-cyan/15 blur-2xl" />
                    <span className="relative grid size-14 place-items-center rounded-xl bg-cyan/15 text-cyan ring-1 ring-inset ring-cyan/30">
                      <Lead className="size-7" />
                    </span>
                    <div className="relative mt-10">
                      <h3 className="font-display text-2xl font-semibold leading-tight">
                        {lead.t}
                      </h3>
                      <p className="mt-3 text-navy-foreground/65">{lead.d}</p>
                    </div>
                  </article>
                  <div className="grid gap-3 sm:grid-cols-2 lg:col-span-2 lg:content-start">
                    {rest.map(([t, I, d], k) => (
                      <TiltCard
                        key={t}
                        className="feat-rise group flex items-start gap-4 rounded-2xl border border-border bg-card p-5 hover:border-primary/50 hover:shadow-[0_18px_40px_-24px_rgba(7,27,50,0.5)]"
                        style={{ animationDelay: `${80 + k * 60}ms` }}
                      >
                        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-secondary text-primary transition-colors group-hover:bg-navy group-hover:text-cyan">
                          <I className="size-5" />
                        </span>
                        <div>
                          <p className="font-medium leading-tight">{t}</p>
                          <p className="mt-1 text-sm text-muted-foreground">{d}</p>
                        </div>
                      </TiltCard>
                    ))}
                  </div>
                </div>
              </TabsContent>
            );
          })}
        </Tabs>
      </div>
    </section>
  );
}

/* ---------------- Dashboard presentation ---------------- */
function Dashboard() {
  const ref = useRef<HTMLDivElement>(null);
  const [t, setT] = useState(18);
  /* Scroll-intensity for the abstract 3D data-viz backdrop (read each frame, no re-render). */
  const kRef = useRef(0);
  const { mounted, tier } = useMotionTier();
  const use3D = mounted && tier !== "off";
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setT(0);
      return;
    }
    let frame = 0;
    const on = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!ref.current) return;
        const r = ref.current.getBoundingClientRect();
        const k = Math.max(0, Math.min(1, 1 - r.top / window.innerHeight));
        kRef.current = k;
        setT(18 - k * 18);
      });
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => {
      window.removeEventListener("scroll", on);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <section className="relative overflow-hidden bg-navy py-28 text-navy-foreground md:py-36">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.12]" />
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[560px] w-[900px] max-w-[95%] -translate-x-1/2 -translate-y-1/4 rounded-full bg-primary/20 blur-[130px]" />
      {use3D && (
        <div className="dash-bg" aria-hidden="true">
          <Suspense fallback={null}>
            <DashboardCanvas kRef={kRef} tier={tier} />
          </Suspense>
        </div>
      )}
      <div className="relative mx-auto max-w-[1440px] px-[5%]">
        <p className="reveal font-mono text-[11px] uppercase tracking-[0.18em] text-cyan">
          04 — THE COUNTER, IN A BROWSER
        </p>
        <div className="reveal mt-4 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="max-w-xl font-display text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
            Run the floor
            <br />
            from any screen.
          </h2>
          <p className="max-w-sm text-lg text-navy-foreground/60">
            Staff call tokens and managers watch every queue in the browser — no installs, no
            dedicated terminals.
          </p>
        </div>
      </div>
      <div ref={ref} className="relative mx-auto mt-16 max-w-6xl px-[5%] [perspective:1600px]">
        <figure className="reveal" aria-hidden="true">
          <div
            className="rounded-2xl border border-navy-foreground/15 bg-navy-2/70 p-2.5 shadow-[0_60px_120px_-50px_rgba(0,0,0,0.75)] ring-1 ring-inset ring-cyan/10 transition-transform duration-200 will-change-transform"
            style={{ transform: `rotateX(${t}deg)`, transformOrigin: "center top" }}
          >
            <div className="flex items-center gap-2 px-3 pb-2.5 pt-1">
              <span className="size-2.5 rounded-full bg-navy-foreground/20" />
              <span className="size-2.5 rounded-full bg-navy-foreground/20" />
              <span className="size-2.5 rounded-full bg-navy-foreground/20" />
              <span className="ml-4 rounded-md bg-navy-foreground/10 px-3 py-1 font-mono text-[11px] text-navy-foreground/50">
                q-flow.app/app
              </span>
            </div>
            <div className="grid gap-3 rounded-xl bg-background p-4 text-foreground md:grid-cols-[180px_1fr] md:p-5">
              <aside className="hidden space-y-1 md:block">
                {["Queues", "Counters", "Appointments", "Branches", "Reports"].map((l, k) => (
                  <div
                    key={l}
                    className={`rounded-lg px-3 py-2 text-sm ${k === 0 ? "bg-secondary font-medium text-primary" : "text-muted-foreground"}`}
                  >
                    {l}
                  </div>
                ))}
              </aside>
              <div className="space-y-3">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {[
                    ["Waiting", "—"],
                    ["Served today", "—"],
                    ["Avg. wait", "—"],
                  ].map(([l, v]) => (
                    <div key={l} className="rounded-lg border border-border p-4">
                      <p className="text-xs text-muted-foreground">{l}</p>
                      <p className="mt-1 font-display text-2xl font-semibold text-muted-foreground">
                        {v}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="grid gap-3 md:grid-cols-[1.2fr_1fr]">
                  <div className="rounded-lg border border-border p-4">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium">Live queue · Consultation</p>
                      <span className="flex items-center gap-1.5 text-[11px] font-medium text-primary">
                        <span className="relative flex size-1.5">
                          <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary/70" />
                          <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
                        </span>
                        Live
                      </span>
                    </div>
                    {["A‑039", "A‑040", "A‑041", "A‑042"].map((tk, k) => (
                      <div
                        key={tk}
                        className="mt-3 flex items-center justify-between rounded-lg bg-muted px-3 py-2.5 text-sm"
                      >
                        <span className="font-mono">{tk}</span>
                        <span className="text-xs text-muted-foreground">
                          {k === 0 ? "Serving · Counter 2" : "Waiting"}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-col justify-between rounded-lg bg-navy p-5 text-navy-foreground">
                    <p className="text-sm text-navy-foreground/70">Counter 2</p>
                    <p className="font-display text-5xl font-bold">A‑039</p>
                    <span className="mt-4 rounded-full bg-primary py-3 text-center text-sm font-semibold text-primary-foreground shadow-[0_14px_34px_-10px_rgba(7,157,219,0.65)]">
                      Call next
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </figure>
        <p className="reveal mt-5 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-navy-foreground/40">
          Illustrative preview — not live data
        </p>
      </div>
    </section>
  );
}

/* ---------------- Multi-branch ---------------- */
const branchNodes = [
  { x: 50, y: 13 },
  { x: 84, y: 39 },
  { x: 71, y: 79 },
  { x: 29, y: 79 },
  { x: 16, y: 39 },
];
function Branches() {
  const { mounted, tier, pointerFine } = useMotionTier();
  const use3D = mounted && tier !== "off";
  return (
    <section className="overflow-hidden bg-background py-28 md:py-36">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-[5%] md:grid-cols-2 md:gap-16">
        <div className="reveal">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
            05 — ONE ACCOUNT, EVERY BRANCH
          </p>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.05] tracking-tight md:text-5xl">
            Every location,
            <br />
            one account.
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Run every branch from a single account with full data isolation, role-based access and
            per-branch settings — built for franchises and chains.
          </p>
          <ul className="mt-8 space-y-3">
            {[
              "Full data isolation per branch",
              "Role-based access for staff and managers",
              "Per-branch services, counters and settings",
            ].map((t) => (
              <li key={t} className="flex items-center gap-3 text-foreground">
                <Check className="size-5 shrink-0 text-primary" />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="reveal relative mx-auto aspect-square w-full max-w-[420px]">
          {use3D ? (
            <div className="branch-canvas" aria-hidden="true">
              <Suspense fallback={null}>
                <BranchCanvas tier={tier} pointerFine={pointerFine} />
              </Suspense>
            </div>
          ) : (
            <>
              <svg viewBox="0 0 100 100" className="absolute inset-0 size-full" aria-hidden="true">
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  stroke="var(--border)"
                  strokeWidth="0.4"
                />
                <circle
                  className="br-orbit"
                  cx="50"
                  cy="50"
                  r="30"
                  fill="none"
                  stroke="var(--primary)"
                  strokeWidth="0.4"
                  strokeDasharray="1.5 2"
                  opacity="0.45"
                />
                {branchNodes.map((n, k) => (
                  <line
                    key={k}
                    x1="50"
                    y1="50"
                    x2={n.x}
                    y2={n.y}
                    stroke="var(--border)"
                    strokeWidth="0.5"
                  />
                ))}
                {branchNodes.map((n, k) => (
                  <line
                    key={`flow-${k}`}
                    className="br-spoke"
                    style={{ animationDelay: `${k * 0.28}s` }}
                    x1="50"
                    y1="50"
                    x2={n.x}
                    y2={n.y}
                    stroke="var(--primary)"
                    strokeWidth="0.7"
                    strokeDasharray="1 7"
                    strokeLinecap="round"
                  />
                ))}
              </svg>
              <div className="pointer-events-none absolute left-1/2 top-1/2 size-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-2xl" />
              <div className="absolute left-1/2 top-1/2 grid size-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl bg-navy text-navy-foreground shadow-[0_24px_60px_-28px_rgba(0,0,0,0.5)] ring-1 ring-inset ring-cyan/20">
                <Network className="size-9 text-cyan" />
                <span className="mt-1 text-[10px] font-medium text-navy-foreground/70">
                  One account
                </span>
              </div>
              {branchNodes.map((n, k) => (
                <div
                  key={k}
                  className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1 rounded-xl border border-border bg-card px-3 py-2.5 text-center shadow-sm transition-colors hover:border-primary/50 hover:bg-secondary/60"
                  style={{ left: `${n.x}%`, top: `${n.y}%` }}
                >
                  <Building2 className="size-4 text-primary" />
                  <p className="text-[11px] font-medium">Branch {k + 1}</p>
                </div>
              ))}
            </>
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Appointments & payments ---------------- */
const bookingSteps = [
  {
    i: CalendarClock,
    t: "Select one or more services",
    d: "Book several services at the same start time, with an optional party size.",
  },
  {
    i: CalendarClock,
    t: "Pick a time, change it later",
    d: "Choose a slot, then cancel or reschedule whenever plans change.",
  },
  {
    i: CreditCard,
    t: "Pay a single deposit",
    d: "One deposit covers the whole booking, online and up front.",
  },
  {
    i: Bell,
    t: "Get a reminder before the visit",
    d: "An automatic reminder lands before the appointment.",
  },
];
function Appointments() {
  return (
    <section className="bg-secondary/50 py-28 md:py-36">
      <div className="mx-auto grid max-w-6xl items-start gap-14 px-[5%] md:grid-cols-2 md:gap-16">
        <div className="reveal md:sticky md:top-28">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
            06 — APPOINTMENTS & PAYMENTS
          </p>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.05] tracking-tight md:text-5xl">
            Book ahead,
            <br />
            pay once.
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Book several services at the same start time, set a party size and pay a single deposit
            for the whole booking.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium">
              <CreditCard className="size-4 text-primary" /> Built-in payments
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium">
              <Landmark className="size-4 text-primary" /> Or your own gateway
            </span>
          </div>
        </div>
        <ol className="reveal relative space-y-3">
          <svg
            className="appt-line pointer-events-none absolute left-[34px] top-8 h-[calc(100%-4rem)] w-1 -translate-x-1/2"
            viewBox="0 0 2 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="appt-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="var(--primary)" />
                <stop offset="1" stopColor="var(--cyan)" />
              </linearGradient>
            </defs>
            <line
              x1="1"
              y1="0"
              x2="1"
              y2="100"
              pathLength={100}
              stroke="url(#appt-grad)"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          {bookingSteps.map(({ i: I, t, d }, k) => (
            <li
              key={t}
              className="relative rounded-2xl border border-border bg-card p-6 pl-16 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-[0_18px_40px_-24px_rgba(7,27,50,0.5)]"
            >
              <span className="grad-anim absolute left-5 top-6 z-10 grid size-7 place-items-center rounded-full bg-linear-to-br from-primary to-cyan font-mono text-[11px] font-semibold text-primary-foreground ring-1 ring-inset ring-white/20">
                {k + 1}
              </span>
              <h3 className="flex items-center gap-2 font-display text-lg font-semibold">
                <I className="size-4 text-primary" /> {t}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------- Notifications & lobby ---------------- */
const channels = [
  [MessageCircle, "WhatsApp", "Your own channel"],
  [Bell, "SMS & email", "Editable templates"],
  [Volume2, "Audio calling", "Tokens announced aloud"],
] as const;

/* Illustrative push preview that cycles channels — decorative, same mock data
   as the lobby board beside it. Remounts each tick to replay the pop-in. */
const notifPreviews = [
  [MessageCircle, "WhatsApp", "You’re next — please head to Counter 2"],
  [Bell, "SMS", "Your token A‑040 is approaching"],
  [Volume2, "Lobby", "Now serving A‑039 at Counter 2"],
] as const;
function NotifyToast() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setI((p) => (p + 1) % notifPreviews.length), 3000);
    return () => window.clearInterval(id);
  }, []);
  const [Ic, ch, msg] = notifPreviews[i]!;
  return (
    <div
      key={i}
      className="notif-toast mt-5 flex items-center gap-3 rounded-2xl border border-cyan/25 bg-navy-2/80 p-3.5"
    >
      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-cyan/15 text-cyan">
        <Ic className="size-4" />
      </span>
      <div className="min-w-0">
        <p className="text-[11px] font-medium uppercase tracking-wide text-cyan/80">{ch}</p>
        <p className="truncate text-sm text-navy-foreground/85">{msg}</p>
      </div>
    </div>
  );
}
function Notify() {
  return (
    <section className="relative overflow-hidden bg-navy py-28 text-navy-foreground md:py-36">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.1]" />
      <div className="pointer-events-none absolute right-0 top-1/2 h-[520px] w-[720px] max-w-[90%] -translate-y-1/2 translate-x-1/4 rounded-full bg-cyan/15 blur-[130px]" />
      <div className="relative mx-auto max-w-6xl px-[5%]">
        <p className="reveal font-mono text-[11px] uppercase tracking-[0.18em] text-cyan">
          07 — NOTIFICATIONS & LOBBY
        </p>
        <h2 className="reveal clip-reveal mt-4 max-w-2xl font-display text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
          Called back,
          <br />
          on every channel.
        </h2>
        <div className="mt-14 grid gap-6 md:grid-cols-[1fr_1.25fr] md:items-center">
          <div className="space-y-3">
            {channels.map(([I, t, d]) => {
              const Ic = I as typeof Bell;
              return (
                <div
                  key={t}
                  className="reveal flex items-center gap-4 rounded-2xl border border-navy-foreground/12 bg-navy-2/50 p-5 transition-colors hover:border-cyan/35 hover:bg-navy-2/80"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-cyan/15 text-cyan">
                    <Ic className="size-5" />
                  </span>
                  <div>
                    <p className="font-medium">{t}</p>
                    <p className="text-sm text-navy-foreground/55">{d}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <div
            className="reveal rounded-3xl border border-navy-foreground/12 bg-navy-2/50 p-6"
            aria-hidden="true"
          >
            <div className="flex items-center justify-between">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-navy-foreground/50">
                Lobby display
              </p>
              <span className="flex items-center gap-2 text-xs text-cyan">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-cyan/70" />
                  <span className="relative inline-flex size-2 rounded-full bg-cyan" />
                </span>
                Live
              </span>
            </div>
            <NotifyToast />
            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="col-span-2 rounded-2xl bg-navy p-6 ring-1 ring-inset ring-cyan/15">
                <p className="text-sm text-navy-foreground/70">Now serving</p>
                <p className="font-display text-6xl font-bold text-cyan drop-shadow-[0_0_24px_rgba(83,217,245,0.45)] md:text-7xl">
                  A‑039
                </p>
                <p className="mt-1 text-navy-foreground/70">Counter 2</p>
              </div>
              {[
                ["A‑038", "Counter 1"],
                ["B‑116", "Counter 3"],
              ].map(([a, b]) => (
                <div key={a} className="rounded-2xl bg-navy-foreground/5 p-4">
                  <p className="font-display text-3xl font-semibold">{a}</p>
                  <p className="text-sm text-navy-foreground/50">{b}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Industries ---------------- */
function Industries() {
  const list = [
    [Stethoscope, "Clinics & healthcare", "Doctor → lab → pharmacy in one visit."],
    [Landmark, "Banks & finance", "Route by service type and priority."],
    [Building2, "Government & public", "Appointments, walk-ins and 28 languages."],
    [Scissors, "Salons & spas", "Book a stylist, lock the slot with a deposit."],
    [ShoppingBag, "Retail & shops", "Service desks, click-and-collect, returns."],
    [Smartphone, "Telecom & service centres", "Transfer between agents without re-queuing."],
    [Pill, "Pharmacies", "Orderly prescription pickup."],
    [Plane, "Embassies & visa centres", "Booked slots, receipts where required."],
  ] as const;
  return (
    <section id="industries" className="bg-background py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-[5%]">
        <p className="reveal font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
          08 — INDUSTRIES
        </p>
        <h2 className="reveal clip-reveal mt-4 max-w-2xl font-display text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
          Wherever
          <br />
          people wait.
        </h2>
        <div className="reveal mt-12 grid border-t border-border sm:grid-cols-2">
          {list.map(([I, t, d], k) => (
            <div
              key={t}
              className="group flex items-start gap-5 border-b border-border py-7 transition-colors hover:bg-secondary/40 sm:px-6 sm:[&:nth-child(odd)]:border-r"
            >
              <span className="mt-1 font-mono text-xs text-muted-foreground transition-colors group-hover:text-primary">
                {String(k + 1).padStart(2, "0")}
              </span>
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-secondary text-primary transition-colors group-hover:bg-navy group-hover:text-cyan">
                <I className="size-5" />
              </span>
              <div className="grow">
                <h3 className="font-display text-xl font-semibold">{t}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{d}</p>
              </div>
              <ArrowUpRight className="mt-1 size-5 shrink-0 -translate-x-1 text-muted-foreground opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:text-primary group-hover:opacity-100" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */
const faqs = [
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
];
function Faq() {
  return (
    <section id="faq" className="bg-secondary/50 py-28 md:py-36">
      <div className="mx-auto max-w-3xl px-[5%]">
        <p className="reveal font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
          09 — FAQ
        </p>
        <h2 className="reveal mt-4 font-display text-4xl font-semibold leading-[1.05] tracking-tight md:text-5xl">
          Questions, answered.
        </h2>
        <Accordion
          type="single"
          collapsible
          defaultValue="faq-0"
          className="reveal mt-10 space-y-3"
        >
          {faqs.map(([q, a], k) => (
            <AccordionItem
              key={q}
              value={`faq-${k}`}
              className="rounded-xl border border-border bg-card px-5 transition-colors last:border-b data-[state=open]:border-primary/40 data-[state=open]:bg-secondary/40"
            >
              <AccordionTrigger className="gap-4 py-5 text-left font-display text-lg font-medium hover:no-underline [&[data-state=open]>svg]:text-primary">
                {q}
              </AccordionTrigger>
              <AccordionContent className="max-w-2xl pb-5 text-base text-muted-foreground">
                {a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <p className="reveal mt-8 text-center text-sm text-muted-foreground">
          Still have questions?{" "}
          <a
            href={CONTACT}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-primary hover:underline"
          >
            Talk to the Techlogica team →
          </a>
        </p>
      </div>
    </section>
  );
}

/* ---------------- CTA & footer ---------------- */
const CONTACT = "https://wa.me/918089007774";

function Cta() {
  return (
    <section id="demo" className="bg-background px-[5%] py-24">
      <div className="reveal relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-navy px-8 py-20 text-center text-navy-foreground md:py-28">
        <div className="bg-grid absolute inset-0 opacity-50" />
        <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-[760px] max-w-full -translate-x-1/2 -translate-y-1/3 rounded-full bg-primary/25 blur-[120px]" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-cyan/40 to-transparent" />
        <div className="relative">
          <h2 className="mx-auto max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
            See your queue{" "}
            <span className="text-cyan drop-shadow-[0_0_28px_rgba(83,217,245,0.4)]">
              disappear.
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-navy-foreground/65">
            Request a walkthrough with the Techlogica team, or start a 15-day free trial — no credit
            card needed.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a
              href={CONTACT}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-7 py-3.5 font-medium text-primary-foreground shadow-[0_16px_40px_-12px_rgba(7,157,219,0.6)] transition-transform hover:scale-[1.02]"
            >
              Request a Demo <ArrowRight className="size-4" />
            </a>
            <a
              href="https://q-flow.app/auth"
              className="inline-flex items-center rounded-lg border border-navy-foreground/20 px-7 py-3.5 font-medium transition-colors hover:bg-navy-foreground/10"
            >
              Start free trial
            </a>
          </div>
          <a
            href="https://q-flow.app/auth?demo=1"
            className="mt-6 inline-flex items-center gap-1.5 text-sm text-navy-foreground/60 hover:text-cyan"
          >
            <Play className="size-3.5 fill-current" /> Try the live demo
          </a>
        </div>
      </div>
    </section>
  );
}

const footerCols = [
  {
    h: "Product",
    links: [
      ["How it works", "#how"],
      ["Features", "#features"],
      ["Industries", "#industries"],
      ["FAQ", "#faq"],
    ],
  },
  {
    h: "Get started",
    links: [
      ["Request a Demo", CONTACT],
      ["Sign in", "https://q-flow.app/auth"],
      ["Try the live demo", "https://q-flow.app/auth?demo=1"],
    ],
  },
] as const;

function Footer() {
  const external = (href: string) => href.startsWith("http");
  return (
    <footer className="relative overflow-hidden bg-navy py-16 text-navy-foreground">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-navy-foreground/15 to-transparent" />
      <div className="pointer-events-none absolute -top-24 left-1/4 h-60 w-[640px] max-w-full -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-[5%] md:grid-cols-[1.6fr_1fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm text-navy-foreground/55">
            The virtual queue for clinics, shops and offices. A product by Techlogica.
          </p>
        </div>
        {footerCols.map((col) => (
          <div key={col.h}>
            <p className="font-mono text-xs uppercase tracking-widest text-navy-foreground/40">
              {col.h}
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-navy-foreground/70">
              {col.links.map(([l, href]) => (
                <li key={l}>
                  <a
                    href={href}
                    className="inline-block transition-colors hover:text-cyan"
                    {...(external(href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="relative mx-auto mt-14 max-w-7xl border-t border-navy-foreground/10 px-[5%] pt-6 text-xs text-navy-foreground/40">
        © {new Date().getFullYear()} Techlogica. All rights reserved.
      </p>
    </footer>
  );
}

export function Landing() {
  useReveal();
  return (
    <div className="bg-background">
      <Opening />
      <Journey />
      <Transformation />
      <Features />
      <Dashboard />
      <Branches />
      <Appointments />
      <Notify />
      <Industries />
      <Faq />
      <Cta />
      <Footer />
    </div>
  );
}
