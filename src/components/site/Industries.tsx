import { MaskedHeading, SectionTransition } from "./primitives";
import { INDUSTRIES } from "./content";

/**
 * Industries — the real sectors QueueFlow serves, as a light editorial grid.
 * No invented client logos or counts. Anchor "#industries".
 */
export function Industries() {
  return (
    <section id="industries" className="site-section">
      <div className="site-container">
        <div className="site-section-head">
          <p className="site-eyebrow">Industries</p>
          <MaskedHeading
            as="h2"
            className="site-h2"
            lines={["Built for any", "queue that forms."]}
            lineClassName={(i) => (i === 1 ? "site-grad-text" : undefined)}
          />
        </div>

        <SectionTransition as="ul" variant="stagger" className="ind-grid">
          {INDUSTRIES.map((it) => (
            <li key={it.title} className="ind-card">
              <h3 className="site-h3">{it.title}</h3>
              <p>{it.body}</p>
            </li>
          ))}
        </SectionTransition>
      </div>
    </section>
  );
}
