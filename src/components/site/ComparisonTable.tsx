import { SectionTransition } from "./primitives";
import { COMPARISON, PRICING, type ComparisonRow } from "./content";

function Cell({ v }: { v: ComparisonRow["basic"] }) {
  if (v === true) {
    return (
      <span className="cmp-yes" aria-label="Included">
        ✓
      </span>
    );
  }
  if (v === false) {
    return (
      <span className="cmp-no" aria-label="Not included">
        —
      </span>
    );
  }
  return <span className="cmp-val">{v}</span>;
}

/**
 * Feature comparison table. Values come verbatim from content.ts (owner-supplied
 * tiers). Scrolls horizontally on small screens so it never overflows the page.
 * The header plan names mirror PRICING so they can't drift out of sync.
 */
export function ComparisonTable() {
  const names = PRICING.map((p) => p.name);
  return (
    <SectionTransition variant="rise" className="cmp-wrap">
      <h3 className="cmp-title site-h3">Compare plans</h3>
      <div className="cmp-scroll" role="region" aria-label="Plan comparison" tabIndex={0}>
        <table className="cmp-table">
          <thead>
            <tr>
              <th scope="col" className="cmp-feat">
                Feature
              </th>
              <th scope="col">{names[0]}</th>
              <th scope="col" className="cmp-pro">
                {names[1]}
              </th>
              <th scope="col">{names[2]}</th>
            </tr>
          </thead>
          <tbody>
            {COMPARISON.map((row) => (
              <tr key={row.label}>
                <th scope="row" className="cmp-feat">
                  {row.label}
                </th>
                <td>
                  <Cell v={row.basic} />
                </td>
                <td className="cmp-pro">
                  <Cell v={row.pro} />
                </td>
                <td>
                  <Cell v={row.premium} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SectionTransition>
  );
}
