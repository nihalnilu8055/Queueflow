import { useState } from "react";
import { MaskedHeading } from "./primitives";
import { FAQS } from "./content";

/**
 * FAQ — honest answers drawn from real product behaviour, as a native
 * <details>-backed accordion so it works without JS and is keyboard-accessible.
 * Anchor "#faq". Single-open behaviour is a progressive enhancement.
 */
export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="site-section">
      <div className="site-container faq-wrap">
        <div className="site-section-head">
          <p className="site-eyebrow">FAQ</p>
          <MaskedHeading
            as="h2"
            className="site-h2"
            lines={["Questions,", "answered plainly."]}
            lineClassName={(i) => (i === 1 ? "site-grad-text" : undefined)}
          />
        </div>

        <ul className="faq-list">
          {FAQS.map((f, i) => (
            <li key={f.q} className="faq-item">
              <details
                open={open === i}
                onToggle={(e) => {
                  const nextOpen = e.currentTarget.open;
                  /* Functional update avoids stale `open` when React syncs
                     controlled <details> and the browser fires toggle. */
                  setOpen((cur) => {
                    if (nextOpen) return i;
                    return cur === i ? null : cur;
                  });
                }}
              >
                <summary>
                  <span>{f.q}</span>
                  <span className="faq-plus" aria-hidden="true" />
                </summary>
                <p>{f.a}</p>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
