import type { ReactNode } from "react";
import "./lab.css";
import { LINKS } from "./content";
import { DemoNav, LabLogo } from "./DemoNav";

/**
 * Shared shell for every demo page: fixed top bar (lab logo + live-demo CTA)
 * and the floating demo switcher. Each demo supplies its own body + background.
 */
export function DemoFrame({
  current,
  children,
  className,
}: {
  current: number;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`dlab-root dlab-demo ${className ?? ""}`}>
      <div className="dlab-demo-top">
        <LabLogo onDark />
        <a className="dlab-cta is-ghost" href={LINKS.demo} target="_blank" rel="noreferrer">
          Try the live demo ↗
        </a>
      </div>
      {children}
      <DemoNav current={current} />
    </div>
  );
}
