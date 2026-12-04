import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import "./lab.css";
import { DEMOS, LINKS } from "./content";
import { DEMO_ROUTES, LabLogo } from "./DemoNav";
import { PvFuture, PvMotion, PvIntelligence, PvUniverse, PvFusion } from "./previews";

const PREVIEWS: Record<number, ReactNode> = {
  1: <PvFuture />,
  2: <PvMotion />,
  3: <PvIntelligence />,
  4: <PvUniverse />,
  5: <PvFusion />,
};

function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3 8h10M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DesignLabHome() {
  return (
    <div className="dlab-root">
      <div className="dlab-home-aura" aria-hidden="true" />
      <main className="dlab-home">
        <div className="dlab-home-top">
          <LabLogo onDark />
          <a className="dlab-home-live" href={LINKS.product} target="_blank" rel="noreferrer">
            Live product · q-flow.app ↗
          </a>
        </div>

        <p className="dlab-eyebrow">QueueFlow · Design Experiments</p>
        <h1 className="dlab-title">
          Five ways to tell
          <br />
          <span>one product story.</span>
        </h1>
        <p className="dlab-lede">
          A playground of five fully interactive design directions for QueueFlow — the same real
          product (QR joining, live tickets, appointments, branches, lobby displays) explored
          through five very different visual languages. Open any one, or hop between them with the
          switcher.
        </p>

        <div className="dlab-grid">
          {DEMOS.map((d) => (
            <Link
              key={d.id}
              to={DEMO_ROUTES[d.id - 1]!}
              className="dlab-panel"
              style={{ ["--pa" as string]: d.accent }}
            >
              <div className="dlab-panel-preview">
                <div className="dlab-pv">{PREVIEWS[d.id]}</div>
              </div>
              <div className="dlab-panel-body">
                <span className="dlab-panel-num">DEMO {String(d.id).padStart(2, "0")}</span>
                <h2 className="dlab-panel-name">{d.name}</h2>
                <p className="dlab-panel-dir">{d.direction}</p>
                <p className="dlab-panel-desc">{d.description}</p>
                <span className="dlab-panel-open">
                  Open demo <Arrow />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
