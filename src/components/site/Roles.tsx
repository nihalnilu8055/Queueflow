import { HorizontalStory } from "./HorizontalStory";
import { ROLES } from "./content";

/**
 * Built for every role — customers, staff and the back office — presented on the
 * pinned horizontal-story rail from M4. Each slide carries the role's honest
 * feature points. Anchor "#features" (the nav's Features link).
 */
export function Roles() {
  return (
    <div id="features">
      <HorizontalStory eyebrow="Built for every role" title="One product, three points of view">
        {ROLES.map((r) => (
          <article key={r.n} className="site-hslide role-slide">
            <span className="site-hslide-index">{r.tag}</span>
            <h3>{r.title}</h3>
            <p>{r.body}</p>
            <ul className="role-points">
              {r.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </article>
        ))}
      </HorizontalStory>
    </div>
  );
}
