import { MaskedHeading, SectionTransition } from "./primitives";
import { STEPS } from "./content";

/**
 * How it works — the three honest moments of a QueueFlow visit, as a numbered
 * vertical sequence with staggered reveals. Light section, anchor "#how".
 */
export function HowItWorks() {
  return (
    <section id="how" className="site-section">
      <div className="site-container">
        <div className="site-section-head">
          <p className="site-eyebrow">How it works</p>
          <MaskedHeading
            as="h2"
            className="site-h2"
            lines={["Three taps from", "line to lobby."]}
            lineClassName={(i) => (i === 1 ? "site-grad-text" : undefined)}
          />
          <SectionTransition variant="rise" delay={0.08}>
            <p className="site-lead" style={{ maxWidth: 520 }}>
              No app for customers, no hardware for you. The whole visit runs in the browser.
            </p>
          </SectionTransition>
        </div>

        <SectionTransition as="ol" variant="stagger" className="hiw-steps">
          {STEPS.map((s, i) => (
            <li key={s.title} className="hiw-step">
              <span className="hiw-num">{String(i + 1).padStart(2, "0")}</span>
              <div className="hiw-body">
                <span className="site-eyebrow">{s.tag}</span>
                <h3 className="site-h3">{s.title}</h3>
                <p>{s.body}</p>
              </div>
              {i < STEPS.length - 1 && <span className="hiw-line" aria-hidden="true" />}
            </li>
          ))}
        </SectionTransition>
      </div>
    </section>
  );
}
