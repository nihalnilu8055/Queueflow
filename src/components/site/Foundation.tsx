import { Link } from "@tanstack/react-router";
import "./site.css";
import { AnimatedCounter, MagneticButton, MaskedHeading, SectionTransition } from "./primitives";

/**
 * Milestone 2 deliverable — a living style guide for the QueueFlow redesign
 * foundation: colour tokens, type scale, buttons, motion primitives and the
 * light / dark section treatments. This is an internal preview under
 * /design-lab; it does not touch the production homepage.
 */

const SWATCHES = [
  ["Primary", "var(--c-primary)", "#079DDB"],
  ["Electric", "var(--c-electric)", "#247BFF"],
  ["Cyan", "var(--c-cyan)", "#53D9F5"],
  ["Navy", "var(--c-navy)", "#071B32"],
  ["Ink", "var(--c-ink)", "#10243A"],
  ["Background", "var(--c-bg)", "#F6F9FC"],
] as const;

const TYPE = [
  ["Display", "site-display", "Wait anywhere"],
  ["Heading 1", "site-h1", "One platform, every queue"],
  ["Heading 2", "site-h2", "Run the floor from any screen"],
  ["Heading 3", "site-h3", "Scan, join, and hold a live token"],
  ["Lead", "site-lead", "The virtual queue for clinics, shops and offices."],
  ["Body", "", "Customers scan a QR and join from their phone browser — nothing to install."],
] as const;

