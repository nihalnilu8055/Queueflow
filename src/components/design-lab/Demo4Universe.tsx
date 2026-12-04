import { lazy, Suspense, useRef, useState } from "react";
import { useMotionTier } from "@/hooks/use-motion-tier";
import { DemoFrame } from "./DemoFrame";

const UniverseScene = lazy(() => import("./three/UniverseScene"));

const STATIONS = [
  { t: "Overview", d: "The whole QueueFlow floor at a glance." },
  { t: "Reception", d: "Where customers scan the QR and join." },
  { t: "Counters", d: "Staff call the next token from the browser." },
  { t: "Waiting", d: "Customers wait anywhere; tokens float live." },
  { t: "Lobby", d: "The display board announces who's up." },
];

function SceneFallback() {
  return (
    <div className="d4-fallback" aria-hidden="true">
      <span className="d4-fallback-core">Q</span>
      <p>QueueFlow ecosystem</p>
    </div>
  );
}

export function Demo4Universe() {
  const { mounted, tier, pointerFine } = useMotionTier();
  const use3D = mounted && tier !== "off";
  const selected = useRef(0);
  const [active, setActive] = useState(0);
  const go = (i: number) => {
    selected.current = i;
    setActive(i);
  };

  return (
    <DemoFrame current={4} className="d4">
      <div className="d4-stage">
        {use3D ? (
          <Suspense fallback={<SceneFallback />}>
            <UniverseScene selectedRef={selected} tier={tier} pointerFine={pointerFine} />
          </Suspense>
        ) : (
          <SceneFallback />
        )}
      </div>

      <div className="d4-overlay">
        <div className="d4-intro">
          <p className="d4-eyebrow">QueueFlow · Universe</p>
          <h1>
            Explore the
            <br />
            <span>whole floor.</span>
          </h1>
          <p className="d4-sub">
            A living QueueFlow branch you can move through — reception, counters, the waiting area
            and the lobby board, linked by the flow of every token. Pick a station to fly there.
          </p>
        </div>

        <nav className="d4-stations" aria-label="Fly to station">
          {STATIONS.map((s, i) => (
            <button
              key={s.t}
              type="button"
              className={`d4-station ${i === active ? "is-active" : ""}`}
              onClick={() => go(i)}
            >
              <span className="d4-station-n">{String(i).padStart(2, "0")}</span>
              <span className="d4-station-t">{s.t}</span>
              <span className="d4-station-d">{s.d}</span>
            </button>
          ))}
        </nav>
      </div>
    </DemoFrame>
  );
}
