import { Link } from "@tanstack/react-router";
import { DEMOS } from "./content";

/** Typed route paths for the five demos (match the generated route tree). */
export const DEMO_ROUTES = [
  "/design-lab/demo-1",
  "/design-lab/demo-2",
  "/design-lab/demo-3",
  "/design-lab/demo-4",
  "/design-lab/demo-5",
] as const;

/** QueueFlow mark — reused across the playground chrome. */
export function LabLogo({ onDark = false }: { onDark?: boolean }) {
  return (
    <Link to="/design-lab" className="dlab-logo" aria-label="QueueFlow Design Lab — home">
      <span className="dlab-logo-mark">Q</span>
      <span className={`dlab-logo-text ${onDark ? "is-dark" : ""}`}>
        QueueFlow<span>Design Lab</span>
      </span>
    </Link>
  );
}

/**
 * Floating demo switcher shown on every demo page. Lets you jump between all
 * five designs and back to the lab without touching the browser chrome.
 */
export function DemoNav({ current }: { current: number }) {
  return (
    <nav className="dlab-switch" aria-label="Switch design demo">
      <Link to="/design-lab" className="dlab-switch-home" aria-label="Back to Design Lab">
        ◂ Lab
      </Link>
      <span className="dlab-switch-sep" aria-hidden="true" />
      <ul>
        {DEMOS.map((d) => (
          <li key={d.id}>
            <Link
              to={DEMO_ROUTES[d.id - 1]!}
              className={`dlab-switch-dot ${d.id === current ? "is-active" : ""}`}
              style={{ ["--dot" as string]: d.accent }}
              aria-label={`Demo ${d.id}: ${d.name}`}
              aria-current={d.id === current ? "page" : undefined}
            >
              <span>{d.id}</span>
              <em>{d.name}</em>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