export function Foundation() {
  return (
    <div className="site">
      {/* lightweight preview bar */}
      <header
        className="site-container is-wide"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          paddingBlock: 20,
        }}
      >
        <Link to="/design-lab" className="site-eyebrow" style={{ textDecoration: "none" }}>
          ◂ Design Lab
        </Link>
        <span className="site-eyebrow">Redesign · Foundation · M2</span>
      </header>

      {/* hero / masked heading */}
      <section className="site-section is-tint">
        <div className="site-container">
          <SectionTransition variant="fade">
            <p className="site-eyebrow">Design system foundation</p>
          </SectionTransition>
          <MaskedHeading
            as="h1"
            className="site-display"
            lines={["The QueueFlow", "design foundation."]}
            lineClassName={(i) => (i === 1 ? "site-grad-text" : undefined)}
          />
          <SectionTransition variant="rise" delay={0.1}>
            <p className="site-lead" style={{ maxWidth: 620, marginTop: 24 }}>
              Light-first tokens, a fluid type scale, and the motion primitives every section of the
              new site is built from. Selective dark sections add cinematic contrast.
            </p>
          </SectionTransition>
          <SectionTransition variant="rise" delay={0.18}>
            <div style={{ display: "flex", gap: 14, marginTop: 32, flexWrap: "wrap" }}>
              <MagneticButton variant="primary" href="https://q-flow.app/" external>
                Primary action →
              </MagneticButton>
              <MagneticButton variant="ghost" href="#tokens">
                Ghost action
              </MagneticButton>
            </div>
          </SectionTransition>
        </div>
      </section>

      {/* colour tokens */}
      <section id="tokens" className="site-section">
        <div className="site-container">
          <p className="site-eyebrow">01 — Colour</p>
          <h2 className="site-h2" style={{ marginTop: 14 }}>
            Brand palette
          </h2>
          <SectionTransition variant="stagger" className="fnd-swatches" as="div">
            {SWATCHES.map(([name, cssVar, hex]) => (
              <div key={name} className="site-card fnd-swatch">
                <span className="fnd-chip" style={{ background: cssVar }} />
                <div>
                  <p style={{ fontWeight: 600 }}>{name}</p>
                  <p
                    className="site-muted"
                    style={{ fontFamily: "var(--font-mono)", fontSize: 13 }}
                  >
                    {hex}
                  </p>
                </div>
              </div>
            ))}
          </SectionTransition>
        </div>
      </section>

      {/* type scale */}
      <section className="site-section is-tint">
        <div className="site-container">
          <p className="site-eyebrow">02 — Typography</p>
          <h2 className="site-h2" style={{ marginTop: 14, marginBottom: 32 }}>
            Fluid type scale
          </h2>
          <div className="fnd-type">
            {TYPE.map(([label, cls, sample]) => (
              <SectionTransition key={label} variant="rise" className="fnd-type-row">
                <span className="site-eyebrow fnd-type-label">{label}</span>
                <span className={cls}>{sample}</span>
              </SectionTransition>
            ))}
          </div>
        </div>
      </section>

      {/* counters */}
      <section className="site-section">
        <div className="site-container">
          <p className="site-eyebrow">03 — Motion · counters</p>
          <h2 className="site-h2" style={{ marginTop: 14, marginBottom: 32 }}>
            Animated numbers
          </h2>
          <div className="fnd-stats">
            <div>
              <AnimatedCounter value={28} suffix=" langs" />
              <p className="site-muted">Including RTL Arabic</p>
            </div>
            <div>
              <AnimatedCounter value={15} suffix="-day" />
              <p className="site-muted">Free trial, no card</p>
            </div>
            <div>
              <AnimatedCounter value={100} suffix="%" />
              <p className="site-muted">Browser-based, no app</p>
            </div>
          </div>
          <p className="site-muted" style={{ marginTop: 20, fontSize: 13 }}>
            Figures describe real product facts only — no invented metrics.
          </p>
        </div>
      </section>

      {/* dark section treatment */}
      <section className="site-section is-dark">
        <div className="site-container">
          <p className="site-eyebrow">04 — Dark cinematic section</p>
          <MaskedHeading
            as="h2"
            className="site-h1"
            lines={["Selective dark sections", "for cinematic contrast."]}
            lineClassName={(i) => (i === 1 ? "site-grad-text" : undefined)}
          />
          <SectionTransition variant="rise" delay={0.1}>
            <p className="site-lead" style={{ maxWidth: 620, marginTop: 20 }}>
              The same tokens and primitives invert cleanly for dark storytelling moments — hero
              accents, the product showcase and the final call to action.
            </p>
          </SectionTransition>
          <SectionTransition variant="rise" delay={0.18}>
            <div style={{ display: "flex", gap: 14, marginTop: 28, flexWrap: "wrap" }}>
              <MagneticButton variant="primary" href="https://q-flow.app/auth?demo=1" external>
                Try the live demo →
              </MagneticButton>
              <MagneticButton variant="ghost" href="https://q-flow.app/" external>
                See the product
              </MagneticButton>
            </div>
          </SectionTransition>
        </div>
      </section>

      {/* reveal variants */}
      <section className="site-section">
        <div className="site-container">
          <p className="site-eyebrow">05 — Section transitions</p>
          <h2 className="site-h2" style={{ marginTop: 14, marginBottom: 32 }}>
            Reveal variants
          </h2>
          <div className="fnd-reveals">
            {(["rise", "fade", "clip", "stagger"] as const).map((v) => (
              <SectionTransition key={v} variant={v === "stagger" ? "rise" : v}>
                <div className="site-card fnd-reveal-card">
                  <span className="site-eyebrow">{v}</span>
                  <p className="site-h3" style={{ marginTop: 8 }}>
                    {v} reveal
                  </p>
                  <p className="site-muted" style={{ marginTop: 6, fontSize: 14 }}>
                    Scroll-triggered, reduced-motion safe.
                  </p>
                </div>
              </SectionTransition>
            ))}
          </div>
        </div>
      </section>

      <footer className="site-section is-dark" style={{ paddingBlock: 48 }}>
        <div className="site-container">
          <p className="site-muted" style={{ fontFamily: "var(--font-mono)", fontSize: 13 }}>
            QueueFlow redesign · Milestone 2 foundation · internal preview
          </p>
        </div>
      </footer>
    </div>
  );
}
