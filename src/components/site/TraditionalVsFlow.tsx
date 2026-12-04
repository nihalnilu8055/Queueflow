import { MaskedHeading, SectionTransition } from "./primitives";
import { CONTRASTS } from "./content";

/**
 * Traditional queue vs QueueFlow — a cinematic DARK contrast section (the
 * brief's "selective dark sections"). Two columns, line by line, with the pain
 * on the left and the QueueFlow answer on the right. Qualitative only — no
 * fabricated numbers or claims.
 */
export function TraditionalVsFlow() {
  return (
    <section className="site-section is-dark tvf">
      <div className="site-container">
        <div className="site-section-head">
          <p className="site-eyebrow">The difference</p>
          <MaskedHeading
            as="h2"
            className="site-h2"
            lines={["The old queue,", "quietly undone."]}
            lineClassName={(i) => (i === 1 ? "site-grad-text" : undefined)}
          />
        </div>

        <div className="tvf-grid">
          <div className="tvf-head tvf-head-old">
            <span className="site-eyebrow">The traditional queue</span>
          </div>
          <div className="tvf-head tvf-head-new">
            <span className="site-eyebrow">With QueueFlow</span>
          </div>

          {CONTRASTS.map((c, i) => (
            <SectionTransition
              key={c.queueflow}
              as="div"
              variant="fade"
              delay={0.05 * i}
              className="tvf-row"
            >
              <p className="tvf-old">
                <span className="tvf-mark" aria-hidden="true">
                  ✕
                </span>
                {c.traditional}
              </p>
              <p className="tvf-new">
                <span className="tvf-mark tvf-mark-ok" aria-hidden="true">
                  ✓
                </span>
                {c.queueflow}
              </p>
            </SectionTransition>
          ))}
        </div>
      </div>
    </section>
  );
}
