import { useEffect, useState } from "react";

/**
 * Performance / accessibility tier for the 3D + heavy-animation layer.
 *  - "off"  : prefers-reduced-motion — render static fallbacks, never mount a canvas.
 *  - "lite" : touch / small / constrained devices — mount 3D but simplified (lower DPR, fewer effects).
 *  - "full" : capable desktops — the complete experience.
 *
 * Tier uses several signals (viewport, pointer, core count, deviceMemory) so
 * typical 4-core laptops are not forced into lite solely by hardwareConcurrency.
 */
export type MotionTier = "off" | "lite" | "full";

export interface MotionState {
  /** True only after client mount (SSR renders the static fallback first). */
  mounted: boolean;
  tier: MotionTier;
  /** A precise hover pointer is available (desktop mouse) — gates cursor-follow effects. */
  pointerFine: boolean;
}

type NavWithMemory = Navigator & { deviceMemory?: number };

export function useMotionTier(): MotionState {
  const [state, setState] = useState<MotionState>({
    mounted: false,
    tier: "off",
    pointerFine: false,
  });

  useEffect(() => {
    const reduceMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const smallMq = window.matchMedia("(max-width: 1023px)");
    const pointerMq = window.matchMedia("(hover: hover) and (pointer: fine)");

    const compute = () => {
      const cores = navigator.hardwareConcurrency ?? 8;
      const memory = (navigator as NavWithMemory).deviceMemory;
      const lowMem = typeof memory === "number" && memory > 0 && memory <= 4;
      const lowCore = cores <= 2;
      let tier: MotionTier = "full";
      if (reduceMq.matches) tier = "off";
      /* Mobile/tablet viewports stay lite; only clearly constrained desktops drop to lite. */
      else if (smallMq.matches || lowMem || lowCore) tier = "lite";
      setState({ mounted: true, tier, pointerFine: pointerMq.matches });
    };

    compute();
    const mqs = [reduceMq, smallMq, pointerMq];
    mqs.forEach((m) => m.addEventListener("change", compute));
    return () => mqs.forEach((m) => m.removeEventListener("change", compute));
  }, []);

  return state;
}
