import { MaskedHeading, SectionTransition } from "./primitives";
import { PLATFORM } from "./content";

/**
 * Platform control — honest operational guarantees (isolation, access, payments,
 * languages). A compact DARK band, no fabricated certifications or compliance
 * badges.
 */
export function Platform() {
  return (
    <section className="site-section is-dark pf">
      <div className="site-container">
        <div className="site-section-head">
          <p className="site-eyebrow">Platform control</p>
          <MaskedHeading
            as="h2"
            className="site-h2"
            lines={["Run every branch", "from one account."]}
            lineClassName={(i) => (i === 1 ? "site-grad-text" : undefined)}
          />
        </div>

        <SectionTransition as="ul" variant="stagger" className="pf-grid">
          {PLATFORM.map((it) => (
            <li key={it.title} className="pf-card">
              <h3 className="site-h3">{it.title}</h3>
              <p>{it.body}</p>
            </li>
          ))}
        </SectionTransition>
      </div>
    </section>
  );
}
