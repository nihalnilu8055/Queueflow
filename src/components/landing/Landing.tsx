import { useEffect, useRef, useState, type ReactNode } from "react";
import { Opening } from './Opening';
import { Journey } from './Journey';
import { Transformation } from './Transformation';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import {
  ArrowRight, Bell, Building2, CalendarClock, Check, ChevronDown, CreditCard, Globe2,
  Landmark, LayoutDashboard, MessageCircle, Monitor, Pill, QrCode, Scissors,
  ShoppingBag, Smartphone, Stethoscope, Ticket, Users, Volume2, Plane, Network,
} from "lucide-react";

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))),
      { threshold: 0.15 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Eyebrow({ children, dark }: { children: ReactNode; dark?: boolean | undefined }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] ${dark ? "glass text-cyan" : "bg-secondary text-primary"}`}>
      <span className="size-1.5 rounded-full bg-current" />
      {children}
    </span>
  );
}

function SectionHead({ eyebrow, title, body, dark }: { eyebrow: string; title: ReactNode; body?: string; dark?: boolean | undefined }) {
  return (
    <div className="reveal mx-auto max-w-3xl text-center">
      <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
      <h2 className={`mt-5 font-display text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl ${dark ? "text-navy-foreground" : "text-foreground"}`}>{title}</h2>
      {body && <p className={`mx-auto mt-5 max-w-2xl text-lg ${dark ? "text-navy-foreground/65" : "text-muted-foreground"}`}>{body}</p>}
    </div>
  );
}

function Logo({ light }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <span className="relative grid size-9 place-items-center rounded-xl bg-linear-to-br from-primary to-cyan shadow-glow">
        <span className="font-display text-lg font-bold text-primary-foreground">Q</span>
      </span>
      <span className={`font-display text-lg font-semibold tracking-tight ${light ? "text-navy-foreground" : "text-foreground"}`}>QueueFlow</span>
    </span>
  );
}

/* ---------------- Feature showcase ---------------- */
const featureRoles = {
  Customers: {
    lead: { t: "Scan & join, no app", i: QrCode, d: "Scan a branch QR code and join from the phone browser — nothing to install, and the same link embeds on any website." },
    rest: [["Live token tracking", Smartphone], ["Appointments & deposits", CalendarClock], ["Cancel & reschedule", CalendarClock], ["Receipts where enabled", Ticket], ["28 languages, incl. RTL Arabic", Globe2]] as const,
  },
  "Staff & lobby": {
    lead: { t: "One-tap call next", i: Users, d: "Staff call the next token with a single tap at the counter — no special hardware, just a browser on any screen." },
    rest: [["Audio token calling", Volume2], ["Live lobby token board", Monitor], ["Thank-you & review prompt", Check]] as const,
  },
  "Back office": {
    lead: { t: "Every branch, one account", i: Building2, d: "Run every location from one account with full data isolation, role-based access and per-branch settings." },
    rest: [["Role-based access", Users], ["Per-branch settings", LayoutDashboard], ["Built-in or your own gateway", CreditCard], ["WhatsApp, SMS & email templates", MessageCircle]] as const,
  },
} as const;

function Features() {
  const roles = Object.keys(featureRoles) as (keyof typeof featureRoles)[];
  return (
    <section id="features" className="bg-background py-28 md:py-36">
      <div className="mx-auto max-w-[1440px] px-[5%]">
        <p className="reveal font-mono text-[11px] uppercase tracking-[0.18em] text-primary">03 — BUILT FOR EVERY ROLE</p>
        <div className="reveal mt-4 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="max-w-xl font-display text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">One platform,<br />every role.</h2>
          <p className="max-w-sm text-lg text-muted-foreground">Customers, counter staff and the back office each get exactly the tools they need — in the same browser.</p>
        </div>

        <Tabs defaultValue="Customers" className="mt-14">
          <TabsList className="h-auto flex-wrap justify-start gap-1 rounded-full border border-border bg-card p-1.5">
            {roles.map((r) => (
              <TabsTrigger key={r} value={r}
                className="rounded-full px-5 py-2.5 text-sm font-medium text-muted-foreground data-[state=active]:bg-navy data-[state=active]:text-navy-foreground data-[state=active]:shadow-none">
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
                  <article className="feat-rise relative flex flex-col justify-between overflow-hidden rounded-2xl bg-navy p-8 text-navy-foreground lg:col-span-1 lg:p-9" style={{ animationDelay: "0ms" }}>
                    <div className="bg-grid absolute inset-0 opacity-50" />
                    <span className="relative grid size-14 place-items-center rounded-xl bg-cyan/15 text-cyan"><Lead className="size-7" /></span>
                    <div className="relative mt-10">
                      <h3 className="font-display text-2xl font-semibold leading-tight">{lead.t}</h3>
                      <p className="mt-3 text-navy-foreground/65">{lead.d}</p>
                    </div>
                  </article>
                  <div className="grid gap-3 sm:grid-cols-2 lg:col-span-2 lg:content-start">
                    {rest.map(([t, I], k) => (
                      <div key={t} className="feat-rise flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/50" style={{ animationDelay: `${80 + k * 60}ms` }}>
                        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-secondary text-primary"><I className="size-5" /></span>
                        <span className="font-medium">{t}</span>
                      </div>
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
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setT(0); return; }
    let frame = 0;
    const on = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!ref.current) return;
        const r = ref.current.getBoundingClientRect();
        const k = Math.max(0, Math.min(1, 1 - r.top / window.innerHeight));
        setT(18 - k * 18);
      });
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => { window.removeEventListener("scroll", on); if (frame) cancelAnimationFrame(frame); };
  }, []);
  return (
    <section className="relative overflow-hidden bg-navy py-28 text-navy-foreground md:py-36">
      <div className="mx-auto max-w-[1440px] px-[5%]">
        <p className="reveal font-mono text-[11px] uppercase tracking-[0.18em] text-cyan">04 — THE COUNTER, IN A BROWSER</p>
        <div className="reveal mt-4 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="max-w-xl font-display text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">Run the floor<br />from any screen.</h2>
          <p className="max-w-sm text-lg text-navy-foreground/60">Staff call tokens and managers watch every queue in the browser — no installs, no dedicated terminals.</p>
        </div>
      </div>
      <div ref={ref} className="relative mx-auto mt-16 max-w-6xl px-[5%] [perspective:1600px]">
        <figure className="reveal" aria-hidden="true">
          <div className="rounded-2xl border border-navy-foreground/15 bg-navy-2/70 p-2.5 shadow-[0_40px_90px_-40px_rgba(0,0,0,0.6)] transition-transform duration-200 will-change-transform" style={{ transform: `rotateX(${t}deg)`, transformOrigin: "center top" }}>
            <div className="flex items-center gap-2 px-3 pb-2.5 pt-1"><span className="size-2.5 rounded-full bg-navy-foreground/20" /><span className="size-2.5 rounded-full bg-navy-foreground/20" /><span className="size-2.5 rounded-full bg-navy-foreground/20" /><span className="ml-4 rounded-md bg-navy-foreground/10 px-3 py-1 font-mono text-[11px] text-navy-foreground/50">q-flow.app/app</span></div>
            <div className="grid gap-3 rounded-xl bg-background p-4 text-foreground md:grid-cols-[180px_1fr] md:p-5">
              <aside className="hidden space-y-1 md:block">
                {["Queues", "Counters", "Appointments", "Branches", "Reports"].map((l, k) => <div key={l} className={`rounded-lg px-3 py-2 text-sm ${k === 0 ? "bg-secondary font-medium text-primary" : "text-muted-foreground"}`}>{l}</div>)}
              </aside>
              <div className="space-y-3">
                <div className="grid grid-cols-3 gap-3">
                  {[["Waiting", "—"], ["Served today", "—"], ["Avg. wait", "—"]].map(([l, v]) => (
                    <div key={l} className="rounded-lg border border-border p-4"><p className="text-xs text-muted-foreground">{l}</p><p className="mt-1 font-display text-2xl font-semibold text-muted-foreground">{v}</p></div>
                  ))}
                </div>
                <div className="grid gap-3 md:grid-cols-[1.2fr_1fr]">
                  <div className="rounded-lg border border-border p-4">
                    <p className="text-sm font-medium">Live queue · Consultation</p>
                    {["A‑039", "A‑040", "A‑041", "A‑042"].map((tk, k) => (
                      <div key={tk} className="mt-3 flex items-center justify-between rounded-lg bg-muted px-3 py-2.5 text-sm">
                        <span className="font-mono">{tk}</span><span className="text-xs text-muted-foreground">{k === 0 ? "Serving · Counter 2" : "Waiting"}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-col justify-between rounded-lg bg-navy p-5 text-navy-foreground">
                    <p className="text-sm text-navy-foreground/70">Counter 2</p>
                    <p className="font-display text-5xl font-bold">A‑039</p>
                    <span className="mt-4 rounded-full bg-primary py-3 text-center text-sm font-semibold text-primary-foreground">Call next</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </figure>
        <p className="reveal mt-5 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-navy-foreground/40">Illustrative preview — not live data</p>
      </div>
    </section>
  );
}

/* ---------------- Multi-branch ---------------- */
function Branches() {
  return (
    <section className="bg-background py-28 md:py-40">
      <div className="mx-auto grid max-w-6xl items-center gap-16 px-6 md:grid-cols-2">
        <div className="reveal">
          <Eyebrow>Multi-branch</Eyebrow>
          <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.05] tracking-tight md:text-5xl">Every location. <span className="text-gradient">One account.</span></h2>
          <p className="mt-5 text-lg text-muted-foreground">Run every branch from one account with full data isolation, role-based access and per-branch settings — built for franchises and chains.</p>
          <ul className="mt-8 space-y-3">{["Full data isolation per branch", "Role-based access for staff and managers", "Per-branch services, counters and settings"].map((t) => <li key={t} className="flex items-center gap-3"><Check className="size-5 text-primary" />{t}</li>)}</ul>
        </div>
        <div className="reveal relative aspect-square">
          <div className="absolute inset-[18%] rounded-full border border-dashed border-primary/30" />
          <div className="absolute inset-[4%] rounded-full border border-border" />
          <div className="absolute left-1/2 top-1/2 grid size-28 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-3xl bg-navy text-navy-foreground shadow-glow"><Network className="size-10 text-cyan" /></div>
          {[0, 72, 144, 216, 288].map((a, k) => (
            <div key={a} className="absolute left-1/2 top-1/2" style={{ transform: `rotate(${a}deg) translateY(-42%) translateY(-120px) rotate(-${a}deg)` }}>
              <div className="-translate-x-1/2 -translate-y-1/2 rounded-2xl border border-border bg-card px-4 py-3 text-center shadow-glow">
                <Building2 className="mx-auto size-5 text-primary" /><p className="mt-1 whitespace-nowrap text-xs font-medium">Branch {k + 1}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Appointments & payments ---------------- */
function Appointments() {
  return (
    <section className="bg-secondary/60 py-28 md:py-36">
      <SectionHead eyebrow="Appointments & payments" title="Book ahead. Pay once." body="Book several services at the same start time, set a party size and pay a single deposit for the whole booking." />
      <div className="mx-auto mt-16 grid max-w-6xl gap-6 px-6 md:grid-cols-3">
        {[
          { i: CalendarClock, t: "Appointments", d: "Book ahead, change or cancel, and get an automatic reminder before the visit." },
          { i: CreditCard, t: "Built-in payments", d: "Collect queue fees and appointment deposits online, out of the box." },
          { i: Landmark, t: "Your own gateway", d: "Prefer your existing provider? Connect it and keep your current flow." },
        ].map(({ i: I, t, d }) => (
          <div key={t} className="reveal rounded-3xl bg-card p-8 transition-transform hover:-translate-y-1">
            <I className="size-8 text-primary" /><h3 className="mt-6 font-display text-xl font-semibold">{t}</h3><p className="mt-3 text-muted-foreground">{d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Notifications & lobby ---------------- */
function Notify() {
  return (
    <section className="relative overflow-hidden bg-navy py-28 text-navy-foreground md:py-40">
      <SectionHead dark eyebrow="Notifications & lobby displays" title="Called back, on every channel." />
      <div className="mx-auto mt-16 grid max-w-6xl gap-6 px-6 md:grid-cols-[1fr_1.3fr]">
        <div className="space-y-3">
          {[[MessageCircle, "WhatsApp", "Your own channel"], [Bell, "SMS & email", "Editable templates"], [Volume2, "Audio calling", "Tokens announced aloud"]].map(([I, t, d]) => {
            const Ic = I as typeof Bell;
            return (
              <div key={t as string} className="reveal glass flex items-center gap-4 rounded-2xl p-5">
                <span className="grid size-11 place-items-center rounded-xl bg-cyan/15 text-cyan"><Ic className="size-5" /></span>
                <div><p className="font-medium">{t as string}</p><p className="text-sm text-navy-foreground/55">{d as string}</p></div>
              </div>
            );
          })}
        </div>
        <div className="reveal glass rounded-3xl p-6">
          <div className="flex items-center justify-between"><p className="font-mono text-xs uppercase tracking-widest text-navy-foreground/50">Lobby display</p><span className="flex items-center gap-2 text-xs text-cyan"><span className="size-2 rounded-full bg-cyan animate-pulse" /> Live</span></div>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="col-span-2 rounded-2xl bg-linear-to-br from-primary to-cyan p-6 text-primary-foreground"><p className="text-sm opacity-80">Now serving</p><p className="font-display text-6xl font-bold md:text-7xl">A‑039</p><p className="mt-1 opacity-80">Counter 2</p></div>
            {[["A‑038", "Counter 1"], ["B‑116", "Counter 3"]].map(([a, b]) => <div key={a} className="rounded-2xl bg-navy-foreground/5 p-4"><p className="font-display text-3xl font-semibold">{a}</p><p className="text-sm text-navy-foreground/50">{b}</p></div>)}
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
    <section id="industries" className="bg-background py-28 md:py-40">
      <SectionHead eyebrow="Industries" title="Wherever people wait." />
      <div className="mx-auto mt-16 grid max-w-6xl gap-px overflow-hidden rounded-3xl border border-border bg-border px-0 sm:grid-cols-2 lg:grid-cols-4">
        {list.map(([I, t, d]) => (
          <div key={t} className="reveal group bg-card p-7 transition-colors hover:bg-navy hover:text-navy-foreground">
            <I className="size-7 text-primary transition-colors group-hover:text-cyan" />
            <h3 className="mt-10 font-display text-lg font-semibold">{t}</h3>
            <p className="mt-2 text-sm text-muted-foreground group-hover:text-navy-foreground/60">{d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */
function Faq() {
  const qs = [
    ["Do customers need to install an app?", "No. Customers scan a branch QR code and join from their phone browser. The join link can also be embedded on any website."],
    ["Do we need special hardware?", "No. Staff run counters in the browser, and the lobby display runs on any screen with a browser."],
    ["How are customers notified?", "Through browser alerts, SMS, WhatsApp and email, with editable templates. Tokens can also be announced aloud on the lobby display."],
    ["Can we manage several branches?", "Yes. Every location runs from one account with data isolation, role-based access and per-branch settings."],
    ["Which languages are supported?", "The interface is available in 28 languages, including right-to-left Arabic."],
    ["Can we use our own payment gateway?", "Yes. Use the built-in payments, or connect your existing provider."],
  ];
  const [o, setO] = useState(0);
  return (
    <section id="faq" className="bg-secondary/60 py-28 md:py-36">
      <SectionHead eyebrow="FAQ" title="Questions, answered." />
      <div className="mx-auto mt-14 max-w-3xl space-y-3 px-6">
        {qs.map(([q, a], k) => (
          <div key={q} className="reveal rounded-2xl border border-border bg-card">
            <button onClick={() => setO(o === k ? -1 : k)} className="flex w-full items-center justify-between gap-4 p-6 text-left font-display text-lg font-medium">
              {q}<ChevronDown className={`size-5 shrink-0 transition-transform ${o === k ? "rotate-180 text-primary" : ""}`} />
            </button>
            <div className={`grid transition-all duration-500 ${o === k ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}><p className="overflow-hidden px-6 text-muted-foreground"><span className="block pb-6">{a}</span></p></div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- CTA & footer ---------------- */
function Cta() {
  return (
    <section id="demo" className="bg-background px-6 py-24">
      <div className="reveal relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-navy px-8 py-20 text-center text-navy-foreground md:py-28">
        <div className="bg-grid absolute inset-0 opacity-60" />
        <div className="absolute -bottom-40 left-1/2 h-96 w-[800px] -translate-x-1/2 rounded-full bg-primary/40 blur-[120px]" />
        <div className="relative">
          <h2 className="mx-auto max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">See your queue <span className="text-gradient">disappear.</span></h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-navy-foreground/65">Book a walkthrough with the Techlogica team, or start a 15-day free trial — no credit card needed.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a href="https://q-flow.app/auth?demo=1" className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-primary to-cyan px-7 py-4 font-medium text-primary-foreground shadow-glow">Book a demo <ArrowRight className="size-4" /></a>
            <a href="https://q-flow.app/auth" className="glass rounded-full px-7 py-4 font-medium">Start free trial</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-navy py-16 text-navy-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div><Logo light /><p className="mt-4 max-w-xs text-sm text-navy-foreground/55">The virtual queue for clinics, shops and offices. A product by Techlogica.</p></div>
        {[["Product", ["How it works", "Features", "Industries"]], ["Company", ["Techlogica", "Contact"]], ["Legal", ["Privacy", "Terms"]]].map(([h, ls]) => (
          <div key={h as string}><p className="font-mono text-xs uppercase tracking-widest text-navy-foreground/40">{h as string}</p><ul className="mt-4 space-y-2.5 text-sm text-navy-foreground/70">{(ls as string[]).map((l) => <li key={l}><a href="#top" className="hover:text-navy-foreground">{l}</a></li>)}</ul></div>
        ))}
      </div>
      <p className="mx-auto mt-14 max-w-7xl border-t border-navy-foreground/10 px-6 pt-6 text-xs text-navy-foreground/40">© {new Date().getFullYear()} Techlogica. All rights reserved.</p>
    </footer>
  );
}

export function Landing() {
  useReveal();
  return (
    <div className="bg-background">
      <Opening /><Journey /><Transformation /><Features /><Dashboard /><Branches /><Appointments /><Notify /><Industries /><Faq /><Cta /><Footer />
    </div>
  );
}
