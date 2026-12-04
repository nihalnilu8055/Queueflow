/**
 * Lightweight, pure-CSS/SVG preview chips for the playground home panels.
 * No WebGL here — the index must stay instant; each demo loads its heavy 3D
 * only when opened. Each chip hints at that demo's visual language.
 */

export function PvFuture() {
  return (
    <div className="pv pv-future" aria-hidden="true">
      <span className="pv-future-grid" />
      {Array.from({ length: 14 }).map((_, i) => (
        <span key={i} className="pv-future-dot" style={{ ["--i" as string]: i }} />
      ))}
      <span className="pv-future-phone">
        <span className="pv-future-screen" />
      </span>
      <span className="pv-future-ticket">A‑042</span>
    </div>
  );
}

export function PvMotion() {
  return (
    <div className="pv pv-motion" aria-hidden="true">
      <div className="pv-motion-track">
        <span>QUEUE · FLOW · QUEUE · FLOW · </span>
        <span>QUEUE · FLOW · QUEUE · FLOW · </span>
      </div>
      <div className="pv-motion-track is-rev">
        <span>JOIN · WAIT · ANYWHERE · </span>
        <span>JOIN · WAIT · ANYWHERE · </span>
      </div>
      <div className="pv-motion-track">
        <span>SCAN · TRACK · ARRIVE · </span>
        <span>SCAN · TRACK · ARRIVE · </span>
      </div>
    </div>
  );
}

export function PvIntelligence() {
  return (
    <div className="pv pv-intel" aria-hidden="true">
      <div className="pv-intel-card">
        <span className="pv-intel-dot" />
        <span className="pv-intel-row" style={{ width: "62%" }} />
        <div className="pv-intel-bars">
          {[40, 68, 52, 84, 60, 92, 74].map((h, i) => (
            <span key={i} style={{ ["--h" as string]: `${h}%`, ["--i" as string]: i }} />
          ))}
        </div>
      </div>
      <div className="pv-intel-token">
        <em>NOW SERVING</em>
        <strong>A‑039</strong>
      </div>
    </div>
  );
}

export function PvUniverse() {
  return (
    <div className="pv pv-universe" aria-hidden="true">
      <span className="pv-uni-core">Q</span>
      <span className="pv-uni-ring" />
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className="pv-uni-node" style={{ ["--a" as string]: `${i * 72}deg` }} />
      ))}
    </div>
  );
}

export function PvFusion() {
  return (
    <div className="pv pv-fusion" aria-hidden="true">
      <span className="pv-fusion-card pv-fusion-a" />
      <span className="pv-fusion-card pv-fusion-b" />
      <span className="pv-fusion-token">
        <em>TOKEN</em>A‑042
      </span>
      <span className="pv-fusion-type">CREATE</span>
    </div>
  );
}
